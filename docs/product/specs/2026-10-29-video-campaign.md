---
id: speakease-spec-2026-10-29-video-campaign
type: spec
product: speakease
title: "SpeakEase — Video campaign: speech-to-text tasks, free on your Mac"
status: approved
approvedBy: "Lê Khoa (owner chat 2026-10-29: \"Duyệt danh sách video\")"
approvedAt: 2026-10-29
updated: 2026-11-12
summary: "Four-week short-video campaign for SpeakEase: one comparison spine (Telex typing and Mac Dictation) with pain-point satellites for AI chat users, English learners and people who find typing hard; eight videos, two a week, TikTok, Reels, the owner's Facebook and AI groups."
tags: [area/video, area/publish, area/voice, surface/macos]
relations:
  derivedFrom: [speakease-decisions, speakease-goal, speakease-spec-2026-10-28-competitors]
  changes: []
---

# SpeakEase — Video campaign (approved 2026-10-29)

Built from the owner's answers in `decisions.md` (2026-10-29, rounds 1 and 2; lineup approved the same day). Since
2026-11-11 this campaign is direction A of `2026-11-11-promotion-strategy.md` (2–3 front videos, posted on 0.1.1 once
the download page is live); the rules below still hold for every video. Scripts: `2026-10-29-video-campaign-scripts.md`.

## Status of each item

