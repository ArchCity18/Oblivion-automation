# Redesign report — n8n-level composition, Oblivion colours (2027-01-01)

## Decision on record
Archilles: "maintain the colour of our UI/UX but do the rest."
The redesign prompt's pink/black/grey palette was NOT adopted.
Cream `#f3eee4`, ink `#172f42`, terracotta `#934533`, teal `#347c78`,
paper `#fffaf2` and the dark workflow/trust panels remain canonical.
Composition, scale and structure follow the prompt; identity stays
Oblivion's. No screenshot reference was attached, so this was built
from the prompt text and the December n8n fluidity study — composition
inspiration, no copied branding, assets or layout.

## What changed, section by section
- **Nav:** wide floating pill (sticky), Services / Solutions /
  How it works / Pricing / About, terracotta pill CTA
  "Book a free workflow audit" (free audit is the existing offer).
  Mobile: accessible menu button (`aria-expanded`/`aria-controls`),
  CTA inside the opened menu.
- **Hero:** oversized centred headline, `clamp(3.5rem,6.2vw,5.8rem)`
  (89px at 1440, measured centre offset 0), human copy from PR #14
  kept word for word, two pill CTAs (audit / sample), proof row,
  dotted cream canvas across the page.
- **Workflow workspace:** large rounded outer surface (`#eae3d7`,
  28px radius, 1200px) directly beneath the hero, toolbar with
  "Illustrative workflow demonstration" label visible at every width,
  inner dotted paper canvas, living typewriter enquiry, four labelled
  nodes with directional connectors, grounding chips, approval branch
  expand (Approved / Not yet), execution animation, and selectable
  nodes (`aria-pressed`) revealing a plain-language explanation.
- **Demo:** restyled shell (20px radius), behaviour and deterministic
  disclosure unchanged; verified a sample reply renders.
- **Solutions:** industry tabs/panel kept (real tab pattern,
  pause-freeze verified frozen mid-step), larger type and radii.
- **How it works (new):** editorial 01–05 — Understand, Design,
  Build and integrate, Test realistic scenarios, Deploy and improve —
  large numerals, hairline dividers, no icon cards.
- **Human control / trust:** kept, section type scale raised.
- **Services:** editorial rows kept and enlarged (headings
  1.25–1.6rem, body 15px); details/flow/link unchanged.
- **Pricing:** prices, inclusions, 50/50 and separate-fees copy
  unchanged; 18px radius cards, readable 15px type.
- **Proof:** still hidden until genuine evidence exists. Nothing invented.
- **Final CTA (new):** large centred heading, audit + pricing pills.
- **Footer:** nav column added (real anchors only), contacts unchanged.
- **Mobile sticky bar** now hides while the hero is on screen (the
  hero already carries both CTAs) and at contact, as before.

## Tokens
Existing palette unchanged; added scale tokens in `src/tokens.css`:
`--type-hero`, `--type-section`, `--type-body`, `--space-section`,
`--radius-workspace`, `--radius-card`, `--dot`, `--paper`, `--panel`,
`--coral`, `--muted`. System font stack kept (owner decision open).

## Responsive + verification (headless Chromium, local dist)
Screenshots at 1440×900, 1280×800, 1024×768, 768×1024, 390×844,
360×800 — inspected; zero horizontal overflow and zero console/page
errors at every size. Workspace top edge inside the first viewport at
every size (866px at 1440×900). Node selection, mobile menu
(6 links, aria-expanded true), pause-freeze (state unchanged over
2.4s), and demo reply all exercised.
Contrast (computed): ink/cream 11.93, paper/terracotta 6.44,
muted/cream 6.39, teal headline/cream 5.20, label 6.59,
cream/dark panel 13.40 — all pass AA for their text sizes.
Tests 32/32, typecheck clean (in build), build clean:
JS 286.67 KB / 88.38 KB gzip, CSS 85.79 KB / 16.90 KB gzip,
prerender 38,984 bytes, OG PNG decoded as before.

## Known limitations
- Emulated viewports only; no physical device or Safari check.
- CSS grew (79→86 KB): redesign layer appended over legacy cascade
  rather than rewriting 876 lines blind; a consolidation pass can
  reclaim it once this composition is approved.
- `npm audit` still unverified (registry 403 in this environment).
- Designed-font decision and email mailbox confirmation still open.
