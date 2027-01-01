---
name: react-typescript-engineering
description: Use for any code change in this React 19 + TypeScript + Vite site — components, content data, the demo classifier, build scripts.
---

# Engineering this codebase

## When to use
Every code change. This site must stay maintainable by one student
founder, so boring and readable beats clever.

## Map of the code
- `src/siteContent.ts` — single source for business content: contact
  details, pricing, FAQ, offers, industry workflows, trust points.
  Copy lives here or in the component that renders it, never both.
- `src/App.tsx` — page composition, hero, demo wiring.
- `src/components.tsx` — Logo, WorkflowCanvas (living hero),
  IndustryWorkflows (tabs + animated illustration + pause),
  TrustSection, Reveal, usePrefersReducedMotion.
- `src/ConversionSections.tsx` — pricing, next steps, founder, intake form.
- `src/demoClassifier.ts` — pure, deterministic, unit-tested sample
  classifier. Not live AI; keep the header comment true.
- `src/whatsapp.ts` — every wa.me link, with context + source tag.
- CSS: `src/tokens.css` (variables only) → `src/base.css` →
  `src/sections.css`. Import order is the cascade; respect it.
- Build: `tsc -b && vite build`, SSR prerender
  (`scripts/prerender.mjs`), OG PNG decoded from base64
  (`scripts/og-image.mjs`, because the publishing connector is
  UTF-8-only — do not "simplify" this away).

## Principles
- No new runtime dependencies without a measured reason. React and
  ReactDOM are the only ones; animation is CSS + IntersectionObserver.
- Strict TypeScript, no unused locals/parameters (that setting is how
  a dead 887 KB Three.js chunk survived once — never again).
- Prerendered HTML must contain the real page; hydration must be
  error-free. Content visible without JS and with reduced motion.
- Pause means pause: any control labelled pause freezes everything
  moving in its scope, visibly, and resume continues from the spot.

## Common mistakes
- Editing copy in a component when it lives in `siteContent.ts`
  (creates the contradiction class of bug).
- Adding a fourth CSS file or `!important` to win a specificity fight
  instead of fixing the rule. Remaining `!important`s are load-bearing
  mobile overrides and reduced-motion guarantees — check before touching.
- Snapshot-pushing `.github/workflows/` (the GitHub App cannot write
  it) or binary files (UTF-8 only; base64 + build decode instead).

## Verification
`npm test` (node:test, imports the TS classifier directly),
`npm run typecheck`, `npm run build` — then preview, screenshot at
390px and 1440px, zero console errors, zero overflow.
