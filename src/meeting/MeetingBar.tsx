import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { listen } from "@tauri-apps/api/event";
import { availableMonitors, getCurrentWindow } from "@tauri-apps/api/window";
import { LogicalPosition } from "@tauri-apps/api/dpi";
import { commands, type LiveView, type MeetingState } from "@/bindings";
import { elapsed, meetingErrorKey } from "@/lib/meeting";
import { MeetingPanel } from "./MeetingPanel";
import "./MeetingBar.css";

// SE-MEET-030
/** Where the user last dragged the bar: its top centre in logical points
 *  (this Mac only). The centre, because the window keeps it when it changes
 *  between the chip, the bar and the panel. */
const POSITION_KEY = "speakease.meetingBar.position";

interface SavedPosition {
  centerX: number;
  top: number;
}

const readPosition = (): SavedPosition | null => {
  try {
    const raw = localStorage.getItem(POSITION_KEY);
    const saved = raw ? (JSON.parse(raw) as Partial<SavedPosition>) : null;
    return saved && Number.isFinite(saved.centerX) && Number.isFinite(saved.top)
      ? (saved as SavedPosition)
      : null;
  } catch {
    return null;
  }
};

const savePosition = (position: SavedPosition) => {
  try {
    localStorage.setItem(POSITION_KEY, JSON.stringify(position));
  } catch {
    // Storage unavailable: the bar opens at the top centre next time.
  }
};

/** Puts the bar back where the user left it, if that spot is still on a
 *  screen (a display may have been unplugged); else it stays top centre.
 *  `width` gives the window's width as last fitted: read when the move is
 *  sent, after the fit, never the window's size at mount (which is the
 *  opening size until the first fit lands). */
const restorePosition = async (width: () => number) => {
  const saved = readPosition();
  if (!saved) return;
  try {
    const window = getCurrentWindow();
    const onScreen = (await availableMonitors()).some((monitor) => {
      const s = monitor.scaleFactor;
      const left = monitor.position.x / s;
      const top = monitor.position.y / s;
      return (
        saved.centerX >= left &&
        saved.centerX <= left + monitor.size.width / s &&
        saved.top >= top &&
        saved.top <= top + monitor.size.height / s - 24
      );
    });
    if (onScreen)
      await window.setPosition(
        new LogicalPosition(Math.round(saved.centerX - width() / 2), saved.top),
      );
  } catch {
    // Outside the app (browser preview): nothing to restore.
  }
};

/** Any empty spot of the bar or the panel drags the window (as the subtitle
 *  panel does); buttons, and a list's scroll bar, keep their clicks. */
const startDrag = (event: React.MouseEvent) => {
  if (event.button !== 0) return;
  const target = event.target as HTMLElement;
  if (target.closest("button, input, a, [data-no-drag]")) return;
  const onScrollBar =
    target.scrollHeight > target.clientHeight &&
    event.nativeEvent.offsetX >= target.clientWidth;
  if (onScrollBar) return;
  getCurrentWindow()
    .startDragging()
    .catch(() => {});
};

/** The event meeting.rs sends on every change (session::STATE_EVENT). */
const STATE_EVENT = "meeting-state";
/** The live panel's event (meeting_live.rs LIVE_EVENT). */
const LIVE_EVENT = "meeting-live";

// SE-MEET-004
/** The meeting bar: the question when a call starts; the consent line, a
 *  timer, the live panel and Stop while recording; what
 *  is being done after the stop; an error until it is closed. */
