---
id: speakease-system-app
type: system
product: speakease
title: "SpeakEase — Product model"
status: active
updated: 2026-12-22
summary: "One shared vocabulary for SpeakEase: terms, stored data, job states, and which screen follows which rule; the rules themselves stay in the logic documents."
tags: [area/docs, area/audio, area/ai, area/storage, stack/tauri, surface/macos]
relations:
  partOf: [speakease-goal]
  dependsOn:
    [
      speakease-logic-dictation,
      speakease-logic-ai-cleanup,
      speakease-logic-files,
      speakease-logic-history,
      speakease-logic-app-shell,
    ]
  implements:
    - speakease:src-tauri/src/actions.rs
    - speakease:src-tauri/src/settings.rs
    - speakease:src-tauri/src/transcription_coordinator.rs
    - speakease:src-tauri/src/managers/history.rs
    - speakease:src-tauri/src/commands/files.rs
---

# SpeakEase — Product model

Read this first, then only the rule document you need. This page names things and points to their owner; it never
restates a rule. `bun run check:product-model` fails when a code name below is gone or a live rule is missing here.

## Boundary

- Covers what exists in the app today: words, stored data, states, screen-to-rule map, known gaps.
- Leaves out rule text (`logic/`), layout and wording (`ux/`), reasons (`decisions.md`), and meeting notes, which are
  a draft spec and not built (`specs/2026-10-28-meeting-notes.md`).

## Terms

Use the first column in docs, code comments and reports, and the interface wording on screen.

| Term               | Meaning                                                                              | On screen (EN / VI)                                | In code                                                         |
| ------------------ | ------------------------------------------------------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------- |
| Dictation          | One recording made by shortcut or microphone button, turned into text and pasted     | dictations / lần đọc                               | `src-tauri/src/actions.rs` (`TranscribeAction`)                 |
| File job           | One file or link turned into text; never pasted                                      | Files & links / Tệp/liên kết                       | `src-tauri/src/commands/files.rs` (`transcribe_media`)          |
| History entry      | The stored result of a dictation or a file job                                       | History / Lịch sử                                  | `src-tauri/src/managers/history.rs` (`HistoryEntry`)            |
| Original           | The text recognition produced, before any AI                                         | Original / Bản gốc                                 | `src-tauri/src/managers/history.rs` (`transcription_text`)      |
| AI version         | The text after AI steps; absent when none ran or gave a result                       | AI version / bản AI                                | `src-tauri/src/managers/history.rs` (`post_processed_text`)     |
| AI step            | One prompt run on the text; a dictation runs zero or more in order                   | Processing... / AI đang xử lý…                     | `src-tauri/src/actions.rs` (`Steps`)                            |
| Prompt             | A named instruction for an AI step                                                   | its own name                                       | `src-tauri/src/settings.rs` (`LLMPrompt`)                       |
| Quick choices      | The Speak page's cleanup and translation, followed by the main shortcut only         | AI cleanup · Translate to / AI sửa câu · Dịch sang | `src-tauri/src/actions.rs` (`quick_steps`)                      |
| Selected prompt    | The prompt picked in AI & Translate, followed by Dictate with AI; not a quick choice | AI & Translate / AI & dịch                         | `src-tauri/src/settings.rs` (`post_process_selected_prompt_id`) |
| Translate target   | The quick choice's language; empty means the main shortcut does not translate        | Translate to / Dịch sang                           | `src-tauri/src/settings.rs` (`speakease_translate_target`)      |
| Translate language | The language the translate shortcut uses; kept when the target is switched off       | Translate to / Dịch sang                           | `src-tauri/src/settings.rs` (`speakease_translate_language`)    |
| Listen for         | The language the user speaks, or Auto; unrelated to the interface language           | Listen for / Nghe tiếng                            | `src-tauri/src/settings.rs` (`selected_language`)               |
| Model              | A speech recognition model on the Mac                                                | Model / Mô hình                                    | `src-tauri/src/managers/model.rs` (`ModelInfo`)                 |
| AI engine          | What runs AI steps: Apple Intelligence or an online service; never called a "model"  | AI & Translate / AI & dịch                         | `src-tauri/src/settings.rs` (`PostProcessProvider`)             |
| Recording pill     | The small overlay shown during a dictation                                           | no label                                           | `src/overlay/RecordingOverlay.tsx` (`OverlayState`)             |
| Kept entry         | An entry the user marked, which automatic clean-up skips                             | Save transcription / Đánh dấu                      | `src-tauri/src/managers/history.rs` (`toggle_saved_status`)     |

