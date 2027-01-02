# Oblivion Automation — design specification (as shipped)

Written 1 January 2027, documenting the existing design system so the
next change is consistent on purpose. This describes what is live;
it does not redesign anything.

## Identity decision on record

The Codex playbook proposed deep navy/graphite with coral accents.
The shipped identity — chosen by Archilles on 18 December 2026 and
kept through every pass since — is **light-only cream, ink,
terracotta and teal, with a dotted workflow canvas**. That shipped
identity is canonical. The playbook direction is recorded here as a
divergence and an owner decision, not silently adopted. No dark
toggle.

## Tokens (`src/tokens.css`, variables only, imported first)

- `--ink: #172f42` — text, dark panels
- `--cream: #f3eee4` — page background (theme-color matches)
- `--terracotta: #934533` — primary action, accents
- `--teal: #347c78` — checks, live states, success
- Supporting colours in use: paper `#fffaf2`, deep panel `#173249`,
  coral highlight `#d96e56` (decoration/large text only — 2.9:1 on
  cream, never small meaningful text), muted text `#526273`,
  check green `#35c759`, selection `#e9ad8e`.
- Motion: `--ease-out: cubic-bezier(.22,1,.36,1)`,
  `--ease-inout: cubic-bezier(.65,0,.35,1)`. No bounce, no overshoot.

## Typography

Deliberate system stack: `--font-sans: Arial, Helvetica, sans-serif`,
`--font-display: Georgia, 'Times New Roman', serif` for headlines.
Montserrat/DM Serif were once named but never loaded, so visitors
always saw these fallbacks; December's decision was to make the
fallback the design — zero webfont download, identical metrics
everywhere. **Open owner decision:** self-host subset designed fonts
as a visual pass, or keep the system stack permanently. Until he
decides, do not add font links.

## Layout and components

- Cream dotted canvas, floating pill nav (deepens shadow after
  scroll), pill CTAs, generous whitespace, fine borders over heavy
  shadows. Radii: pills 999px, cards 12–14px, small elements 3–6px.
- Page flow: hero (living workflow canvas) → sample demo →
  industry workflows → trust → services → pricing → what happens
  next → founder → FAQ/contact. Visual order matches DOM order.
- Mobile: single primary hero CTA (sticky WhatsApp bar carries the
  second), sticky bar hides at the contact section, canvas stacks
  vertically.
- Breakpoints in use cluster at 1050/1020/1000/900/860/820/760/680/
  640/560/420/390/360/350px. New rules should reuse an existing
  breakpoint before inventing one.

## Workflow visualisation

Nodes in execution order: enquiry → check approved info → classify
→ draft → owner approves. States: waiting, active (lift, terracotta
ring, icon scale), done (teal/green check pops), held for approval
(strongest glow), escalated to a person. Connectors fill like
progress, then sit still — no perpetual flowing dashes. Grounding
chips (Approved facts / Calendar / Lead log) light during
classify/draft. Hero enquiry pill types itself, rotating clinic /
dispatch / real-estate messages, then the workflow executes and
loops. Industry illustration executes on the same rhythm per tab.

## Motion rules

- Headline present at first paint; reveals are opacity +
  translateY(10px), ~450ms ease-out, staggered for cards.
- UI hover 150–350ms, colour/shadow + sliding arrow, max 2px lift;
  press scale ~0.985. Canvas camera zoom on expand: scale 1.07
  desktop / ~1.015 mobile, 800ms ease-in-out, branches stagger in.
- One mover per viewport. Perpetual motion is limited to the small
  CLICK HERE bob (1.2s, 3px) and in-view workflow execution.
- Pause means pause: the industry pause control freezes rotation
  AND the illustration mid-step; hover-hold is labelled
  "Rotation held"; resume continues from the frozen spot.
- `prefers-reduced-motion`: no zoom/transforms/typing/rotation;
  everything visible and still. No-JS: prerendered content visible.

## Accessibility rules

Real tab pattern with arrow keys; 44px targets; visible focus;
skip link; decorative motion `aria-hidden` with text description
for the canvas; form focus management; state shown by more than
colour (check badge + position). See the accessibility-engineering
skill for the checklist.

## Voice

Plain, warm, Ghanaian-business-owner language; honest limits said
warmly. Full guide and change list: `docs/HUMAN_VOICE.md`.

## Update 2027-01-01 — composition redesign (preview)
Owner kept the Oblivion palette and adopted n8n-level composition:
sticky floating pill nav with mobile menu, oversized centred hero
(`--type-hero`), large labelled workflow workspace with selectable
nodes, editorial How-it-works 01–05, final CTA, footer nav, wider
1280px container, larger section type (`--type-section`). Full
report: `docs/REDESIGN_REPORT.md`.

## Update 2027-01-02 — hero story (preview)
Owner asked to show the work: the hero workspace now loops three
phases — 1 Prompt (customer message types itself), 2 Workflow
(nodes execute, selectable), 3 Reply (chat draft, owner approval,
then sent) — with phase buttons, a pause control that freezes all
phases, off-screen pause, and a static all-phases state under
reduced motion / no-JS. Illustrative label stays visible; no live
AI or WhatsApp integration is implied.
