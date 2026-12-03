# CHECKPOINT — Austin Managed Home Watch build

Last updated: 2026-12-03 (Phase 0 in progress)

## How to resume
1. Read `BRIEF.md`, `PLAN.md`, `docs/CONVENTIONS.md`, then this file.
2. Orchestrator (Fable) delegates implementation to Opus subagents at medium effort, in parallel by pillar; reviews against PLAN §9.4 gates.
3. Continue from the first unchecked item below.

## Phase status
- [x] Setup: PRODUCT.md (`/impeccable init`, inferred from brief, no interview), git init, direction contract at `.impeccable/surfaces/src-pages-index-astro.md` (key cabinet world, code-led, roll ran degraded)
- [x] Phase 0: foundation (commit 17f8d90). Build + `check:all` pass; Lighthouse mobile 100/100 on shell pages. Astro pinned 7.4.1 (later patches reject Node 22.23.3).
- [x] Phase 1: launch core (commit 00a5679). 27 content pages + thank-you pages. LAN preview LIVE at http://192.168.10.200:8092 (`node scripts/preview-server.mjs 192.168.10.200 8092`, serves `dist/`, forms in test mode via `.env`).
- [x] Phase 2: complete the map. 8 Tier 2 locations, 4 audiences, for-realtors, partners, join-our-team, reviews, /learn/ hub, guides G1–G6, G15, G16. Preview rebuilt.
- [ ] Phase 3: guides G7–G14, G17–G18 + Tier 3 location data (unpublished)
  - IN PROGRESS, 3 parallel Opus agents (medium): H1 = G7, G8, G9, G10, G17; H2 = G11, G12, G13, G14, G18; T3 = 8 Tier 3 data files (`published: false`).
  - To resume: check `src/content/guides/` and `src/content/locations/` for missing slugs, re-brief, then build + `check:all` + Lighthouse + commit.
- [ ] Impeccable finish review + DESIGN.md
- [ ] SUMMARY.md

## Pages done / remaining
Done (Phase 1): / ; /home-watch/ + whats-included, how-it-works, pricing, reports, add-on-services, vs-house-sitter ; /service-areas/ + austin, lakeway, lago-vista, dripping-springs, cedar-park, leander, georgetown, round-rock ; /who-we-serve/ + second-home-owners, snowbirds ; /about/ /faq/ /contact/ /book-a-consult/ /get-the-checklist/ /privacy/ /terms/ ; /pricing/ redirect ; lead-magnet PDF (`npm run build:pdf`).
Done (Phase 2): /service-areas/ bee-cave, west-lake-hills, spicewood, jonestown, pflugerville, marble-falls, driftwood, liberty-hill ; /who-we-serve/ vacant-homes-for-sale, probate-and-estate-homes, relocating-away, extended-travel ; /for-realtors/ /partners/ /join-our-team/ /reviews/ ; /learn/ + what-is-home-watch, home-watch-cost, vacant-home-insurance-texas, leaving-your-house-empty-checklist, empty-house-problems, how-often-should-a-vacant-home-be-checked, home-watch-report-whats-inside, nhwa-accreditation-explained.
Remaining: Phase 3 list above.

## Gate results
### Phase 1 (2026-12-03, integrated build, 33 routes)
- Lighthouse mobile (perf/a11y/bp/seo): / 100/100/100/100; /home-watch/ 100s; /service-areas/lakeway/ 100s; /home-watch/pricing/ 100s; /who-we-serve/second-home-owners/ 100s; /book-a-consult/ 100s. LCP 1.1–1.3 s, CLS 0. No guide template exists yet (Phase 2).
- Links: PASS. 34 pages crawled, 27 in sitemap, 0 broken, 0 orphans, 0 title/description length warnings.
- Schema: PASS. 68 JSON-LD blocks (LocalBusiness 1, WebSite 1, FAQPage 21, BreadcrumbList 26, Service 19). No AggregateRating/Review.
- Location uniqueness: PASS. 8 pages, highest pair austin / cedar-park: Jaccard 0.183, sequence 0.454 (limit 0.60). Matrix: `.reports/location-similarity.txt`.
- Forms: PASS. No-JS urlencoded POST to test webhook on the LAN preview returned 303 to /thank-you/consult/ and logged the payload; JS path verified in Phase 0.
- Copy lint: PASS (no em dashes, banned words, phone patterns). Claim words reviewed by hand in `.reports/claims-review.txt`: insured/bonded/accredited appear only in the FAQ's truthful "No" answer.
- Impeccable detector: findings fixed by each agent as flagged; full finish review scheduled after Phase 3.

### Phase 2 (2026-12-03, integrated build, 58 routes)
- Lighthouse mobile: /, /home-watch/, /service-areas/jonestown/, /learn/vacant-home-insurance-texas/, /learn/, /who-we-serve/probate-and-estate-homes/, /for-realtors/ all 100 perf / 100 a11y / 100 bp / 100 SEO. LCP 1.0–1.3 s, CLS 0.
- Links: PASS. 59 pages crawled, 52 in sitemap, 0 broken, 0 orphans, 0 meta-length warnings.
- Schema: PASS. 137 blocks (LocalBusiness 1, WebSite 1, FAQPage 44, BreadcrumbList 51, Service 32, Article 8).
- Location uniqueness: PASS. 16 pages, highest pair austin / cedar-park: Jaccard 0.181, sequence 0.452. Closest new pair liberty-hill / pflugerville 0.171 / 0.439.
- Forms: PASS. Partner and provider no-JS posts returned 303 and logged.
- Copy lint: PASS. Claim words reviewed: our status stated only in /faq/ and the NHWA guide; other hits are "licensed vendors", homeowner-policy text, and "ask any provider" advice.

## Open flags
- No partner signed in any city: location pages use an address-level coverage note instead of claiming a local team.
- FAQ and the NHWA guide state plainly that Austin Managed is not insured, bonded, or NHWA accredited (truthful disclosure, not a claim). Owner to confirm they want this disclosed on-site.
- Partner pages use form-specific hero buttons ("Tell Us About a Listing", "Tell Us About a Client", "Apply to Partner With Us") instead of the consult CTA.
- Owner decisions still open (PLAN §11): phone, contract/cancel/pause terms, response-time commitment, booking tool, partner referral terms, logo, founder photo.
