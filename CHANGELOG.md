# Changelog

All notable changes to SpeakEase. SpeakEase is built on Handy; changes that
come from merging Handy are summarised, not repeated.

## Unreleased

- **Meetings shows its BETA mark in the side column**, not only once the page is
  open: the feature is still being finished.

## 0.1.6 — 2026-12-24

- **Dictated text lands even when an app is slow.** SpeakEase used to give your
  old clipboard back 60 ms after pasting, so a busy app could paste the old text,
  or nothing at all when a picture was on the clipboard. The dictated text now
  stays on the clipboard for one second, then your old copy comes back. Anything
  you copy in between is left alone.
- **AI cleanup no longer pastes an answer.** When the AI replies to what you said
  instead of tidying it, SpeakEase drops the overlong result, pastes your own
  words and says that the AI did not run.
- **Cancelling a dictation deletes its recording.** Cancelling while SpeakEase
  was transcribing used to leave the audio file on the Mac, unseen in History.

## 0.1.5 — 2026-12-14

- **A smaller meeting bar you can move.** While a meeting records, the bar and
  its help panel are one card in the style of the subtitle panel: the timer
  first, a short "Recording · Tell everyone" line, Help as a switch and Stop
  in pink. Drag it anywhere (the spot is remembered), or fold it into a
  dot-and-timer chip. The summary card folds to its title, and the catch-up
  answer can be closed.
- **Live help answers in Vietnamese** (or English, if that is the app's
  language), and the running summary carries the start of a long meeting
  forward instead of losing it. Suggestions no longer repeat.
- **BETA** now sits beside the page name for Meetings and Live subtitles.
- Action items in meeting notes show as boxes.

## 0.1.4 — 2026-12-14

- **Meetings opens on a list.** The Meetings page now shows your meetings as
  cards under day headings, like History, with search, an app filter and
  delete (it asks first, since it removes the recording for good). Click a
  meeting to open it: Back, three tabs (Notes, Transcript, Ask) and a menu for
  copy and save. Start sits in a bar at the bottom of the list. A question you
  were typing on Ask is kept when you switch tabs.
- **Notes for a meeting recorded without AI.** Its template menu is no longer
  greyed out, so once AI is available you can pick a template and the notes
  are written.
- **Cleaner Vietnamese dictation.** On a Mac without AI, the hesitation sounds
  "ờ", "ừm" and "à" are dropped; words that can carry meaning are left to the AI
  step, which reads the sentence. On Auto, a short clip that comes out in a
  third language (say, Cantonese) is heard again in Vietnamese and English, and
  the language that worked is remembered. Qwen3-ASR now gets your custom words.
- **A new first launch**: one list of permissions, and the model step leads
  with three labelled picks - most accurate, balanced and lightest.
- **What's New** now shows SpeakEase's own notes after an update.

## 0.1.3 — 2026-11-12

- **A meeting's text stays on the Mac when you picked the on-device model.**
  On a Mac without Apple Intelligence, 0.1.2 sent a meeting's text to a service
  you had saved a key for, even with On-device model picked in AI & Translate.
  Now, on such a Mac with On-device model picked there, meeting notes,
  questions about a meeting and live help run on Qwen3.5 4B on the Mac or not
  at all: if Qwen3.5 4B itself is not downloaded (even with another on-device
  model in use) they are off, and the app says why instead of using the key.
  With Apple Intelligence on the Mac, or with another service picked, nothing
  changes.

## 0.1.2 — 2026-11-12

- **Meeting notes (beta)**, on macOS 14.2 and later: press **Start recording**
  on the new Meetings page (or ⌃⌥⌘M, or the menu bar) and SpeakEase records the
  app you are meeting in and your microphone - or the microphone alone when no
  call app is running, for a talk in the room. A bar at the top of the screen
  shows a timer, Stop, Help and a reminder to tell everyone; Help opens live
  help under the bar: the transcript as it goes, a catch-up on what you missed,
  a running summary and suggestions. When you stop, the notes write themselves
  in a template that fits a meeting, a call, a lecture or an interview (for a
  meeting: a short summary, decisions, proposals and action items), with the
  full transcript. Ask questions about a meeting and get answers that point to the
  lines they used; copy the notes or save them as .md or .txt. A menu beside
  Start picks what to record. When a call app takes the microphone the bar asks
  whether to take notes; a switch in Settings turns that question off. A
  recording brought in through Files & links can become a meeting too.
- **On-device AI models**: on an Apple silicon Mac the AI steps can run on a
  model you download inside the app, with no key and no Apple Intelligence.
  Pick it under AI & Translate like a speech model. (Meeting notes use
  Qwen3.5-4B, and only when the Mac has no Apple Intelligence and no key is
  saved.)
- **Live subtitles (beta)**: turn on Experimental on the App page, then open
  Live subtitles in the sidebar. Pick an app (a browser, Zoom, a podcast or
  video player), the language it speaks and the one you read, and a floating
  panel subtitles it as it plays, translated on the Mac.
  It reads what is playing (a video's title, a file's name) so names and terms
  come out right, fixes a sentence once it is complete, and saves the session
  to History. Needs macOS 14.2+ and asks once to record system audio.
- **History**: rewrite a transcript with your own instruction, and see today's
  additions and the last 14 days above the list.
- **Updates and the version moved** from the footer to the sidebar and the App
  page. The footer's model picker is gone: pick a model on the Speak page, the
  Recognition page or the menu bar.
- **New app icon** that macOS 26 and later show whole, instead of inside a grey
  box: the pink speech bubble now sits, in white, on a pink rounded square.

## 0.1.1 — 2026-10-15

- **More formats in Files & links**: MKV and WebM videos, and Opus audio -
  including voice messages from Telegram or WhatsApp (.ogg, .opus).
- MP4 and MOV files are read about twice as fast.

## 0.1.0 — 2026-10-15

The first version of SpeakEase, on top of Handy at `f6b3f82`. Apple Silicon Macs.

- **Vietnamese first.** Models ranked by how well they hear Vietnamese
  (measured on Google FLEURS); custom words; a Vietnamese and English interface
  that follows the Mac's language, with its own menu at the foot of the sidebar.
- **AI cleanup and translation** with Apple Intelligence on the Mac, or with
  your own API key: _Vietnamese cleanup_ and _Write as an email_ prompts, and
  translation into 12 languages (anything other than English goes through
  English, which translates far better on-device).
- **Change the output while you speak**: two buttons inside the recording pill
  switch AI cleanup and translation for the dictation in progress.
- **Long dictations stay whole**: audio is split at pauses, so nothing is dropped
  whatever the model.
- **Files & links**: drop audio or video files on the window (several at once),
  choose them, or paste a link, and get the words in seconds - only the sound is
  read, so a 10-minute video takes about 11 s. Then rewrite or translate the
  text, copy it or save it as .txt. YouTube links need yt-dlp; the app shows the
  one command to install it.
- **Speak page**: the microphone, model, language, AI cleanup and translation
  one click away, and a microphone button that dictates without the shortcut.
- **Settings in the order a dictation goes**: Recording, Recognition,
  AI & Translate, App. One switch turns every AI step off.
- **History**: search, counters, one card per dictation or file with the
  original under the AI version, playback, re-transcription, and rewrite or
  translate after the fact.
- **Tray menu**: listening language, model, AI cleanup and translation.
- **Updates from SpeakEase's own releases**: Check for Updates… in the app
  menu and the tray, an automatic check that can be switched off in App, and
  updates signed with SpeakEase's own key.
- Removed what only made sense for Handy: donation links and its update feed.
