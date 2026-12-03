# SUMMARY — Austin Managed Home Watch site build

Built 2026-12-03. Phases 0 to 3 are complete and every PLAN §9.4 gate passes on the final build.

**Preview (LAN only):** http://192.168.10.200:8092
Nothing was deployed publicly, no DNS, Dokploy or Cloudflare change was made, nothing was bought, signed up for or submitted, and no keyword was saved to OpenSEO.

## What was built

- **62 content pages**, static Astro + Tailwind, no JavaScript needed to read a page or submit a form. Plus 4 thank-you pages, a `/pricing/` redirect, a 404, and an internal `/styleguide/` (noindex).
- **Design system, "the key cabinet":** plans, cities, audiences and the sample visit report render as hanging key tags on deep green, warm off-white and one terracotta action per screen. Besley headlines, Atkinson Hyperlegible Next body, both self-hosted. Recorded in `DESIGN.md`.
- **Signature assets:** a fictional, clearly labelled sample visit report (HTML, not an image) and the 55-item visit checklist, both data-driven.
- **Content collections:** `locations` (24 files: 16 published, 8 Tier 3 unpublished), `audiences` (6), `guides` (18). A new city is one data file.
- **Forms:** consult, checklist, partner, provider application. Exact PLAN §7.3 fields, honeypot, optional Turnstile, GA4 events from PLAN §9.3, webhook target from env, test mode on in the preview.
- **Lead magnet:** `npm run build:pdf` writes `lead-magnet/austin-home-watch-checklist.pdf` (5 pages) from the same data as the checklist page. It is not linked on the site; it is meant to be emailed by the webhook automation.
- **Gate scripts:** `npm run check:all` (contrast, copy lint, link crawl, schema validation, location similarity) and `npm run check:lighthouse -- <paths>`.
- **Owner docs:** `docs/ops/` (GBP setup, citations, reviews engine, NAP, launch blockers), `README.md` (env vars, webhook payloads, adding a city, flipping a Tier 3 city live), `CHECKPOINT.md`, `docs/CONVENTIONS.md`.

## Page inventory

Base: http://192.168.10.200:8092

| Group | URLs |
|---|---|
| Home | `/` |
| Pillar A, home watch (7) | `/home-watch/`, `/home-watch/whats-included/`, `/home-watch/how-it-works/`, `/home-watch/pricing/`, `/home-watch/reports/`, `/home-watch/add-on-services/`, `/home-watch/vs-house-sitter/` |
| Pillar B, hub + Tier 1 (9) | `/service-areas/`, `/service-areas/austin/`, `/lakeway/`, `/lago-vista/`, `/dripping-springs/`, `/cedar-park/`, `/leander/`, `/georgetown/`, `/round-rock/` |
| Pillar B, Tier 2 (8) | `/service-areas/bee-cave/`, `/west-lake-hills/`, `/spicewood/`, `/jonestown/`, `/pflugerville/`, `/marble-falls/`, `/driftwood/`, `/liberty-hill/` |
| Pillar C, audiences (7) | `/who-we-serve/`, `/who-we-serve/second-home-owners/`, `/snowbirds/`, `/vacant-homes-for-sale/`, `/probate-and-estate-homes/`, `/relocating-away/`, `/extended-travel/` |
| Pillar D, guides (19) | `/learn/` and `/learn/` + `what-is-home-watch/`, `home-watch-cost/`, `vacant-home-insurance-texas/`, `leaving-your-house-empty-checklist/`, `empty-house-problems/`, `how-often-should-a-vacant-home-be-checked/`, `home-watch-vs-property-management/`, `second-home-maintenance-schedule/`, `snowbird-home-checklist-texas/`, `texas-freeze-vacant-home/`, `hail-storm-home-check/`, `ac-failure-empty-house-texas-heat/`, `selling-a-vacant-home-austin/`, `executor-guide-vacant-estate-home-texas/`, `home-watch-report-whats-inside/`, `nhwa-accreditation-explained/`, `smart-home-monitoring-vs-home-watch/`, `questions-to-ask-home-watch-company/` |
| Trust and company (7) | `/about/`, `/reviews/`, `/faq/`, `/contact/`, `/for-realtors/`, `/partners/`, `/join-our-team/` |
| Convert and legal (4) | `/book-a-consult/`, `/get-the-checklist/`, `/privacy/`, `/terms/` |
| Utility | `/pricing/` (redirect), `/thank-you/consult/`, `/thank-you/checklist/`, `/thank-you/partner/`, `/thank-you/application/`, `/styleguide/` |
| Tier 3, data only, NOT published | wimberley, fredericksburg, canyon-lake, buda, kyle, hutto, manor, san-marcos (`src/content/locations/*.mdx`, `published: false`) |

