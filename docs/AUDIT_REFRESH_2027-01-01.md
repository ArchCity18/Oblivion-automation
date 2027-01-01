# Oblivion Automation — audit refresh, 1 January 2027

Scope Archilles approved: skills, audit refresh, design spec, positioning
verdict, human-voice copy pass. **No redesign.** This refresh diffs current
production against the 19 December 2026 audit instead of re-auditing from
zero — most of that audit was implemented, merged and verified live the
same night.

Audited: `main` at `440d256` ("Merge CI guards"), production
https://oblivion-automation.vercel.app, local tree identical to main
except this branch's docs/skills/tests/copy.

## Evidence gathered this time

- Live fetch: homepage 200, ~39 KB prerendered HTML, assets
  `index-C6NtHrJz.js` / `index-CVMaVoHH.css` (matching a fresh local
  build of this tree), CSP + nosniff + frame denial + referrer +
  permissions headers present, OG PNG meta, pricing, JSON-LD, contact
  details present in prerendered HTML.
- `/og-image.png` 200 `image/png` 67,204 bytes; favicon, robots,
  sitemap 200; unknown path returns branded 404 with true 404 status.
- Local gates on this exact tree: tests 32/32 (17 before this branch,
  +15 expanded classifier tests), typecheck clean, build clean.
  Bundle: JS 281.35 KB / 87.10 KB gzip; CSS 78.95 KB / 15.42 KB gzip;
  prerender injects 35,337 bytes; OG PNG decoded byte-identical.
- `npm audit` still cannot run here (registry returns 403,
  policy-denied). Dependency vulnerability status: **unverified**,
  same as December. Not clean — unknown.
- Dependabot: three open PRs, all major bumps — #4 vite 7.3.8→8.4.4,
  #5 typescript 5.9.3→7.0.2, #6 @vitejs/plugin-react 5.2.0→6.3.1.
  None merged; each needs a preview build and owner approval.
- Source grep: no `dangerouslySetInnerHTML`, `eval`, storage, fetch,
  or third-party URLs in `src/`; external links carry
  `noopener noreferrer`.

## December findings: what happened to them

Fixed and verified live in December (P0/P1/P2 + animation passes):
dead Three.js chunk and deps (A1), logo/favicon/OG/robots/sitemap
(C1), FAQ-vs-pricing contradiction (C2), hidden pricing inclusions
(C3), context-free CTAs (C4 — now source-tagged WhatsApp prefills),
form friction (C5), brittle classifier (C6 — extracted, tested,
expanded again in this branch), page repetition/flow (C7),
mobile CTA pile-up (C8), tab pattern + pause (X1), canvas role (X2),
form focus (X3), small targets (X4 mostly), framer-motion removal
and prerender (P1), CSS consolidation 8→3 files and immutable cache
(P2/A2), security headers (S1), draft disclosure (S2), Dependabot +
CI (S3/A4), branded 404 + noscript, PNG share image, pause freezing
the illustration.

Deliberately unchanged, still owner decisions:
- **Typography (A6):** deliberate system stack (Arial/Georgia) since
  December. Self-hosting Montserrat/DM Serif remains an open visual
  decision, recorded in `docs/DESIGN_SPECIFICATION.md`.
- **Email spelling (C9):** obilivionautomation@gmail.com is confirmed
  intentional; whether the mailbox receives mail is still unconfirmed
  by a test message. Highest-value five-minute check on this list.
- **Analytics (C4/S2):** none, by design; no analytics cookies,
  stated in the footer. Source-tagged prefills are the measurement.
- **Proof:** still correctly hidden; no real pilot yet. This remains
  the highest-value content the site can gain and cannot be coded.
- **Response-time/timeline promises:** still none published, because
  none were committed. Correct.

## New findings

| # | Sev | Finding | Fix / test |
|---|-----|---------|------------|
| N1 | M | Classifier negation bugs (found by new tests, fixed in this branch): "No emergency, I just want to book" and "not urgent but my parcel is late" escalated as emergencies; "I am not in pain" was treated as pain; "dont want to view" (no apostrophe) counted as a viewing request. `src/demoClassifier.ts` | Negated urgency/pain phrases are stripped before testing, so a later real alarm still escalates; booking negation accepts `dont`/`wont` and bare `view`. 15 new tests cover Ghanaian phrasing, misspellings, negation, multi-intent, emoji/keyword-stuffing, medical safety. 32/32 pass. |
| N2 | M | Three Dependabot major bumps open since December (vite 8, typescript 7, plugin-react 6). Majors can break build/config; leaving them open indefinitely also leaves the site on ageing tooling. | One preview PR at a time, build + tests + screenshot, owner approves each. Not bundled into this branch. |
| N3 | L | CSS has crept back up: 66 KB (Dec P2) → 79 KB minified after fluidity/animation passes; `sections.css` is 68 KB source with 12 lines containing `!important`. Still far below the original 87 KB, but the direction is worth watching. | Next visual pass: dead-class sweep with computed-style comparison, as done in P2. No action now. |
| N4 | L | JS 278 KB → 281 KB since P2 (living hero, pause freeze). Gzip 86→87 KB. Acceptable; recorded so growth is a decision, not drift. | Bundle numbers quoted in every delivery report (see production-readiness skill). |
| N5 | L | Coral `#d96e56` small text on cream measured 2.9:1 in December; no evidence it was re-checked where it carries meaning. | Contrast sweep of coral usages in the next visual pass; body text stays ink. |
| N6 | L | CI green status still not readable through the GitHub connector; local identical steps pass. | Owner glances at the Actions tab, or accept local-gates wording. Do not claim CI green. |

No critical or high findings. Nothing here needs a redesign; N2 and
the mailbox check are the only items with a clock on them.

## Verified / inspected / not verified

- **Verified:** live status, headers, assets, OG PNG, 404, prerender
  content (fetched); tests/typecheck/build and bundle sizes (run
  locally on this tree); classifier behaviour incl. new edge cases.
- **Inspected:** source for XSS sinks, storage, external calls,
  link rel attributes; Dependabot PR list via connector.
- **Not verified:** dependency vulnerabilities (`npm audit` blocked),
  CI check-run status, physical devices/Safari, real WhatsApp sends,
  WhatsApp preview rendering, email mailbox receipt, live Ghana-mobile
  load timings.