### Which shortcut runs which AI steps

| Shortcut        | AI steps come from                     | In code                                                     | Rules                           |
| --------------- | -------------------------------------- | ----------------------------------------------------------- | ------------------------------- |
| Dictate         | Quick choices: cleanup, then translate | `src-tauri/src/actions.rs` (`quick_steps`)                  | SE-AI-004, SE-AI-005            |
| Translate       | Translate language                     | `src-tauri/src/actions.rs` (`translate_steps`)              | SE-AI-005, SE-AI-006, SE-AI-007 |
| Dictate with AI | Selected prompt                        | `src-tauri/src/actions.rs` (`transcribe_with_post_process`) | SE-AI-007                       |

## Data

| Data          | Holds                                                                               | Where it lives                        | Lifetime                                                                                                                 | In code                                                          |
| ------------- | ----------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| History entry | title, time, kept flag, Original, AI version, last prompt, whether AI was asked for | `history.db` in the app data folder   | latest 200 unmarked entries by default; the user can choose never delete, 3 days, 2 weeks or 3 months; kept entries stay | `src-tauri/src/managers/history.rs` (`cleanup_old_entries`)      |
| Recording     | 16 kHz mono WAV, one per entry                                                      | `recordings` in the app data folder   | deleted with its entry                                                                                                   | `src-tauri/src/managers/history.rs` (`delete_entries_and_files`) |
| Settings      | shortcuts, Listen for, model choice, quick choices, prompts, AI engine and keys     | settings store in the app data folder | until changed                                                                                                            | `src-tauri/src/settings.rs` (`AppSettings`)                      |
| Side column   | folded or open, width                                                               | browser storage of the window         | until changed                                                                                                            | `src/App.tsx` (`resizeSidebar`)                                  |

```mermaid
erDiagram
  HISTORY_ENTRY ||--|| RECORDING : "keeps the audio of"
  DICTATION ||--o| HISTORY_ENTRY : "saves"
  FILE_JOB ||--o| HISTORY_ENTRY : "saves"
  DICTATION }o--|| MODEL : "recognised by"
  FILE_JOB }o--|| MODEL : "recognised by"
  DICTATION }o--o{ PROMPT : "AI steps"
  HISTORY_ENTRY }o--o{ PROMPT : "rewrite or translate"
```

## States

Transitions and edge cases belong to the logic documents. This table only aligns the names.

| Job       | State in docs                | In code                                                     | What the user sees              |
| --------- | ---------------------------- | ----------------------------------------------------------- | ------------------------------- |
| Dictation | idle                         | `src-tauri/src/transcription_coordinator.rs` (`Idle`)       | no pill                         |
| Dictation | recording                    | `src-tauri/src/transcription_coordinator.rs` (`Recording`)  | pill with the waveform          |
| Dictation | transcribing, then AI steps  | `src-tauri/src/transcription_coordinator.rs` (`Processing`) | "Transcribing…", "Processing…"  |
| File job  | download → read → transcribe | `src-tauri/src/commands/files.rs` (`FileProgress`)          | progress card                   |
| File job  | enhance                      | `src-tauri/src/commands/files.rs` (`enhance_history_entry`) | progress for Rewrite, Translate |

How a dictation ends decides what is kept:

| Ending            | Pasted                    | History entry                                    |
| ----------------- | ------------------------- | ------------------------------------------------ |
| Text recognised   | AI version, else Original | yes, if the recording was saved                  |
| Recognition fails | nothing                   | yes, empty, so it can be retried                 |
| Cancelled         | nothing                   | no (yes, if already saved when the cancel lands) |

