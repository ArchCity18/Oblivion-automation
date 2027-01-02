# External audit fix pack — 2 January 2027 (preview)

Response to the raw-HTML site audit of 2 January 2027. One finding was
wrong: the live CSS already contained `:focus-visible` rules and
`prefers-reduced-motion` blocks (the scan missed them); they are kept.

## Fixed
1. **One H1.** The second `<h1>` was the no-JS fallback / error-boundary
   wordmark, not a section heading. Both are now styled `<p>` elements,
   visually identical; the hero H1 is the only H1 in the document.
2. **Privacy social tags.** `/privacy` now carries OG + Twitter tags with
   privacy-specific title/description. The "information,handled" spacing
   was a `<br>` extraction artefact; a space now precedes the break.
3. **Clean `/privacy` URL.** Canonical is `/privacy` (footer, sitemap,
   canonical, OG URL updated). Vercel rewrites `/privacy` to the static
   file and 308-redirects `/privacy.html` to `/privacy`.
4. **Icons.** `favicon.ico` (16/32/48) and 180×180 `apple-touch-icon.png`
   generated from the existing mark, stored base64 and decoded at build
   (connector is UTF-8 only), SVG favicon kept.
5. **Manifest.** `manifest.webmanifest`, cream theme, `display: browser`
   (no install prompt theatre), 192/512 PNG + SVG icons. No service
   worker; CSP `worker-src 'none'` unchanged.
6. **security.txt** at `/.well-known/security.txt` — email + site contact,
   expiry 2028-01-02, canonical + privacy policy link, no PGP claim.
7. **CSS trim.** 207 dead selectors removed (classes no longer in any
   source: old intake form, service cards, technical/JSON demo view,
   hero-message), duplicate overridden `@keyframes` and 3 unused custom
   properties removed, CSS comments stripped. Built CSS
   99,957 → 86,574 bytes (−13.4%), gzip ~19.3 → ~16.9 KB.
   Proof: computed styles + geometry for 741 elements identical to the
   previous build at 1440/390/360 (reduced-motion, headless Chromium).
8. **ACAO.** `Access-Control-Allow-Origin` is now pinned to the site
   origin in `vercel.json` instead of Vercel's default `*` (verify on
   preview; same-origin assets need no CORS).

## Deferred, with reasons
- **JS code-splitting (290 KB).** The bundle is React + the whole page;
  the demo/story are above the fold and prerendered/hydrated. Splitting
  risks hydration mismatch for a small win on a page whose TTFB is
  ~50 ms and JS gzip is ~90 KB. Revisit if a second page appears.
- **Email spelling** stays `obilivionautomation@gmail.com` — owner
  mailbox test pending; do not "fix" unilaterally.
- **Custom domain** — spend decision after first revenue.

## Bloat report
Zero dependencies added, lockfile untouched. Source changes are mostly
deletions (CSS) plus small static files (manifest, security.txt, icon
base64). Hotspot remains `src/sections.css`.
