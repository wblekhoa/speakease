---
id: speakease-ux-onboarding-blueprint
type: ux
product: speakease
title: "SpeakEase — first-launch onboarding layout blueprint"
status: active
updated: 2026-11-29
summary: "Layout for first launch (permissions, then one model) taken from three Refero references; every visual value comes from WAVE. Pilot of the WAVE reference-research card."
tags: [area/layout]
---

# Layout blueprint - SpeakEase first-launch onboarding

Scope is rule SE-APP-010 (`docs/product/logic/app-shell.md`): first launch asks for Accessibility and Microphone,
then for one model; a returning user who lost a permission sees only the permission step; one with both goes straight
to the app. Today's screens: `src/components/onboarding/AccessibilityOnboarding.tsx` (two permission cards) and
`src/components/onboarding/Onboarding.tsx` (model list). This blueprint changes layout only, not the rule.

## Sources

- Refero screen 82fc2024-e52d-4794-905c-11ab573e2086 - Limitless "Get started" setup list (https://refero.design/pages/82fc2024-e52d-4794-905c-11ab573e2086)
- Refero screen bf74f915-1263-40f7-87e7-82ba47055c7e - fal "Select model set" stacked option cards (https://refero.design/pages/bf74f915-1263-40f7-87e7-82ba47055c7e)
- Refero flow 13230 - Willow voice dictation onboarding, iPhone (https://refero.design/flows/13230); flow logic only, not layout

## Blocks

Step 1 - Permissions (first launch, and the only step a returning user with a lost permission sees)

1. Step marker: "1 of 2", hidden when a returning user only re-grants a permission.
2. Product mark and one sentence on why: speech stays on the Mac; the app needs to hear you and to paste where the cursor is.
3. Setup list with two rows, Microphone then Accessibility. Each row: icon, title, one-line reason, and at the row's end
   its state - a Grant button, then "waiting for System Settings" with a busy button, then a granted status.
4. A granted row dims and shows a done tick, as in the Limitless list; the next row's Grant becomes the one primary
   action. Only one primary action is on screen at a time.
5. When both rows are granted: a short "all set" status in place of the list, then the app moves on by itself
   (returning user: straight back to the app).
6. Checking state on open: a quiet loading state in the list area, not a full blank screen.

Step 2 - One model

1. Step marker: "2 of 2".
2. Heading: choose how SpeakEase hears you; one line on size and that it runs on the Mac.
3. Models already on the Mac (if any) come first as a short group; picking one ends onboarding.
4. Download group: the top suggested model as a pre-selected option card with a "suggested" label, its size and
   Vietnamese accuracy in one meta line; the other suggested models as plain option cards below.
5. "Show all models" disclosure under the suggested cards; the full list opens in place.
6. Download state lives inside the chosen card: progress bar, speed and a Cancel action; on error, an inline error
   line with Retry in the same card.
7. One primary action at the foot of the step: Download (or Use, for a model already present). It stays disabled
   until a card is chosen, and since the suggested card is pre-selected it is ready on arrival.

## Grid

Single centred column for both steps, narrow (about the width of one readable paragraph), in a fixed desktop window.
Rows in the setup list: icon at the start, text in the middle taking the free width, state at the end. Option cards
span the full column width, stacked one above the other.

## Hierarchy

Step 1: the eye meets the one-sentence why first, then the first ungranted row and its Grant button (the primary).
Granted rows recede. Step 2: the pre-selected suggested card first, then the primary Download action, then the other
cards; "Show all models" is the quietest item.

## Density

Airy. The setup list has two rows, so the step sits in the vertical middle of the window with a wide gap above the
heading. Option cards are denser inside than the gaps between them; the gap between groups is about twice the gap
between cards. WAVE's spacing scale sets every size.

## Adaptation

- keep: one setup list with a state per row and a single primary action at a time (Limitless)
- keep: stacked option cards, one pre-selected, with a confirm action at the foot (fal)
- keep: say why before the macOS permission prompt appears (Willow)
- replace: the reference's brand-tinted selected card and gradient page → WAVE ChoiceCard checked edge on a plain surface
- replace: the reference's done-row tick → WAVE Status (success) at the row end
- replace: fal's model chips inside each card → one meta line (size, accuracy), as SpeakEase has no model sets
- avoid: Willow's full-screen iPhone sheet and progress bar on top; this is a fixed Mac window with two short steps
- avoid: more than one primary action per step; avoid a carousel or a welcome tour before the permissions
- avoid: a left sidebar during onboarding (Limitless has one); SE-APP-010 shows onboarding before the app frame
- verify: a returning user with one lost permission sees only Step 1 without the step marker
- verify: downloading, cancel and error states stay inside the card and never move the primary action
- verify: Windows (no Accessibility row; Microphone opens Settings) still reads as one list
- proposal, not in SE-APP-010 (owner decides): a third step "try it" - hold the shortcut, say a sentence, see it land
  in a practice field (Willow's record → review pattern). It would need a rule change before any build.

## WAVE mapping

Note: SpeakEase takes only colour values from WAVE today (decision 2026-10-11, values hand-copied into
`src/styles/theme.css`); its components are the Handy fork's Tailwind ones. The mapping below is what a WAVE build
would use. Loading WAVE's component CSS in SpeakEase is a new dependency and an owner decision.

- Step marker → Stepper (compact, horizontal) or plain text; Stepper is heavier than two steps need
- Setup list rows → List + ListRow (leading icon, title + subtitle, trailing control)
- Grant / Download / Retry / Cancel → Button (primary for the one main action, secondary or ghost otherwise; loading for waiting)
- Granted state, "all set" → Status (success)
- Model cards → ChoiceCard (radio), "suggested" label → Badge
- Download progress → Progress (inside the card)
- Download error → Alert (danger, inline, with one action)
- Gaps: product wordmark (a SpeakEase asset, not WAVE); download speed readout (plain text in the card meta line, no component needed)