| Item | Status | Value |
| --- | --- | --- |
| Strategy | DECIDED | B (comparison spine) + A (one pain point per video) as satellites |
| Opponents | DECIDED | Typing with Telex/VNI; the Mac's built-in Dictation |
| Audience | DECIDED | Core: anyone who wants free speech-to-text on their own Mac instead of a paid app. Widened: AI chat users, English learners, people who find typing hard. Personal use only (licence) |
| Message | DECIDED | "The app helps with speech-to-text tasks" - kept broad so later features fit. Closing line (owner, 2026-10-29): *"Gõ ít đi, nói nhiều hơn. SpeakEase, miễn phí cho Mac."* |
| Channels | DECIDED | TikTok, Facebook/Instagram Reels, the owner's personal Facebook, Facebook groups about AI (fewer posts, app-introduction videos) |
| Download link | DECIDED | A separate download page on the website (website repo) |
| Target | DECIDED | No number; read downloads weekly against 53 (2026-10-29) to learn |
| Version | DECIDED | Video 1 is recorded now on 0.1.1 (owner, 2026-10-29, reverses "0.1.2 first" for video 1); later videos on the newest release |
| UI in videos | DECIDED | English, like the website article |
| Video 1 production | DECIDED | A built Claude Code style chat UI fed with real data: SpeakEase's real transcription of the AI voice, measured input times, real Claude Code replies (owner, 2026-10-29; supersedes recording the real screen). Earlier plan: real chat in Claude; the AI voice reaches the app through a virtual audio device (owner approved BlackHole; its install did not complete, and JoyCast, already on the Mac, does the same loopback, so nothing new was installed); the Telex side is typed by a script with no on-screen label (owner), paced at a realistic fast human Telex speed (AI rule, see decisions); end-card link left blank until the download page exists |
| Voices | DECIDED | Two different AI voices: one narrates, the other speaks every line into the app (owner, 2026-10-29: no owner recording). Video 1 (owner, 2026-10-29, reverses the earlier split): narrator Trâm (female, ElevenLabs library), in-app voice Khoav2 (the owner's cloned voice) |
| Video 1 look | DECIDED | Owner form 2026-10-30 (decisions): fast 20–30 s ad in the saasservices style; flat white + solid pink fields cut with black; large separate UI pieces (chat box, pill, cursor); drifting camera, blurred zooms, zoom-through cuts, one word overflowing the frame, a real cursor click; Trâm reads a shorter script faster; no subtitle strip, the large words are the subtitles. Supersedes the Mac-desktop look of v5–v11 |
| Cadence | DECIDED | Superseded 2026-11-11: the lineup shrinks to 2–3 front videos (direction A of `2026-11-11-promotion-strategy.md`); was 2 videos a week, 4 weeks |
| AI-group format | DECIDED | One 60-90 s app introduction; the "speak a Vietnamese prompt to an AI chat" video |
| Video 1 posting | DECIDED | Not posted; video 2 opens the campaign (owner 2026-11-12, decisions) |
| Video 2 production | PROPOSED | Owner 2026-11-12: drawn UI for both sides instead of screen recordings ("vẽ UI tương ứng thay vì quay màn hình"), with the real text unedited; rounds 3-4 ("nó không thân thiện"): near-real macOS UI (menu bar + Notes window, no Dock) on Apple's iMac wallpapers, Silver for the Mac scene and Pink for SpeakEase, a warm study desk to open and close, lighter type, the real pill shown smaller; a before/after card flip (look G), white + brand pink for UI and cards, narrator a new designed female voice on VoxCPM2, the Mac Dictation text dictated and sent by the owner, SpeakEase 0.1.1; about 30 s (owner round 5). Round 5 replaced the content: a long prompt for an AI chat, about 1 minute of speech, typing against speaking (owner types the same text, timed), the speech jumps from its first seconds to the paste, AI drafts the prompt and the owner approves it; the Mac Dictation side is withdrawn. Landscape first, vertical later (owner 2026-11-12). Round 6: draft C rewritten as a product-ideation prompt for a spending app (approval pending), a Claude-like chat window (owner accepted the marks risk), typing timed per key on a local page, speaking time = app-1-man file length + measured processing, a small clock by the pill jumps to the real time, the flip card shows typing time then speaking time. Owner round 7 (2026-11-13): the two SpeakEase bugs seen in takes 9-10 (cleanup answered the prompt; the paste did not show) are fixed and released before footage is shot |
| Video lineup below | DECIDED | Approved 2026-10-29; hooks 1 and 5 reworded by the AI for accuracy, owner to confirm |

## Rules every video keeps

- The text on screen is what the app really produced from the second AI voice played into its microphone; no staged
  results. The narration voice never goes into the app. A small "Giọng đọc AI" label shows while that voice speaks
  (video 1 keeps no label: owner, 2026-10-31, see decisions).
- Show only released features. Meeting statistics, live subtitles and anything else not shipped stay out.
- AI cleanup on the Mac needs Apple Intelligence (macOS 26 or later); a video that shows it carries a small line:
  "AI sửa câu: cần Apple Intelligence hoặc khoá API của bạn".
- Personal use only in scenes and lines (messages, notes, study, prompts); no office or client work (PolyForm
  Noncommercial). AI-chat demos show the owner's own small side project, never a company product.
- Each video opens with "Cho Mac chip M" in the first seconds, so viewers on other machines know at once.
- Landscape 16:9 first (owner, 2026-10-29); vertical 9:16 cuts for TikTok and Reels later, reframed from the
  landscape edit. 20-45 s unless stated; captions burned in (most people watch muted); the closing line plus the
  download page link at the end.
- Hard-to-type users: show comfort and speed, never a medical claim.

## Lineup (2 a week)

| # | Week | Role | Audience | Hook (first 2 s) | What is shown | Feature |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Spine | Core | "Ý trong đầu chạy trước ngón tay." | Words on a pink mist (problem), logo bloom, a friendly Mac desktop with a built chat window fed with real data (feature), dark proof scene, mist close (~57 s, script v7, look A, narrator Trâm, app voice Khoav2) | ⌥ Space dictation |
| 2 | 1 | Spine | Core | "Mac có sẵn đọc chính tả. Nhưng tiếng Việt ra thế này…" | Mac Dictation output with no punctuation next to SpeakEase with punctuation, capitals, digits, "ờ, ừm" removed | AI cleanup |
| 3 | 2 | Satellite | AI chat users | "Prompt dài 200 chữ, không gõ chữ nào" | Speak a long Vietnamese prompt straight into a chat box; send | Dictation into any app |
| 4 | 2 | Satellite | English learners | "Nói tiếng Việt, gửi đi tiếng Anh" | Speak Vietnamese, English lands in a message | ⌃ ⌥ Space translate |
| 5 | 3 | Satellite | Hard to type | "Tay mỏi? Để giọng nói gõ thay." | Shortcut held (or the Speak page microphone clicked), a long note written while the hands rest | Hold-to-talk |
| 6 | 3 | Satellite | Core | "Video 10 phút, ra chữ trong 11 giây" | Drop a lecture or talk video on the window, text appears, then translate | Files & links |
| 7 | 4 | Satellite | Core | "Tắt wifi. Vẫn nói được." | Wi-Fi off in the menu bar, dictation still works | On-device recognition |
| 8 | 4 | Close | Core | "Một tháng nói thay gõ: tiết kiệm bao nhiêu phút?" | History page, minutes saved, original under the cleaned text | History |
| G | 1 | AI groups | AI chat users | - | 60-90 s introduction cut from 1, 2, 3 and 6, horizontal or square; posted once per group with a short text | - |

AI groups get G in week 1 and video 3 in week 2; the owner's personal Facebook gets every video. TikTok and Reels get
1-8.

## Production

- Recording: the capture, record and render recipes already used for the website article (kept outside this
  repo), on the 0.1.2 build, English UI.
- A second AI voice, distinct from the narrator, speaks the lines into the app; generated as audio files and played
  into SpeakEase's microphone (speaker near the mic, or a virtual audio device if the owner approves installing one).
- AI Vietnamese narration: generated with a voice service; costs credits (owner consented, round 1).
- Posting: social items pass the owner's review step before publishing.
- Download page: requested from the website, which lives in its own repo.

## Measuring

- Weekly: installs per asset, counting only `.dmg` and `.zip` (command in `2026-11-11-promotion-strategy.md`; the
  53 of 2026-10-29 was a sum that mostly counted the updater's `latest.json`) and stars; views and link clicks from each platform's own stats.
- After week 4: which hooks and audiences moved downloads; that decides the next round.

## Open for the owner

1. The reworded hooks 1 and 5.
2. The download page link for the end card.
3. Video 1: "Cho Mac chip M" in the first seconds (off screen since v15's "one subject per frame").
