---
id: speakease-spec-2026-11-11-promotion-strategy
type: spec
product: speakease
title: "SpeakEase — Promotion strategy: three fast directions and a few front videos"
status: approved
approvedBy: "Lê Khoa (owner chat 2026-11-11: \"Dùng bộ đề xuất\")"
approvedAt: 2026-11-11
updated: 2026-11-12
summary: "How SpeakEase is introduced from November 2026: AI-chat prompt clips, a maker's diary and Vietnamese Mac communities run in parallel, the video campaign shrinks to two or three front videos, and every direction leads to one download page with its own path."
tags: [area/publish, area/video, surface/macos]
relations:
  derivedFrom: [speakease-decisions, speakease-goal, speakease-spec-2026-10-29-video-campaign, speakease-spec-2026-10-28-competitors]
  changes: []
---

# SpeakEase — Promotion strategy (approved 2026-11-11)

Built from the owner's answer in `decisions.md` (2026-11-11). The rules every video keeps stay in
`2026-10-29-video-campaign.md`; that campaign is now direction A below.

## Starting point (2026-11-11)

| Fact | Value | Source |
| --- | --- | --- |
| Installs | `.dmg` 2, `.zip` 0 (0.1.0 and 0.1.1 together) | per-asset command under Measuring |
| Update checks | `latest.json` 72 | same command; not installs |
| Posts about SpeakEase | 0 | media-forge publishing log |
| Owner's reach | TikTok ~33,800 views over 16 posts; LinkedIn ~4,500 over 7; Threads ~2,400 over 14; Facebook not measured | media-forge `shared/publishing/performance-log.jsonl`, latest row per post |
| Download page | requested 2026-10-29, not built | publishing inbox `2026-10-29-speakease-download-page.md` |

## Directions

| | Direction | Who | Proof | Format · channel | Polish | Who posts |
| --- | --- | --- | --- | --- | --- | --- |
| A | Front videos (was the 8-video campaign) | Mac users in general | Measured times, real results | 20–30 s ad, landscape + vertical, wblekhoa TikTok, Reels, Facebook | v21 standard | Review flow |
| B | Speak prompts to an AI chat | Claude / ChatGPT users | Real screen recording of one long Vietnamese prompt | Raw 30–60 s clip, Facebook groups about AI, the owner's Facebook | Fast, real | Owner in groups; review flow on own channels |
| C | Maker's diary | People who follow the owner | Why and how SpeakEase was made, real numbers | Short posts, stills, short clips on TikTok, LinkedIn, Threads | Fast, real | Review flow |
| D | Vietnamese Mac communities | Mac users on Tinh tế, Voz, Mac groups on Facebook | Free, on the Mac, 6.3 % WER on Vietnamese (own test) | One introduction post with a short screen GIF | Fast, real | Owner posts and replies; AI drafts |

Not chosen on 2026-11-11: E (accuracy table against Mac Dictation), F (task tutorials for search), G (asking
creators), H (English launch).

## First two weeks after the download page is live

| Week | A | B | C | D |
| --- | --- | --- | --- | --- |
| 1 | Video 2 (a long prompt for an AI chat: typing against speaking, owner round 5 2026-11-12) opens; video 1 is not posted (owner 2026-11-12) | Clip 1: a long Vietnamese prompt for the owner's spending-app side project, spoken into a chat and sent | Post 1: why SpeakEase exists (Telex is slow, voice stays on the Mac) | Draft post for the owner; the owner picks the groups |
| 2 | — (the next front video is chosen from the numbers) | Clip 2: speak Vietnamese, the prompt lands in English (⌃ ⌥ Space) | Post 2: how the Vietnamese models were measured (60 FLEURS sentences) | Answer questions under the post; collect what people ask |

The next front video is chosen after week 2 from what moved installs (owner 2026-11-12: "Chỉ video 2, video sau chọn
theo số liệu").

## Rules for every direction

- Personal use only (PolyForm Noncommercial), released features only (0.1.1 today), Apple Silicon only, no medical
  claims; results on screen are real.
- Every post links to the download page with its direction's path; nothing links straight to GitHub.
- Before any claim that Mac Dictation adds no Vietnamese punctuation: dictate the line on this Mac (macOS 27) and use
  what really comes out; the setting read on 2026-11-12 shows `vi-VN` "Auto Punctuation" 0. Video 2 no longer makes
  this claim (owner round 5, 2026-11-12), so the owner's Mac Dictation text is not needed for it.

## Download page

- One page on the website, built now by the website lane (publishing inbox request of 2026-10-29).
- Added on 2026-11-11: one path or `ref` per direction (`a`, `b`, `c`, `d`) so visits and button clicks can be told
  apart. If the site has no page analytics, the split per direction is not measured, only the total.
- Live 2026-11-11: `https://www.khoajak.design/speakease`, direction paths `/speakease/a` … `/speakease/d` (redirect
  to `?ref=a` … `d`), English under `/en/speakease/`. GA4 counts `page_view` and `download_click` with `ref`.

## Measuring

- Installs, weekly, per asset (count only `.dmg` and `.zip`):
  `gh api repos/wblekhoa/speakease/releases --paginate --jq '.[] | .tag_name as $t | .assets[] | "\($t)\t\(.name)\t\(.download_count)"'`
- Visits and clicks per direction from the download page; views and comments from each platform.
- After week 2: which direction moved installs decides the third front video and what continues.

## Open for the owner

1. Which Facebook groups and forums direction D goes to (the AI drafts a list with the first post).
2. ~~The Mac Dictation check result before video 2 is made.~~ Withdrawn 2026-11-12: video 2 compares typing with
   speaking (owner round 5).
3. Direction C's first video is a 45–60 s maker story told as a chat with an AI, in the owner's own recorded voice
   (owner round 7, 2026-11-13; `decisions.md`). Waiting on: the two SpeakEase bugs fixed and released (cleanup answers
   the prompt; the paste does not show), the owner's paid-app install for the same-file comparison, the owner's
   recording of the approved script.
