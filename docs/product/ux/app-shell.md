---
id: speakease-ux-app-shell
type: ux
product: speakease
title: "SpeakEase — App shell (UX)"
status: active
updated: 2026-12-24
summary: "The window around the features: the side column (sections, fold and resize by drag, language menu), the App page, tray and app-menu entries, updates and first launch."
tags: [area/layout, area/updater, area/i18n, surface/macos]
relations:
  specifies:
    - speakease:src/components/Sidebar.tsx
    - speakease:src/components/settings/app/AppSettings.tsx
    - speakease:src/components/onboarding/Onboarding.tsx
    - speakease:src/components/update-checker/UpdateChecker.tsx
    - speakease:src-tauri/src/tray.rs
  dependsOn: [speakease-logic-app-shell]
  sharesSurfaceWith:
    [speakease-ux-dictation, speakease-ux-ai-cleanup, speakease-ux-history]
---

# SpeakEase — App shell (UX)

> Feature master: read this file first to understand the window around the features - the side column, the App
> page, the tray and app menus, first launch and updates. Deeper rules live in `logic/app-shell.md`.

## Purpose

- Problem: dictation happens in other apps; the SpeakEase window should be quick to reach, quick to set up, and stay
  out of the way the rest of the time.
- Audience: every user - on first launch, when changing how the app starts or pastes, and when an update arrives.
- Success signal: a new user dictates after granting two permissions and picking one model; the side column is at the
  width the user left it.

## Scope

- Included: the window's side column (sections, fold, resize), the **App** settings page, the tray menu items that
  open the window or check for updates, the app menu's **Check for Updates…**, first launch, and update installs.
- Excluded: what each section contains - Speak, Recording and Recognition (`ux/dictation.md`), AI & Translate
  (`ux/ai-cleanup.md`), History (`ux/history.md`); the tray's AI, language and model submenus (`ux/ai-cleanup.md`).

## Current truth

- **Side column**, flush with the window's left edge with the Mac's window buttons in its top corner. **Speak**,
  **Files & links**, **Live subtitles** (only with App › Experimental on), **Meetings** (macOS 14.2+) and **History** come first; under a **Settings** caption follow **Recording**, **Recognition**, **AI & Translate** and
  **App** - the order a dictation goes through. **Debug** appears only in debug mode (⌘⇧D).
- **Toolbar**: the page's name; a beta page (Live subtitles, Meetings) shows a small pink **BETA** mark beside it.
  Meetings, open to everyone without Experimental, also carries a grey one beside its name in the side column; folded,
  its tooltip reads "Meetings (Beta)" (owner 24/12).
- **Interface language** sits at the foot of the column: a globe with the current language (Tiếng Việt / English);
  click it for a menu with each language in its own name, the current one ticked. Folded, it is a square key with a
  tooltip and the menu opens beside it. App › Appearance keeps the same choice.
- **Folding**: the switch at the top folds the column to a rail of square icon keys, each naming its section in a
  tooltip; the same switch opens it.
- **Resizing by hand**: the column's right edge darkens under the pointer. Dragging it resizes the column; dragging
  it well in folds it, and dragging a folded rail's edge out opens it - in the same drag, so the user can change their
  mind before letting go. Past the narrowest or widest width the edge resists like a rubber band and springs back on
  release. Double-click the edge for the default width (or to open a folded column). The tooltip on the edge says so.
- The fold and the width are kept on this Mac across relaunches.
- **App page** groups: **Appearance** (interface language, theme), **Startup** (launch at login, start hidden, show
  the tray icon), **Output** (how text is pasted, typing tool, clipboard, press Enter after, trailing space),
  **Experimental** (extra switches appear when it is on), and **About** (version, automatic update checks, app data
  and log folders, and a **Built on Handy** credit linking to its source). Descriptions sit behind an info icon.
