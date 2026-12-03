# CHECKPOINT — Austin Managed Home Watch build

Last updated: 2026-12-03 (Phase 0 in progress)

## How to resume
1. Read `BRIEF.md`, `PLAN.md`, `docs/CONVENTIONS.md`, then this file.
2. Orchestrator (Fable) delegates implementation to Opus subagents at medium effort, in parallel by pillar; reviews against PLAN §9.4 gates.
3. Continue from the first unchecked item below.

## Phase status
- [x] Setup: PRODUCT.md (`/impeccable init`, inferred from brief, no interview), git init, direction contract at `.impeccable/surfaces/src-pages-index-astro.md` (key cabinet world, code-led, roll ran degraded)
- [x] Phase 0: foundation (commit 17f8d90). Build + `check:all` pass; Lighthouse mobile 100/100 on shell pages. Astro pinned 7.4.1 (later patches reject Node 22.23.3).
- [ ] Phase 1: launch core, 26 pages, then LAN preview on http://192.168.10.200:8092
  - IN PROGRESS, 4 parallel Opus agents (medium effort), each building into `.tmp/dist-<x>`:
    - A: Pillar A (7 pages) + /get-the-checklist/ + checklist PDF script
    - B: /service-areas/ hub + 8 Tier 1 location data files
    - C: home + /who-we-serve/ hub + second-home-owners + snowbirds
    - D: about, faq, contact, book-a-consult, privacy, terms + docs/ops checklists
  - If resuming after an interruption: run `npm run build && npm run check:all`, see which of the files above exist, re-brief only the missing batch.
- [ ] Phase 2: complete the map, 24 pages
- [ ] Phase 3: guides G7–G14, G17–G18 + Tier 3 location data (unpublished)
- [ ] Impeccable finish review + DESIGN.md
- [ ] SUMMARY.md

## Pages done / remaining
None yet.

## Gate results
None yet.

## Open flags
- No partner signed in any city: location pages use an address-level coverage note instead of claiming a local team.
- Owner decisions still open (PLAN §11): phone, contract/cancel/pause terms, response-time commitment, booking tool, partner referral terms, logo, founder photo.
