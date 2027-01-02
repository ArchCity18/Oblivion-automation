# UI/UX gaps P0+P1 — 2 January 2027

Built from the gap audit (7.4/10) against transitions.dev, useLayouts
and Motion Brew. Zero dependencies, cream identity, four acts,
copy/prices/caps/contacts unchanged, reject list stands (no
3D/confetti/carousel/shimmer/dark/modal/form components).

## P0 — feedback & trust
- Copy-to-clipboard for email and WhatsApp number (footer + contact),
  with toast receipt (aria-live) and an honest fallback message if the
  clipboard is denied.
- CTA loading settle on every WhatsApp tap: brief spinner + aria-busy,
  navigation never delayed or blocked — visual receipt for slow data.
- SVG icon system (currentColor) replacing text glyphs: menu/close,
  plus/minus, check, arrows, mail, spark, hand, copy, share, reset,
  clinic/dispatch/home.
- Founder photo: NOT added. The supplied profile image
  (`user-profile-reference.jpg`, 400x400) is a Ghana Senior High School
  75th-anniversary logo, not a portrait of Archilles. Slot stays empty
  until a real founder photo is supplied; putting a school logo beside
  his name would damage the trust it is meant to build.

## P1 — guidance & play
- Scroll progress line (top, terracotta) + section-aware mobile sticky
  CTA label ("Pricing · Book your free workflow audit").
- Demo: Try another question (reset), Share this sample (WhatsApp
  share link to the demo), graceful no-match note when a custom prompt
  matches nothing ("goes to a person… try a sample question").
- Sliding pill indicator on industry workflow tabs (measured,
  transform/width transition, wraps safely).
- Stepper line-fill on What-happens-next when scrolled into view.
- Tap-to-explain cap hints on pricing cards ("What do these limits
  mean?") + tabular numerals for prices/limits.

Reduced motion: toast/pill/stepper transitions off, CTA spinner
static, scroll progress hidden.
