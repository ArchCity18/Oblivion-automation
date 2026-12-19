# Oblivion Automation

Marketing site for Oblivion Automation, an Accra-based AI automation studio
helping small service teams reply to customer enquiries faster — with helpful
first replies, clear handoffs, and human approval where it matters.

> Reply to the next customer, while you're with this one.

## What the site includes

- A clearly labelled sample-enquiry demo for clinics, logistics/dispatch, and
  real estate. The demo classifier (`src/demoClassifier.ts`) is deterministic
  and rule-based; it is not connected to live AI, WhatsApp, a CRM, or a
  calendar, and nothing typed there is sent or saved.
- Five service offers: customer enquiry automation, lead capture &
  qualification, appointment scheduling, administrative workflow automation,
  and AI-assisted business operations.
- Published Ghana-cedi pricing with inclusions visible on each card
  (founding pilot, guided pilot, operations support), a "what happens
  next" section using only confirmed commitments (15-minute chat, free
  audit, fixed written quote, pilot with human approval — no invented
  response-time or delivery timeline), FAQ, founder section, a branded
  `public/404.html`, a `<noscript>` contact fallback, and a WhatsApp/email
  intake form that
  prepares a draft message. The form does not send or store details by
  itself; the visitor reviews the draft in WhatsApp or their email app and
  presses send there. WhatsApp links carry context and a source tag
  (`src/whatsapp.ts`) so conversations can be attributed to a section.

## Tech

- React 19 + TypeScript + Vite. No animation library: reveals are CSS +
  IntersectionObserver (`Reveal` in `src/components.tsx`), respecting
  reduced motion and visible without JS.
- System font stack (no webfont download); brand mark and favicon are SVG
- Security and caching headers in `vercel.json` (strict CSP, immutable
  caching for hashed `/assets/*`)

## Run locally

```bash
npm install
npm run dev
```

## Test and build

```bash
npm test          # demo classifier + WhatsApp link unit tests (node:test)
npm run typecheck # strict TypeScript, unused locals/parameters fail
npm run build
npm run preview
```

## Content

Business content lives in `src/siteContent.ts`: contact email, WhatsApp
number, pricing plans, founder details, proof, FAQ, service offers,
industry workflows and trust copy — a single content source. Sample demo
businesses/scenarios live in `src/demoData.ts`. Keep claims honest — no
invented pricing, testimonials, or client results. The proof section stays
hidden until there is a real walkthrough, pilot note, or customer quote.

## Structure

- `src/App.tsx` — page shell + sample demo
- `src/components.tsx` — logo, workflow canvas, industry tabs, trust
  section, reveal-on-scroll, reduced-motion hook
- `src/ConversionSections.tsx` — proof, founder, pricing, next steps, contact
- `src/tokens.css` / `src/base.css` / `src/sections.css` — design tokens,
  base styles, section styles (in cascade order; later rules override)
- `src/entry-server.tsx` + `scripts/prerender.mjs` — build-time prerender
  of the homepage HTML; the client hydrates it. An error boundary in
  `src/main.tsx` shows contact details instead of a blank page on failure.
- `.github/dependabot.yml` — weekly npm dependency update PRs.

## Analytics and privacy decision

No analytics and no analytics cookies. Conversion attribution is done with
source-tagged WhatsApp prefills only. Adding analytics later requires a
privacy note on the site first and an explicit owner decision.

## Deploy

Deployed on Vercel from the `main` branch. Build command: `npm run build`.
Output directory: `dist`. Changes go through a pull request and a Vercel
preview deployment; production is only updated after owner approval.
