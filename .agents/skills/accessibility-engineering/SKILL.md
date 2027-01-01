---
name: accessibility-engineering
description: Use when changing interactive elements, animation, tabs, accordions, forms, colour, or anything keyboard and screen-reader users touch.
---

# Accessible by default, checked by hand

## When to use
Tabs, pause controls, accordions, form, demo, colour or motion changes.

## Rules this site already follows — keep them
- Industry workflows are a real tab pattern: `aria-controls`,
  `tabpanel`, roving tabindex, Arrow/Home/End keys.
- Auto-rotation (7s) has a visible pause control with a live dot and
  countdown; hovering holds it and the label says "Rotation held" —
  a silent freeze reads as broken. Pause freezes the illustration
  mid-step too, and resume continues from that spot.
- `prefers-reduced-motion`: no zoom, no typing loop, no rotation
  surprises; all content visible. Reveal animations never hide
  content from no-JS or reduced-motion visitors.
- Form: focus moves to the success heading on submit and back on
  edit; errors are announced; contact details optional.
- Targets at least 44px; visible focus outline; skip link present.
- Decorative animation is `aria-hidden`; the canvas carries a text
  description of the workflow it pictures.

## Watch-outs
- Coral `#d96e56` small text on cream measured 2.9:1 — it must not
  carry meaning alone. Ink on cream is ~11.9:1; keep body text there.
- Interactive elements inside `role="img"` (a past bug) hide controls
  from screen readers. Structure first, decorate second.
- Colour-only state: active/done workflow nodes also get a check
  badge and position change, not just a colour swap.

## Verification
Keyboard-only pass: nav, tabs (arrows), pause, demo, form, FAQ.
Reduced-motion emulation: page complete and still. 320px width:
no overflow, targets still tappable. State what was actually
tested — emulated viewports are not physical devices or Safari.
