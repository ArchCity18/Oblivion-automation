---
name: test-engineering
description: Use when adding or changing tests, the demo classifier rules, WhatsApp link building, or CI.
---

# Tests that catch the embarrassing bugs

## When to use
Classifier changes, WhatsApp link changes, new logic, CI edits.

## Setup
`npm test` runs node:test over `tests/*.test.mjs`, importing the
TypeScript modules directly — no test framework dependency, keep it
that way. CI (`.github/workflows/main.yml`) runs tests before
install, then `npm ci`, then build (which typechecks). The GitHub
App cannot write workflow files; workflow changes are an exact
paste by Archilles, verified by reading the file back.

## What good coverage looks like here
- Classifier: canned prompts are the easy part. Test realistic
  Ghanaian phrasing ("Chale my tooth dey pain me…"), multi-intent
  messages, negation ("no emergency", "not in pain", "dont want to
  view"), misspellings (must degrade to human review, not guess),
  empty/emoji/keyword-stuffed input, urgent escalation, and medical
  safety (human follow-up, never medicine advice).
- A negation must not cancel a real alarm later in the same message:
  "not urgent yesterday but now severe pain and bleeding" escalates.
- WhatsApp links: context and source tag present, text encoded,
  number exact.
- Every bug found in the wild becomes a regression test with the
  visitor's actual phrasing (personal details removed).

## Common mistakes
- Asserting the whole reply string when the topic/handling is the
  behaviour that matters — brittle tests get deleted, then bugs return.
- Claiming CI is green when only local steps ran. If check runs are
  not readable, say so and run the identical steps locally.
- Testing only what the demo does well. The demo's job is honest
  degradation; test the edges hardest.

## Verification
Report real counts (tests run/passed), and name what is not covered:
physical devices, Safari, real WhatsApp sends.
