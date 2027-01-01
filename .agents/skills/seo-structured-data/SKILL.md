---
name: seo-structured-data
description: Use when changing titles, meta/OG tags, canonical, robots, sitemap, JSON-LD, or share images.
---

# Being findable and shareable, honestly

## When to use
Anything in `index.html` head, `public/robots.txt`,
`public/sitemap.xml`, favicon/OG assets.

## What exists and why
- Canonical `https://oblivion-automation.vercel.app/`, description
  naming Ghana small teams and human approval.
- OG/Twitter cards point at `/og-image.png` (1200×630 PNG — WhatsApp
  renders PNG, often blanks SVG). The PNG is stored base64 in
  `public/og-image.png.b64` and decoded at build; the SVG remains as
  a source artefact. Do not point meta back at the SVG.
- JSON-LD `ProfessionalService` with only true facts: name, URL,
  email, phone, Accra/GH, founder. No ratings, no reviews, no
  opening hours we have not committed to — structured data is a
  claim, held to the same honesty bar as visible copy.
- Prerendered HTML means crawlers and no-JS visitors get the real
  page, pricing included. Keep it that way.
- `robots.txt` + `sitemap.xml` list the one real page. Branded
  `public/404.html` returns a true 404.

## Procedure
1. Change copy in meta and on page together; they must not diverge.
2. Prices or contact details change → update meta, JSON-LD, noscript
   fallback and `siteContent.ts` in the same change.
3. New page → canonical, sitemap entry, OG tags, prerender check.

## Common mistakes
- Keyword-stuffed titles that no human would click.
- Structured data describing services/proof that do not exist yet.
- Forgetting WhatsApp caches link previews; a changed OG image may
  need a fresh share to show. Do not claim WhatsApp rendering is
  verified unless someone actually shared it.

## Verification
Fetch live HTML; assert canonical, OG PNG, JSON-LD parse, robots/
sitemap/404 status codes, and that prerendered pricing is present.