const MeetingBar: React.FC = () => {
  const { t } = useTranslation();
  const [state, setState] = useState<MeetingState | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [live, setLive] = useState<LiveView | null>(null);
  /** The bar folded to a chip: the dot and the time (SE-MEET-030). */
  const [small, setSmall] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const fittedWidth = useRef(0);
  const restored = useRef(false);

  useEffect(() => {
    const window = getCurrentWindow();
    const moved = window.onMoved(async ({ payload }) => {
      const scale = await window.scaleFactor();
      const size = await window.outerSize();
      savePosition({
        centerX: (payload.x + size.width / 2) / scale,
        top: payload.y / scale,
      });
    });
    return () => {
      moved.then((stop) => stop());
    };
  }, []);

  // The window takes the size of what the page shows: no empty glass that
  // would catch clicks meant for the call beneath. Measured on a box that
  // the window does not clamp (lesson fit-window-to-natural-height).
  useLayoutEffect(() => {
    const box = root.current;
    if (!box) return;
    const fit = () => {
      // Nothing shown yet (the state is loading): keep the opening size.
      if (box.childElementCount === 0) return;
      const width = Math.ceil(box.offsetWidth);
      const height = Math.ceil(box.offsetHeight);
      if (width <= 0 || height <= 0) return;
      fittedWidth.current = width;
      // Fits and moves run on the main thread in the order they are sent,
      // so the saved spot is restored after the first fit, at its width.
      commands
        .fitMeetingBar(width, height)
        .catch(() => {})
        .finally(() => {
          if (restored.current) return;
          restored.current = true;
          void restorePosition(() => fittedWidth.current);
        });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  });

  useEffect(() => {
    commands.meetingState().then(setState);
    commands.meetingLive().then(setLive);
    const unlisten = listen<MeetingState>(STATE_EVENT, (event) =>
      setState(event.payload),
    );
    const unlistenLive = listen<LiveView>(LIVE_EVENT, (event) =>
      setLive(event.payload),
    );
    return () => {
      unlisten.then((stop) => stop());
      unlistenLive.then((stop) => stop());
    };
  }, []);

  const recording = state?.phase === "recording";
  // Every meeting opens on the full bar, so its consent line is seen.
  const startedAt = state?.started_at ?? null;
  useEffect(() => setSmall(false), [startedAt]);
  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  return (
    <div ref={root} className="mb-root" onMouseDown={startDrag}>
      {content()}
    </div>
  );

  function content() {
    if (!state) return null;

    if (state.phase === "idle" && state.error) {
      return (
        <div className="mb-bar mb-error" role="alert">
          <span className="mb-error-mark" aria-hidden="true" />
          <span className="mb-text">
            {t(`meeting.errors.${meetingErrorKey(state.error)}`)}
          </span>
          <button
            type="button"
            className="mb-close"
            aria-label={t("meeting.close")}
            onClick={() => commands.closeMeetingBar()}
          >
            ×
          </button>
        </div>
      );
    }

    // SE-MEET-002: a call app took the microphone. Only Yes records.
    if (state.phase === "asking") {
      return (
        <div className="mb-bar mb-ask">
          <span className="mb-text" role="status">
            <span>
              {t("meeting.ask.using", {
                app: state.app_name ?? t("meeting.ask.someApp"),
              })}
            </span>
            <span>{t("meeting.ask.question")}</span>
          </span>
          <button
            type="button"
            className="mb-no"
            onClick={() => commands.answerMeetingAsk(false)}
          >
            {t("meeting.ask.no")}
          </button>
          <button
            type="button"
            className="mb-stop"
            onClick={() => commands.answerMeetingAsk(true)}
          >
            {t("meeting.ask.yes")}
          </button>
          {/* The same as Not now. */}
          <button
            type="button"
            className="mb-close"
            aria-label={t("meeting.close")}
            onClick={() => commands.closeMeetingBar()}
          >
            ×
          </button>
        </div>
      );
    }

    if (recording && small) {
      return (
        <div className="mb-bar mb-chip">
          <span className="mb-dot" aria-hidden="true" />
          {state.started_at != null && (
            <span className="mb-timer" role="timer">
              {elapsed(state.started_at, now)}
            </span>
          )}
          <button
            type="button"
            className="mb-icon"
            aria-label={t("meeting.expand")}
            title={t("meeting.expand")}
            onClick={() => setSmall(false)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 6.5 8 10.5 12 6.5" />
            </svg>
          </button>
        </div>
      );
    }

    if (recording) {
      const panelOpen = live?.panel_open ?? false;
      return (
        // One card, as the subtitle panel: the bar is its head row and the
        // live panel opens inside it.
        <div className={`mb-card${panelOpen ? " mb-card-open" : ""}`}>
          <div className="mb-bar mb-recording">
            <span className="mb-dot" aria-hidden="true" />
            {/* Outside the live region, so it is not read out every second. */}
            {state.started_at != null && (
              <span className="mb-timer" role="timer">
                {elapsed(state.started_at, now)}
              </span>
            )}
            <span className="mb-text" role="status">
              {t("meeting.consent")}
            </span>
            {/* SE-MEET-016: the live panel opens below the bar. Opened at
                "recording only" it starts on the transcript, so it never
                opens on a hint alone. */}
            <button
              type="button"
              className="mb-switch"
              aria-pressed={panelOpen}
              aria-expanded={panelOpen}
              onClick={() => {
                if (!panelOpen && live?.level === 1)
                  commands.setMeetingLiveLevel(2);
                commands.setMeetingPanel(!panelOpen);
              }}
            >
              {t("meeting.live.show")}
            </button>
            <button
              type="button"
              className="mb-stop"
              onClick={() => commands.stopMeeting()}
            >
              {t("meeting.stop")}
            </button>
            {/* SE-MEET-030: fold to a chip; the panel waits, its help runs on. */}
            <button
              type="button"
              className="mb-icon"
              aria-label={t("meeting.minimize")}
              title={t("meeting.minimize")}
              onClick={() => setSmall(true)}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 9.5 8 5.5 12 9.5" />
              </svg>
            </button>
          </div>
          {panelOpen && live && <MeetingPanel view={live} />}
        </div>
      );
    }

    if (state.phase === "transcribing" || state.phase === "notes") {
      return (
        <div className="mb-bar" role="status">
          <span className="mb-spinner" aria-hidden="true" />
          <span className="mb-text">{t(`meeting.${state.phase}`)}</span>
          {/* Hides the bar; the work goes on and the meeting lands in History. */}
          <button
            type="button"
            className="mb-close"
            aria-label={t("meeting.close")}
            onClick={() => commands.closeMeetingBar()}
          >
            ×
          </button>
        </div>
      );
    }

    return null;
  }
};

export default MeetingBar;
