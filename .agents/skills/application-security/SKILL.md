---
name: application-security
description: Use when touching headers, CSP, external links, the intake form, demo input handling, dependencies, or anything that could leak visitor data.
---

# Security for a static site that handles people's enquiries

## When to use
Header/CSP changes, new external resources, form or demo changes,
dependency updates, anything storing or transmitting visitor input.

## Current posture (keep it true)
- Static site, no backend, no auth, no storage, no third-party
  scripts, no analytics cookies. React escaping everywhere; no
  `dangerouslySetInnerHTML`, no `eval`.
- `vercel.json`: strict CSP (`default-src 'self'`, `object-src
  'none'`, `frame-ancestors 'none'`, `worker-src 'none'`;
  `style-src 'unsafe-inline'` only because React inline styles need
  it), nosniff, frame denial, referrer policy, permissions policy
  denying camera/mic/geolocation/payment/usb, COOP same-origin.
  Hashed `/assets/*` cached immutable for a year.
- The form and demo send nothing. They prepare a WhatsApp/email
  draft the visitor reviews and sends; the page says so plainly.
  Visitor text therefore ends up in a wa.me URL and browser history —
  disclosed, and the reason we never ask for sensitive details there.
- External links: `target="_blank" rel="noopener noreferrer"`, always.
- WhatsApp URLs built only via `src/whatsapp.ts` with
  `encodeURIComponent`; never string-concatenate raw visitor text.

## Procedure for changes
1. New external image/script/font? It needs a CSP change and an owner
   decision — default answer is self-host or skip.
2. New data collection (stored leads, analytics, booking)? That is a
   Ghana Data Protection Act conversation first: consent, purpose,
   retention, privacy page. Not a code-first change.
3. Dependency bumps: Dependabot opens them weekly (limit 3). Major
   bumps (vite, typescript, plugin-react) get a preview build and
   owner approval; never auto-merge.
4. `npm audit` could not run in the build environment (registry 403)
   as of Jan 2027 — dependency vulnerability status is unverified,
   not clean. Say so; do not claim otherwise.

## Common mistakes
- Weakening CSP to make an embed work without naming the trade-off.
- Putting secrets or client data in the repo. It is private, and
  still not a vault.
- Medical demo replies that stray into advice. Urgent or pain
  messages escalate to a person; the sample never recommends medicine.

## Verification
Fetch production and preview; assert headers present, CSP intact,
no console errors, form/demo still send nothing by themselves.