## Gate results (final build, 68 routes)

| Gate | Result |
|---|---|
| Lighthouse mobile | 100 performance / 100 SEO (also 100 accessibility and best practices) on `/`, `/home-watch/`, `/home-watch/pricing/`, `/service-areas/georgetown/`, and two guides. LCP 1.1–1.3 s, CLS 0. Every template sampled in Phases 1 and 2 also scored 100. |
| Internal links | Pass. 69 pages crawled, 62 in the sitemap, 0 broken links, 0 orphans, every page within 3 clicks of home, 0 title or description length warnings. |
| Schema | Pass. 167 JSON-LD blocks valid (LocalBusiness 1, WebSite 1, Service 32, FAQPage 54, BreadcrumbList 61, Article 18). No AggregateRating, Review, telephone or address. |
| Location uniqueness | Pass. 16 published pages, highest pair Austin / Cedar Park: Jaccard 0.186, sequence ratio 0.457 (limit 0.60). With all 24 cities switched on in a scratch copy, highest pair Marble Falls / Wimberley: 0.176 / 0.465. |
| Forms | Pass in test mode. Consult, partner and provider forms posted without JavaScript returned 303 to their thank-you page and logged the payload; the JavaScript path showed the inline success state. |
| Copy lint | Pass. No em dashes, banned words, phone-number patterns or one-word "homewatch". |
| Impeccable | Detector: no findings on `src/`. First-viewport checks pass at 1440 and 390. Finish review: final word "fix", see below. |

These checks were run by scripts in this repo against a local build. Schema was validated structurally by `check:schema`, not through Google's Rich Results Test, and Lighthouse ran locally against the preview server, not against production hosting.

## Impeccable finish review

An independent Impeccable finish reviewer audited the home, pricing, location, guide and booking templates against the direction contract. **Its final word is "fix", not "ship".**

- **First review:** eight material fixes. One correction batch was applied.
- **Verdict on that batch:** six fixes scored resolved (one terracotta action per screen, mobile hero tag no longer clips, tags on off-white now read as tags, the checklist summary rebuilt as a report tally, the audience rail, the pricing table). Two scored partial, plus one regression:
  - Plan-tag buttons and the consult form submit used the short CTA label.
  - Two map labels (Jonestown, Cedar Park) ran together.
  - Prices and counts inside body sentences were set in the headline face while nearby body numerals were not.
- **After the verdict** I fixed those three items directly: full CTA label on plan tags and the consult form, Jonestown's label moved, inline figures returned to the body face. I checked the map and pricing page by screenshot and re-ran every gate, but **these last three fixes have not been re-reviewed**, so the reviewer's standing word remains "fix".
- **Never verified:** the hero tag's resting angle. The capture tool always caught it mid-settle; the mobile clearance was confirmed from source and by a scripted measurement (23px from the right edge), not from a settled screenshot.
- **Reviewer's ceiling notes left open:** the cabinet itself is not drawn (green fields are flat), and the report's photo frames are drawings until real visit photos exist.
- The short "Book a Free Consult" label remains on the sticky header and mobile bar, as PLAN §7.2 specifies.

## Open flags

