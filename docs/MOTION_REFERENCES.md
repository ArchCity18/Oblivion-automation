# Motion references audit — 2 January 2027

Archilles sent three motion libraries. All three were read and audited
only: nothing was installed, no installer/MCP/CLI was run, and no code
was copied. Patterns were adapted in Oblivion's own CSS with zero new
dependencies, inside the existing rules: one mover per viewport,
ease-out, no bounce, reduced motion respected, copy/prices unchanged.

## What each repo actually is

### Jakubantalik/transitions.dev
A UI-motion product: 66 crafted transitions (51 free, 15 Pro) as
copy-ready CSS/React, agent skills, a CLI (`npx transitions-dev`) and a
Motion Agent (`npx transitions-agent`) that scans a codebase and
proposes fixes. Licence is custom, not MIT for the library: use and
modify in unlimited personal/commercial projects, but do not
redistribute it as a competing library; the CLI/agent tooling is MIT.
Safety: the install paths execute third-party code (`npx …`,
`npx skills add …`) and Pro recipes come from an authenticated API.
Nothing looked obfuscated in the README/repo layout, but executing
their agent against our codebase was unnecessary risk for patterns we
can write ourselves. Not run.

### iurvish/uselayouts
Animated React micro-interaction components built on Framer Motion +
Tailwind, shadcn-compatible, installed via the shadcn CLI registry
(`npx shadcn add https://uselayouts.com/r/…`). MIT licence. Safety:
registry installs pull remote component code into the project, and the
stack (Framer Motion + Tailwind + shadcn) is exactly the weight we
removed in P2. Patterns read from descriptions only; nothing fetched
into the codebase.

### easiblu/motion-brew-components
104 animated React components for Tailwind v4 built with Motion and
GSAP (some Three.js), one file each, also via npm or a remote MCP
server (`claude mcp add … https://motion-brew.com/mcp`). MIT licence.
Young repo (created Nov 2026, few commits). Safety: connecting a
remote MCP server or curl-ing component files from their site is a
supply-chain decision, not a design one. Not connected, not fetched.

## Adopted (adapted in our CSS)

| Pattern | Source idea | Oblivion use |
| --- | --- | --- |
| One motion token scale | transitions.dev tokens | `--motion-press/hover-in/hover-out/panel/settle` in `tokens.css` |
| Origin-aware menu | transitions.dev menu dropdown | Mobile nav reveals from toggle corner, links stagger, close quicker than open |
| Success settle | transitions.dev success check | Approval pill settles once (scale .94→1.03→1, 520ms), no confetti |
| Hover/press feel | uselayouts micro-interactions | Hover asymmetry: enter 180ms, leave 280ms, press 140ms on buttons/cards/tabs |
| Pill tabs / accordion polish | Motion Brew pill tabs, blur accordion | Phase badge glide, trust marker rotate, FAQ/disclosure answer settles in |
| Panel crossfade | all three | Selected-node detail crossfades (keyed remount) instead of snapping |

## Rejected, explicitly

- Showcase/3D/tilt/magnetic/globe/particle/shader components — decoration
  that fights trust and the one-mover rule.
- Confetti, error shake, number flip/odometer, text blur swaps —
  psychology tricks; our buyer needs calm proof.
- Framer Motion / GSAP / Motion / Tailwind / shadcn adoption — we
  removed framer-motion in P2 (JS 400→278 KB) and will not re-add it
  for hover states CSS already does.
- Their CLIs, skills installers, registry and MCP server — unrun, by
  policy: audit first, adapt patterns, never blind-install.
- Dark-mode variants — light-only identity stands.
- Blur/spring overshoot — ease-out, no bounce, stands.

## Dead code removed

`.intake-form` CSS (contact form was removed in the four-acts pass).

## Skills install (audited, manual — npx NOT run)

Archilles then sent `npx skills add Jakubantalik/transitions.dev
-s transitions-ds`, `-s transitions-polish`, and `npx transitions-dev
skill`. The installers were **not executed**: an `npx` installer runs
third-party code with full local access before anyone has read it, and
the same result is available by copying audited files.

Audit of both skills at repo main `cc33d35`: 52 files total, only
Markdown (48), CSS (2) and licence text (2). No scripts, no network
calls, no credential/env access, no obfuscation, no instructions to
exfiltrate or override; URLs point only to transitions.dev. Two Pro
stub recipes mention `npx transitions-dev skill` as an upsell — noted,
not run. Licence permits installing/copying/modifying in commercial
projects; restriction is only against republishing as a competing
library, which a private repo install is not.

Installed manually (file copy) into `.agents/skills/transitions-ds`
and `.agents/skills/transitions-polish`, then applied: token scale,
open/close asymmetry (menu close 200ms < open 380ms), hover in/out,
40ms menu stagger, origin-aware menu, approval settle, hover gated
behind `@media (hover:hover)`. `npx transitions-dev skill` (the Pro
all-66 skill) was not run and not installed — it needs their CLI and
sign-in; the two free skills cover this site.

## Owner veto items

None — no copy, price, cap or claim changed. Motion timing is
eye-judged on the preview.
