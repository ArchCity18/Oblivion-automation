---
name: production-readiness
description: Use before merging or deploying anything — preview review, owner approval, live verification, and honest reporting of what is proven.
---

# Preview first, prove it live, report plainly

## When to use
Every change that reaches `main` or production.

## The sequence (no shortcuts)
1. Branch from current `main`; verify the head SHA first — local
   copies lag.
2. Snapshot-push only the intended files. Exclude
   `.github/workflows/` (App cannot write it), generated dirs, and
   binaries (UTF-8 only; base64 + build decode for the OG PNG).
3. Draft PR stating what changed, what was tested, and "do not merge
   without owner approval".
4. Vercel preview READY; verify the preview itself (status, markers,
   headers) — previews are deployment-protected, use authenticated
   fetch; production must still serve the old version.
5. Screenshot the change at the owner's width; the screenshot must
   show the change working, because approval may come seconds later.
6. Merge only on Archilles' explicit approval for that PR. Verify
   head/base immediately before merging.
7. Production deployment READY is not "live": fetch the public URL,
   check the new marker/assets/headers, then say live.
8. Sync the local copy; record what remains unproven.

## Honesty rules
- Merged, deploying and live are three different states; claim only
  the one with evidence.
- A fast approval tap is permission, not testing.
- Name the unproven pile: physical devices, Safari, real WhatsApp
  sends, mailbox receipt, CI green if check runs are unreadable.
- Correct an earlier claim in the same conversation when evidence
  contradicts it.

## Rollback thinking
Static site, git history intact: revert the merge commit and let
Vercel redeploy. Know the previous good SHA before merging
(e.g. main was `440d256` before the Jan 2027 adapted programme).

## Verification checklist
Tests/typecheck/build counts quoted; preview URL and head SHA in
the report; live markers fetched after merge; one clear next
decision for the owner, not a stack of asks.