1. **The site says in plain words that Austin Managed is not insured, bonded or NHWA accredited**, in three places: the FAQ, the NHWA guide, and the "questions to ask" guide. No page claims or implies coverage. PLAN asks the FAQ to answer the insurance question, and the only truthful answer is "no". If you would rather the site stay silent, remove those three passages.
2. **No city page claims a local team.** No partner is signed, so each location page says coverage is confirmed for the address at the consult, before any payment. PLAN §11 item 7 says a city page should only publish once coverage exists; all 16 are built and visible on the preview. Set `published: false` on any city you cannot serve before going public.
3. **Undecided terms are written around, not invented.** Contract length, cancellation, pausing, key handling, alarm response, response times and referral terms all read "set out in writing in the service agreement at the consult". "No long-term contract" and "insured partners" trust slots exist in `src/data/trust.ts` and render nothing.
4. **No photography.** The sample report's photo frames are line drawings labelled "Sample". The About page has no founder photo. The wordmark is typeset; there is no logo.
5. **Some facts were left out rather than guessed:** water and electric utilities for most cities, vacancy figures for every city without a sourced number, drive times, the 2021 freeze figures, thermostat setpoints, probate deadlines.
6. **Partner pages use their own button labels** ("Tell Us About a Listing", "Tell Us About a Client", "Apply to Partner With Us") rather than the consult CTA, because their conversion is the partner form.
7. **Astro is pinned to 7.4.1.** Later 7.4.x patches refuse to run on this machine's Node 22.23.3. `npm audit` lists two advisories fixed in 7.4.5 and 7.4.7; the build agent judged that neither applies to a static build. Upgrade Node and Astro together before production.
8. **"Most popular" on the $250 plan** is your pinned wording, but there are no customers behind it yet.
9. **Legal pages are plain-language drafts.** Privacy and terms describe what the site actually does; both carry a source comment asking for Texas attorney review.
10. **The design direction was not chosen by you.** Impeccable's init interview and direction page were skipped on your no-input instruction, and its direction roll ran without alternatives because telemetry is off on this machine.

## What you still have to do before a public launch

| Item | Why it blocks | Where it plugs in |
|---|---|---|
| Sign partners per city | A city page is a promise of coverage | `published` flag in `src/content/locations/<city>.mdx` |
| Business phone number | Needed for GBP; click-to-call is hidden until set | `BUSINESS_PHONE` |
| Google Business Profile | The local pack is the main channel; yours to create | `docs/ops/gbp-setup-checklist.md`, then `GBP_REVIEW_URL` |
| Insurance decision | Pre-first-client decision under the broker model | If coverage is bought: update the three disclosure passages and flip the slot in `src/data/trust.ts` |
| Contract, cancel, pause, key and alarm terms | Pricing and FAQ currently defer to the consult | Pricing page, FAQ, `src/data/trust.ts` |
| Response-time commitment | Printed on thank-you pages and beside forms once set | `RESPONSE_COMMITMENT` |
| Booking tool | The consult page has an empty embed slot | `PUBLIC_BOOKING_EMBED_URL` |
| Lead webhook (n8n) and checklist email automation | Forms post nowhere real yet; the PDF is delivered by email | `PUBLIC_FORM_WEBHOOK_URL`, set `PUBLIC_FORM_TEST_MODE=false`, attach `lead-magnet/austin-home-watch-checklist.pdf` |
| Turnstile, GA4, Search Console | Spam protection and measurement are off until keys exist | `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_GA4_ID`, `PUBLIC_GSC_VERIFICATION` |
| Contact email | Shown on the contact page only when set | `BUSINESS_EMAIL` |
| Partner and Realtor referral terms | `/for-realtors/` and `/partners/` describe process only | Those two pages |
| Real visit photos, founder photo, logo | Replace the sample drawings and the typeset wordmark | `SampleReport`, `/about/`, `Header` |
| Attorney review | Service agreement, liability limits, site terms | `/terms/`, `/privacy/` |
| Hosting and deploy | Out of scope here by instruction | `npm run build` produces `dist/` |
| Citations, OpenSEO rank tracking, first A/B test | Ops tasks from PLAN §8 and §10 Phase 3 | `docs/ops/citations-checklist.md` |

Guides G9, G10 and G11 are seasonal in the plan (September, October, March). All ten Phase 3 guides are published now with today's date; hold any of them back by setting `published: false` in its frontmatter if you want the two-per-month cadence.

## Running it

```
npm install
npm run build && npm run check:all
node scripts/preview-server.mjs 192.168.10.200 8092   # the LAN preview
```

Git: one commit per phase on `main` (Phase 0, 1, 2, 3, then finish).
