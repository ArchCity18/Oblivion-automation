---
name: performance-engineering
description: Use when bundle size, animation cost, images, fonts, or load behaviour on low-end Android and Ghanaian mobile data is in question.
---

# Fast on the phone the customer actually has

## When to use
Dependency additions, animation changes, asset changes, any
"make it richer" request.

## Budget and evidence (measured, Jan 2027)
- Main JS ~281 KB / ~87 KB gzip; CSS ~79 KB / ~15 KB gzip;
  prerendered HTML ~40 KB. ReactDOM is most of the JS; app code is
  small. No webfont download (deliberate system stack), no hero image.
- History that set the rules: a dead Three.js chunk once shipped
  887 KB to every deploy; framer-motion cost ~124 KB gzip for
  fade-ups and was replaced with CSS + IntersectionObserver.
  Every dependency must now argue for its kilobytes.
- Hashed assets are immutable-cached for a year; HTML revalidates.
- Animation: one mover per viewport, ease-out, no perpetual loops
  except the small CLICK HERE bob and the workflow execution while
  in view. Loops pause off-screen (IntersectionObserver) and under
  reduced motion — battery is a feature on low-end Android.

## Procedure
1. Measure before and after on the same build; report both numbers.
2. Profile before rewriting: is it JS parse, CSS, animation, layout?
3. Prefer deleting code/assets to optimising them.

## Common mistakes
- Adding a library for one interaction CSS can do.
- Animating layout properties (width/height/top) instead of
  transform/opacity; the trust accordion's grid-rows animation is
  the deliberate, measured exception.
- Claiming live Ghana-mobile timings from a local unthrottled run.
  Local numbers are labelled local.

## Verification
Build output sizes quoted from the actual build; headless check for
overflow/console errors at 320/390/1440; CLS and animation count
sampled, not assumed.
