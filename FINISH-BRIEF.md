# FINISH Brief — Austin Managed SEO Audit (restart, updated scope)

You are Fable in ~/code/austin-managed-homewatch. A previous run of the SEO audit (per SEO-AUDIT-BRIEF.md) did most of the work in the working tree and then the tmux session died before writing the report or committing. Do NOT redo the audit from scratch. Finish it.

## Updated scope (Nick, 2026-12-03 15:23 — supersedes the original brief where they conflict)
1. SEO audit + fixes per SEO-AUDIT-BRIEF.md — largely DONE in the working tree.
2. Tier 3 city pages ARE to be published (authorized): Wimberley, Fredericksburg, Canyon Lake, Buda, Kyle, Hutto, Manor, San Marcos. Their frontmatter already shows published: true in the working tree — verify all 8.
3. YOU commit all changes to main and push to origin yourself at the end (the original "do not commit" rule is superseded).

## State verified by the parent agent at restart (2026-12-03 ~21:31 UTC)
- git status: 57 files modified, plus untracked SEO-AUDIT-BRIEF.md, public/apple-touch-icon.png, public/logo.png, src/pages/llms.txt.ts
- dist built 21:28 UTC; dist/sitemap-0.xml has 70 URLs including wimberley and buda
- .reports/lighthouse.txt (21:30 UTC): mobile 100/100/100/100 on /, /home-watch/pricing/, /service-areas/, /service-areas/lakeway/, /service-areas/wimberley/, /service-areas/kyle/, /learn/what-is-home-watch/, /book-a-consult/ — LCP 1.0–1.3s, CLS 0
- .reports/meta-lengths.txt: no warnings. .reports/claims-review.txt and location-similarity.txt generated 21:28 UTC.
- HEAD is still 7ab9ddd; nothing committed yet. No SEO-AUDIT-REPORT.md exists.

## Remaining work
1. Re-verify: export PATH="$HOME/.local/node22/bin:$PATH"; run the project checks (npm run build and any check:all / link / schema / copy-lint scripts present in package.json). Fix anything that fails, in source only.
2. Sanity-check the full diff: NO new insurance/bonding/licensing/accreditation/guarantee/rating/review-count/years-in-business claims (the truthful "No, we are not insured/bonded/accredited" FAQ disclosure is fine and pre-existing); NO em dashes added in customer-facing copy; no aggregateRating/review schema.
3. Write SEO-AUDIT-REPORT.md in repo root: per-checklist-item PASS/FIXED/ISSUE from SEO-AUDIT-BRIEF.md, what changed (file list), Lighthouse scores from .reports/lighthouse.txt, schema validation method + result, a dedicated "Tier 3" section listing each of the 8 cities and its published status/URL, and an "Owner actions" section (GSC submission steps, any server-level items). Mark anything you could NOT verify.
4. Commit ALL changes (including SEO-AUDIT-BRIEF.md and SEO-AUDIT-REPORT.md) to main with a clear message, push to origin, and confirm git status is clean and git log -1 matches origin (git ls-remote).
5. Print in the tmux pane exactly: SEO AUDIT COMPLETE plus one-line counts (fixed N, issues remaining M).

Do not deploy (the parent agent deploys via Dokploy and verifies live). Work autonomously; approve routine prompts yourself.