## Screens and the rules they follow

| Screen                    | Component                                                                                       | Rules                                                                                                    |
| ------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Any app, by shortcut      | `src-tauri/src/transcription_coordinator.rs` (`CoordinatorState`)                               | SE-REC-001, SE-REC-002, SE-REC-003, SE-REC-004, SE-REC-005, SE-REC-008, SE-REC-009, SE-AI-001, SE-AI-002 |
| Recording pill            | `src/overlay/RecordingOverlay.tsx` (`OverlayState`)                                             | SE-AI-011                                                                                                |
| Speak                     | `src/components/settings/speak/SpeakPage.tsx` (`SpeakPage`)                                     | SE-REC-006, SE-REC-007, SE-AI-004, SE-AI-005, SE-AI-010                                                  |
| Files & links             | `src/components/settings/files/FilesPage.tsx` (`FilesPage`)                                     | SE-FILE-001, SE-FILE-002, SE-FILE-003, SE-FILE-004, SE-FILE-005, SE-FILE-006                             |
| History                   | `src/components/settings/history/HistorySettings.tsx` (`HistorySettings`)                       | SE-HIST-001, SE-HIST-002, SE-HIST-003, SE-FILE-003, SE-REC-008                                           |
| Recognition               | `src/components/settings/recognition/RecognitionSettings.tsx` (`RecognitionSettings`)           | SE-REC-006, SE-REC-007                                                                                   |
| AI & Translate            | `src/components/settings/post-processing/PostProcessingSettings.tsx` (`PostProcessingSettings`) | SE-AI-005, SE-AI-007, SE-AI-008, SE-AI-009                                                               |
| App                       | `src/components/settings/app/AppSettings.tsx` (`AppSettings`)                                   | SE-APP-008, SE-APP-009, SE-APP-011                                                                       |
| Side column               | `src/components/Sidebar.tsx` (`Sidebar`)                                                        | SE-APP-001, SE-APP-002, SE-APP-003, SE-APP-004, SE-APP-005, SE-APP-006, SE-APP-011                       |
| First launch              | `src/App.tsx` (`checkOnboardingStatus`)                                                         | SE-APP-010                                                                                               |
| Tray and app menu         | `src-tauri/src/tray.rs` (`TrayIconState`)                                                       | SE-APP-007, SE-APP-009, SE-AI-011                                                                        |
| Notices inside the window | `src/App.tsx` (`ai-step-skipped`)                                                               | SE-AI-003                                                                                                |

## Known gaps

Behaviour found in the code on 2026-12-22 that no rule covers. Each needs an owner decision before it becomes a rule.

| Gap | What the code does today                                                                                                                                                                 | In code                                                                   |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| G1  | Re-transcribe replaces the AI version: it runs the selected prompt if the dictation asked for AI, whatever steps it used first (a translation is not repeated), and otherwise clears it. | `src-tauri/src/commands/history.rs` (`retry_history_entry_transcription`) |
| G2  | Recordings left by dictations cancelled in versions up to 0.1.1 stay in `recordings` with no entry; SE-REC-009 stops new ones but nothing removes the old ones.                          | `src-tauri/src/actions.rs` (`discard_recording`)                          |
| G3  | Automatic clean-up and kept entries decide what the user loses, and have no rule ID.                                                                                                     | `src-tauri/src/managers/history.rs` (`cleanup_old_entries`)               |
| G4  | A shortcut pressed while the last dictation is still processing is remembered and starts the next recording; a second press can cancel that.                                             | `src-tauri/src/transcription_coordinator.rs` (`classify_busy_input`)      |

## Quality bar

- `bun run check:product-model` passes: every code name resolves, every live rule is on the screen map.
- A new term, stored field, state or screen is added here in the same commit as the code.

## Change log

- 2026-12-22: G2 narrowed to old leftovers; SE-REC-009 covers new cancels.
- 2026-12-22: created as the pilot of a shared product model for JAK products.
