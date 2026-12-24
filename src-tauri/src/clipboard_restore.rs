//! macOS: gives the user's clipboard back in the background after a paste.
//!
//! A paste only queues Cmd+V: the target reads the clipboard when it gets to
//! it, and nothing reports when that was. Restoring 60 ms later let a busy
//! target find the old clipboard instead of the transcript: old text went in
//! (cjpais/Handy#502), or nothing at all when it held an image the target
//! refuses. So the transcript stays for `HOLD` without holding up
//! the app. A read receipt cannot replace the wait: a clipboard manager may
//! read first. Approach from cjpais/Handy#2514.

use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, PoisonError};
use std::thread;
use std::time::{Duration, Instant};

use log::info;
use objc2_app_kit::{NSPasteboard, NSPasteboardTypeString};
use objc2_foundation::{NSInteger, NSString};
use tauri::AppHandle;

use crate::clipboard::SavedClipboard;
use crate::paste_tx::CONCEALMENT_TYPES;

/// How long the transcript stays on the clipboard, counted from the keystroke.
const HOLD: Duration = Duration::from_millis(1000);

struct Pending<T> {
    id: u64,
    saved: T,
    /// The pasteboard's changeCount with the transcript on it.
    change_count: NSInteger,
}

static PENDING: Mutex<Option<Pending<SavedClipboard>>> = Mutex::new(None);
static NEXT_ID: AtomicU64 = AtomicU64::new(0);

/// Puts `text` on the board, marked so that clipboard managers skip it. The returned count is the one AppKit gave when
/// we took ownership, so a copy made right after it is never taken for ours.
fn publish_on(board: &NSPasteboard, text: &str) -> Result<NSInteger, String> {
    let count = board.clearContents();
    // SAFETY: NSPasteboardTypeString is a read-only framework static.
    if !board.setString_forType(&NSString::from_str(text), unsafe { NSPasteboardTypeString }) {
        return Err("Failed to write to clipboard".into());
    }
    for marker in CONCEALMENT_TYPES {
        let _ = board.setString_forType(&NSString::from_str(""), &NSString::from_str(marker));
    }
    Ok(count)
}

pub(crate) fn publish(text: &str) -> Result<NSInteger, String> {
    publish_on(&NSPasteboard::generalPasteboard(), text)
}

pub(crate) fn still_ours(change_count: NSInteger) -> bool {
    NSPasteboard::generalPasteboard().changeCount() == change_count
}

/// Empties the slot for a new paste (`timer` = None) or for the timer that
/// filled it, and yields the clipboard to give back if nothing was copied since.
fn take_pending<T>(
    slot: &mut Option<Pending<T>>,
    timer: Option<u64>,
    change_count: NSInteger,
) -> Option<T> {
    slot.take_if(|p| timer.is_none_or(|id| id == p.id))
        .filter(|p| p.change_count == change_count)
        .map(|p| p.saved)
}

/// The user's clipboard, to give back after a new paste. While the previous
/// transcript is still up, that is the one its restore would have given back.
pub(crate) fn take_saved(app: &AppHandle) -> SavedClipboard {
    let mut slot = PENDING.lock().unwrap_or_else(PoisonError::into_inner);
    let count = NSPasteboard::generalPasteboard().changeCount();
    take_pending(&mut slot, None, count).unwrap_or_else(|| SavedClipboard::read(app))
}

fn after_hold(since: Instant, then: impl FnOnce() + Send + 'static) {
    thread::spawn(move || {
        thread::sleep(HOLD.saturating_sub(since.elapsed()));
        then();
    });
}

/// Gives `saved` back `HOLD` after `since`, unless the user copied something
/// or a newer paste took it over by then.
pub(crate) fn schedule(
    app: &AppHandle,
    saved: SavedClipboard,
    change_count: NSInteger,
    since: Instant,
) {
    let id = NEXT_ID.fetch_add(1, Ordering::Relaxed);
    *PENDING.lock().unwrap_or_else(PoisonError::into_inner) = Some(Pending {
        id,
        saved,
        change_count,
    });

    let app = app.clone();
    after_hold(since, move || {
        // Pastes run on the main thread too, so none can start mid-restore.
        let app_for_restore = app.clone();
        let _ = app.run_on_main_thread(move || {
            let mut slot = PENDING.lock().unwrap_or_else(PoisonError::into_inner);
            let count = NSPasteboard::generalPasteboard().changeCount();
            match take_pending(&mut slot, Some(id), count) {
                Some(saved) => {
                    saved.restore(&app_for_restore);
                    info!("[paste] restored the previous clipboard");
                }
                None => info!("[paste] clipboard changed since the paste; left as it is"),
            }
        });
    });
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::mpsc;

    /// A private board: the tests never touch the real clipboard.
    fn with_board(test: impl FnOnce(&NSPasteboard)) {
        let board = NSPasteboard::pasteboardWithUniqueName();
        test(&board);
        // SAFETY: only this test holds the board.
        unsafe {
            let _: () = objc2::msg_send![&*board, releaseGlobally];
        }
    }

    fn text_on(board: &NSPasteboard) -> Option<String> {
        // SAFETY: NSPasteboardTypeString is a read-only framework static.
        board
            .stringForType(unsafe { NSPasteboardTypeString })
            .map(|s| s.to_string())
    }

    // SE-REC-012
    #[test]
    fn a_target_that_reads_late_still_gets_the_transcript() {
        with_board(|board| {
            publish_on(board, "old clipboard").unwrap();
            publish_on(board, "transcript").unwrap();
            let sent = Instant::now();
            let (due, restore_due) = mpsc::channel();
            after_hold(sent, move || due.send(()).unwrap());

            // The target handles Cmd+V half a second late.
            assert!(restore_due
                .recv_timeout(Duration::from_millis(500))
                .is_err());
            assert_eq!(text_on(board).as_deref(), Some("transcript"));

            restore_due.recv_timeout(Duration::from_secs(5)).unwrap();
            assert!(sent.elapsed() >= HOLD);
        });
    }

    #[test]
    fn publishing_marks_the_text_and_keeps_the_change_count() {
        with_board(|board| {
            let change_count = publish_on(board, "transcript").unwrap();
            assert_eq!(board.changeCount(), change_count);
            assert_eq!(text_on(board).as_deref(), Some("transcript"));
            for marker in CONCEALMENT_TYPES {
                assert!(board.stringForType(&NSString::from_str(marker)).is_some());
            }
        });
    }

    #[test]
    fn a_copy_made_after_the_paste_is_not_overwritten() {
        with_board(|board| {
            let change_count = publish_on(board, "transcript").unwrap();
            let pending = || {
                Some(Pending {
                    id: 1,
                    saved: "old clipboard",
                    change_count,
                })
            };
            assert_eq!(
                take_pending(&mut pending(), Some(1), board.changeCount()),
                Some("old clipboard")
            );
            publish_on(board, "the user's new copy").unwrap();
            assert_eq!(
                take_pending(&mut pending(), Some(1), board.changeCount()),
                None
            );
        });
    }

    #[test]
    fn a_second_paste_takes_over_the_clipboard_the_first_one_saved() {
        let mut slot = Some(Pending {
            id: 1,
            saved: "old clipboard",
            change_count: 7,
        });
        assert_eq!(take_pending(&mut slot, None, 7), Some("old clipboard"));

        // The first paste's timer must not take the second paste's restore.
        slot = Some(Pending {
            id: 2,
            saved: "old clipboard",
            change_count: 8,
        });
        assert_eq!(take_pending(&mut slot, Some(1), 8), None);
        assert!(slot.is_some());
    }
}
