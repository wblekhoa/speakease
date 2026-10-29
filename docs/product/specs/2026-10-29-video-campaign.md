---
id: speakease-spec-2026-10-29-video-campaign
type: spec
product: speakease
title: "SpeakEase — Video campaign: speech-to-text tasks, free on your Mac"
status: approved
approvedBy: "Lê Khoa (owner chat 2026-10-29: \"Duyệt danh sách video\")"
approvedAt: 2026-10-29
updated: 2026-10-29
summary: "Four-week short-video campaign for SpeakEase: one comparison spine (Telex typing and Mac Dictation) with pain-point satellites for AI chat users, English learners and people who find typing hard; eight videos, two a week, TikTok, Reels, the owner's Facebook and AI groups."
tags: [area/video, area/publish, area/voice, surface/macos]
relations:
  derivedFrom: [speakease-decisions, speakease-goal, speakease-spec-2026-10-28-competitors]
  changes: []
---

# SpeakEase — Video campaign (approved 2026-10-29)

Built from the owner's answers in `decisions.md` (2026-10-29, rounds 1 and 2; lineup approved the same day). Nothing
is recorded or posted before 0.1.2 is released. Scripts: `2026-10-29-video-campaign-scripts.md`.

## Status of each item

| Item | Status | Value |
| --- | --- | --- |
| Strategy | DECIDED | B (comparison spine) + A (one pain point per video) as satellites |
| Opponents | DECIDED | Typing with Telex/VNI; the Mac's built-in Dictation |
| Audience | DECIDED | Core: anyone who wants free speech-to-text on their own Mac instead of a paid app. Widened: AI chat users, English learners, people who find typing hard. Personal use only (licence) |
| Message | DECIDED (wording PROPOSED) | "The app helps with speech-to-text tasks" - kept broad so later features fit. Proposed closing line: *"Việc gì từ giọng nói ra chữ - SpeakEase lo, miễn phí, ngay trên Mac."* |
| Channels | DECIDED | TikTok, Facebook/Instagram Reels, the owner's personal Facebook, Facebook groups about AI (fewer posts, app-introduction videos) |
| Download link | DECIDED | A separate download page on the website (website repo) |
| Target | DECIDED | No number; read downloads weekly against 53 (2026-10-29) to learn |
| Version | DECIDED | Release 0.1.2 first, then record |
| UI in videos | DECIDED | English, like the website article |
| Voices | DECIDED | Two different AI voices: one narrates, the other speaks every line into the app (owner, 2026-10-29: no owner recording) |
| Cadence | DECIDED | 2 videos a week, 4 weeks |
| AI-group format | DECIDED | One 60-90 s app introduction; the "speak a Vietnamese prompt to an AI chat" video |
| Video lineup below | DECIDED | Approved 2026-10-29; hooks 1 and 5 reworded by the AI for accuracy, owner to confirm |

## Rules every video keeps

- The text on screen is what the app really produced from the second AI voice played into its microphone; no staged
  results. The narration voice never goes into the app. A small "Giọng đọc AI" label shows while that voice speaks.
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
| 1 | 1 | Spine | Core | "3 lượt chat với AI: gõ Telex hay nói?" | Split screen: the same three-turn AI chat about a side project, typed with Telex on the left, spoken on the right; a close-up of the text landing in the focused chat input; turn counter and input-only timer on both (~47 s) | ⌥ Space dictation |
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

- Weekly: `gh api repos/wblekhoa/speakease/releases --paginate --jq '[.[].assets[].download_count] | add'`
  (53 on 2026-10-29) and stars; views and link clicks from each platform's own stats.
- After week 4: which hooks and audiences moved downloads; that decides the next round.

## Open for the owner

1. The closing line wording.
2. The reworded hooks 1 and 5.
3. When 0.1.2 is released (recording starts after).