- **Tray menu**: **Open SpeakEase** (window on Speak), **History** (window on History) and **Check for Updates…**
  (it works whether or not automatic checks are on), besides the dictation and AI items. With Experimental on, a
  **Live subtitles** item turns subtitles on or off (`ux/live-subtitles.md`).
- **App menu**: **SpeakEase › Check for Updates…** under About.
- **Updates**: checked once at launch when the **Check for Updates** switch in App is on; a check by hand (App page,
  menu or tray) works either way; an available update shows at the bottom of the sidebar, downloads with a
  progress figure and relaunches the app. A check the user asked for that fails shows "Couldn't check for updates. Check your connection and try again.";
  the launch check never interrupts.
- **First launch**: a permissions step (Microphone to listen, Accessibility to paste) shown as one list with the state
  at each row's end and one primary Grant at a time, then a model step led by three labelled suggestions measured on Vietnamese ("Most accurate", "Balanced",
  "Lightest"; `lib/utils/modelPicks.ts`) with the most accurate pre-selected, a
  click only selects a card, and one Download (or Use, for a model already on the Mac) at the foot confirms; "Step 1 of
  2" / "Step 2 of 2" marks the steps. The app then opens on Speak. A returning user who lost a permission sees only the
  permissions step, without the step marker. Layout source: `ux/onboarding-blueprint.md`.

## Screens and states

| Screen                | States                                                                 | Entry                           | Exit / next                        |
| --------------------- | ---------------------------------------------------------------------- | ------------------------------- | ---------------------------------- |
| Side column           | open (180-320 px) · folded rail · dragging · rubber band               | always shown with the window    | a section                          |
| App page              | experimental off · experimental on (extra rows)                        | sidebar › App                   | another section                    |
| Sidebar update notice | idle · checking · up to date · update available · downloading · failed | launch check, menu, tray        | relaunch into the new version      |
| Permissions step      | waiting · Accessibility granted · Microphone granted · both granted    | first launch; a permission lost | model step (new) / app (returning) |
| Model step            | suggested pre-selected · another picked · download started             | first launch after permissions  | Speak page                         |

## Flow

```mermaid
flowchart LR
  A[Launch] --> B{Seen before?}
  B -- no --> C[Permissions] --> D[Choose a model] --> E[Speak page]
  B -- yes --> F{Permissions still granted?}
  F -- no --> C2[Permissions] --> E
  F -- yes --> E
  E --> G{Update checks on?}
  G -- yes --> H[Silent check] --> I{Update?}
  I -- yes --> J[Sidebar: install] --> K[Relaunch]
```

## Reading order

| File                 | Role                               |
| -------------------- | ---------------------------------- |
| this file            | current truth                      |
| `logic/app-shell.md` | rules + REQ-IDs (SE-APP-…)         |
| `ux/dictation.md`    | Speak, Recording, Recognition      |
| `decisions.md`       | why the updater is SpeakEase's own |

## Change log

- 2026-11-11: Meetings joins the side column for every Mac on macOS 14.2+ (no Experimental switch; SE-MEET-022); the tray's Meeting notes item follows.

- 2026-10-21: the footer is gone: the update notice sits at the bottom of the sidebar only when there is one; the version and "Check for updates" are in App → About; models are switched from the Speak page (owner).

- 2026-10-20: Live subtitles gets its own section in the side column while Experimental is on.
- 2026-10-20: the tray gains a Live subtitles item while Experimental is on.
- 2026-12-24: Meetings carries a BETA mark in the side column too - the feature is not finished yet (owner).
- 2026-12-14: the BETA mark moves to the toolbar, on Live subtitles and Meetings alike.
- 2026-10-14: interface language menu at the foot of the side column.
- 2026-10-14: Files joins Speak and History at the top of the side column.
- 2026-10-13: Check for Updates… by hand now works with automatic checks off.
- 2026-10-13: created, covering the side column (fold and resize by drag, 10/10), the App page, tray and app menu
  entries, updates and first launch.
