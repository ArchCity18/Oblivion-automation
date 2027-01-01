---
name: conversion-optimization
description: Use when changing anything a visitor reads or clicks on the Oblivion Automation site — hero, demo, pricing, CTAs, form, FAQ — to turn more of the right visitors into WhatsApp conversations without tricks.
---

# Conversion optimisation, the honest way

## When to use
Any copy, layout or CTA change. If a change cannot say which visitor
hesitation it removes, it is decoration — park it.

## Principles
- One primary action per screen: talk on WhatsApp. Everything else
  (demo, pricing, FAQ) exists to make that tap feel safe.
- Answer the three buyer questions in order: Is this for a business
  like mine? What exactly happens? What does it cost?
- Scarcity only when real. "First three clients" founding price is
  real; a countdown timer would be a lie and is banned here.
- Context travels with the click. Every CTA builds its WhatsApp
  message through `src/whatsapp.ts` with plan/service/industry plus a
  source tag, so Archilles knows where a conversation came from and
  the visitor never re-explains themselves.
- Prices in cedis, inclusions visible without a tap, 50/50 terms and
  separate Meta/AI fees stated where the price is, not buried.

## Procedure
1. Name the hesitation the change removes, in the visitor's words.
2. Check the claim against what is actually built. The demo is a
   deterministic sample (`src/demoClassifier.ts`); copy must never
   imply live AI, a live calendar, or a connected WhatsApp.
3. Keep contact details exact: WhatsApp +233 50 512 1863, email
   obilivionautomation@gmail.com (extra "i" after the "b" — confirmed).
4. Preview first, screenshot at phone width, owner approves, then merge.

## Common mistakes
- Hiding inclusions behind a tap (fixed Dec 2026 — do not regress).
- A FAQ answer contradicting the pricing cards (also fixed; the FAQ
  and cards both read from `src/siteContent.ts`, keep it that way).
- Generic "Contact us" CTAs that drop the context the visitor gave.
- Adding analytics cookies to measure conversion. Decision on record:
  no analytics; source-tagged WhatsApp prefills are the measurement.

## Voice (how Oblivion sounds)
Plain words a busy owner uses: customers, messages, team, price,
today. Short sentences, contractions, Ghanaian reality (WhatsApp,
cedis, "left on read") without slang that dates. Honest limits said
warmly: "rather than guess", "no black box".
Avoid: leverage, seamless, cutting-edge, revolutionise, "solutions",
"grounded", "visibility", exclamation marks doing the selling.
Before: "Suitable for a grounded first reply."
After: "A straightforward question, answered from approved information."
Before: "Full visibility on every enquiry."
After: "You can see everything it did."
Full change list with veto numbers: `docs/HUMAN_VOICE.md`.

## Verification
- Click every changed CTA in the preview; read the prefilled WhatsApp
  message it produces.
- Phone width first (390px), then desktop. No horizontal overflow.
- `npm test`, `npm run typecheck`, `npm run build` all green.
