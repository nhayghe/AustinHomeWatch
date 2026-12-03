# Austin Managed Home Watch: austinmanaged.com

Static Astro site. No client framework; every page reads and every form submits with JavaScript off.

- Build rules, voice, design system and the component reference: `docs/CONVENTIONS.md` (read first).
- Page-level spec: `PLAN.md`. Product truth: `PRODUCT.md`.

## Setup

```sh
npm install
cp .env.example .env        # optional; every value may be empty
npm run build               # prebuild writes public/og-default.png, then astro build -> dist/
npm run check:all           # contrast, copy lint, links, schema, location similarity
npm run preview             # zero-dependency server for dist/ on 127.0.0.1:4321
node scripts/preview-server.mjs 0.0.0.0 8092   # any host/port
```

Node 22.12+ (Astro 7.4.1 is pinned because newer 7.4.x releases require Node 22.23.4+; see "Versions").

## Environment variables

All read at build time through `src/config.ts`. Empty means the dependent UI renders nothing.

| Variable | Effect when set | When empty |
|---|---|---|
| `BUSINESS_PHONE` | Click-to-call in header, mobile bar, menu, footer; `telephone` in schema | No phone anywhere |
| `BUSINESS_EMAIL` | Email in footer and form error states; mailto fallback for forms | Not shown |
| `PUBLIC_FORM_WEBHOOK_URL` | Forms post here (n8n) | See fallback below |
| `PUBLIC_FORM_TEST_MODE` | `true`: forms post to `/__test-webhook` on the preview server | Off |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile widget + Cloudflare script on form pages | No widget, no script |
| `PUBLIC_GA4_ID` | gtag.js + events | No analytics script; `track()` no-ops |
| `PUBLIC_GSC_VERIFICATION` | `google-site-verification` meta | Omitted |
| `PUBLIC_CLARITY_ID` | Microsoft Clarity script | Omitted |
| `PUBLIC_BOOKING_EMBED_URL` | For the /book-a-consult/ embed slot (tool undecided) | Omitted |
| `RESPONSE_COMMITMENT` | Printed on thank-you pages and form success states | Nothing printed |
| `GBP_REVIEW_URL` | "Leave a review" link in the reviews empty state | Omitted |
| `BUSINESS_SAME_AS` | Comma-separated https profile URLs (Google Business Profile, Facebook, LinkedIn) published as schema.org `sameAs` on the home page | No `sameAs` |

Form action order: test mode, then webhook, then `mailto:BUSINESS_EMAIL` (text/plain, no JS enhancement), then none (submit disabled with a plain "not connected" note).

## Crawler files and server config

- `/robots.txt` (`src/pages/robots.txt.ts`): everything allowed, AI crawlers named explicitly, sitemap reference.
- `/llms.txt` (`src/pages/llms.txt.ts`): generated from the same data as the pages (plans, checklist, published cities, audiences, guides), so it cannot drift from the site. An unpublished city never appears.
- `/sitemap-index.xml`: published, indexable pages only. `lastmod` is written for Learn guides from `updatedDate` / `publishDate`; bump `updatedDate` when a guide changes materially.
- `public/logo.png` and `public/apple-touch-icon.png` are generated with the OG image by `scripts/build-og.mjs` (prebuild).
- `nginx.conf`: gzip, cache headers, security headers, real 404, a 301 for `/pricing/`, `/index.html` to folder redirects and a `www` to apex redirect. TLS and http to https belong to the Dokploy proxy. For the `www` redirect to fire, `www.austinmanaged.com` must also be routed to the container.

## Forms and webhook payloads

Four forms (`src/components/forms/`), all `method="post"`. Every payload carries:

| Field | Value |
|---|---|
| `form_type` | `consult` \| `checklist` \| `partner` \| `provider` |
| `page` | Path the form was on, e.g. `/service-areas/lakeway/` |
| `redirect` | Absolute thank-you URL, e.g. `https://austinmanaged.com/thank-you/consult/` |
| `website` | Honeypot. Drop the submission if it is not empty |
| `cf-turnstile-response` | Only when Turnstile is on. Verify server-side |
| `submitted_at`, `page_url` | Added by the JS path only |

Per form:

- **consult**: `name`*, `phone`*, `email`, `city`* (published city name or `Other`; free text while no city is published), `home_status`* (`second-home` \| `vacant-for-sale` \| `estate` \| `traveling` \| `relocating`), `preferred_contact` (`call` \| `text` \| `email`), `message`, `plan` (hidden, from `?plan=monthly|twice-monthly|weekly`). The compact variant omits `preferred_contact` and `message`. No address is asked.
- **checklist**: `email`*, `city`.
- **partner**: `name`*, `company`, `partner_type` (`realtor` \| `attorney` \| `insurance` \| `other`), `phone`*, `email`*, `message`.
- **provider**: `name`*, `areas`*, `experience`, `insured` (`yes` \| `no`), `background_check_consent` (`yes` when ticked), `phone`*, `email`*, `message`.

Transport:

- **JS off**: `application/x-www-form-urlencoded`. The webhook must respond `303` with `Location: <redirect>`.
- **JS on**: `application/json` via `fetch`, `Accept: application/json`. Respond `2xx` (body ignored). The webhook must allow CORS from the site origin (including the `OPTIONS` preflight). If the request cannot reach the endpoint at all, the script falls back to a native post.

### Test mode

```sh
PUBLIC_FORM_TEST_MODE=true npm run build
node scripts/preview-server.mjs 127.0.0.1 4321
```

`POST /__test-webhook` appends each payload as one JSON line to `.preview/webhook.log`, then 303-redirects form posts to the `redirect` path (same origin) or returns `{"ok":true}` for JSON.

### Analytics events (GA4)

Fired through `src/scripts/track.ts` (no-ops without GA4): `consult_form_start`, `consult_form_submit`, `checklist_submit`, `partner_form_submit`, `provider_form_submit`, `call_click` (any `tel:` link; params `city`, `placement`), `pricing_plan_click` (any `[data-plan]`; param `plan`), `report_sample_view` (first `[data-report-sample]` 20% visible). Mark the thank-you page views or the submit events as conversions in GA4.

## Lead magnet PDF

`npm run build:pdf` writes `lead-magnet/austin-home-watch-checklist.pdf`: "The Austin Home Watch Checklist" plus the one-page "Leaving Your Texas Home Empty: 14-Day Countdown" insert.

- Content comes from `src/data/checklist.ts` (the same source as `/home-watch/whats-included/`, so they never drift) and `src/data/countdown.ts` (also the source for guide G4). Prices, CTA and domain come from `src/data/plans.ts` and `src/data/site.ts`; colors from the tokens in `src/styles/global.css`. Never edit the PDF by hand: change the data and rerun.
- Fonts: Besley and Atkinson Hyperlegible Next, instanced from the fontsource variable WOFF2 files and embedded as subsets. If that ever fails, the script falls back to standard PDF fonts and prints a warning.
- The file is deliberately **not** in `public/` and is never linked. It is delivered by email: when a `checklist` form submission reaches the webhook, the automation (n8n) emails this PDF to the submitted address. Upload or attach the current file in that automation after every rebuild.
- Rerun it whenever the checklist or countdown data changes. The script fails if the countdown no longer fits on one page.

## Content

Collections live in `src/content/{locations,audiences,guides}/`, one `.mdx` file per entry (plain `.md` fails the build on purpose: MDX links go through the link helper). Schemas: `src/content.config.ts`. Complete frontmatter examples: `docs/CONVENTIONS.md` section 5.

### Add a city

1. Create `src/content/locations/<slug>.mdx` with every field (copy the example in CONVENTIONS 5). Use only facts from `research/MARKET-RESEARCH.md` or certain public geography.
2. Set `published: false` until a partner covers the city.
3. `npm run build && npm run check:all`. The similarity check must stay under 0.60 against every other city.

### Flip a Tier 3 city live

1. Confirm provider coverage for the city in writing (PLAN 11 item 7).
2. In its data file set `published: true`.
3. Rebuild. The city now gets its route, sitemap entry, footer link, map marker, form option, `CityTags` tag and `areaServed` schema entry. No code change. The service-area map keeps its scale: a city south or north of the `MAP_BOUNDS` frame in `src/data/geo.ts` (Wimberley, Kyle, San Marcos, Canyon Lake) makes the map taller, and a city west of it (Fredericksburg) is pinned to the west edge with its label reading "(farther west)". Check the map on `/service-areas/` after flipping; set `mapLabel` in the city's data file if a label lands badly.
4. Each Tier 3 file lists its two geographically nearest cities in `nearby`, and some of those are other Tier 3 towns. Unpublished neighbors are dropped, so Kyle and San Marcos show no "Near" block until a neighbor of theirs is also live.
5. Run `npm run check:all` and fix any similarity or link failure before deploying.

## Checks

| Script | Fails on |
|---|---|
| `check:contrast` | Any palette text pair under WCAG AA (pairs listed in `scripts/check-contrast.mjs` and `src/styles/global.css`) |
| `check:copy` | Em dash, "homewatch", banned words, `!` in paragraphs, repeated "peace of mind", phone patterns, review/rating schema. Writes `.reports/claims-review.txt` (read it by hand) |
| `check:links` | Broken links or anchors, orphans, depth > 3 from home, H1 count, missing/duplicate title, description, canonical. Writes `.reports/meta-lengths.txt` |
| `check:schema` | Invalid JSON-LD, missing required properties, FAQ schema text not on the page |
| `check:similarity` | Any two location pages above 0.60 (5-word shingle Jaccard or sequence ratio). Writes `.reports/location-similarity.txt` |
| `check:lighthouse -- /path/ ...` | Mobile performance < 90 or SEO < 100. Uses Playwright's Chromium (`~/.cache/ms-playwright/chromium-*`) or `CHROME_PATH`. Writes `.reports/lighthouse.txt` |

`.reports/` is committed so results are reviewable.

## Versions

Astro 7.4.1 (pinned: 7.4.2+ refuses Node < 22.23.4 and this machine runs 22.23.3), @astrojs/mdx 8.1.6, @astrojs/sitemap 3.7.7, Tailwind CSS 4.3.5 via @tailwindcss/vite, fontsource variable Besley and Atkinson Hyperlegible Next 5.3.0 (served through Astro's font API with metric-matched fallbacks), sharp 0.35.6, lighthouse 13.7.0. `npm audit` reports two Astro advisories fixed in 7.4.5/7.4.7 (dynamic tag-name attribute injection; @astrojs/node image endpoint). Neither applies to this static build with no user-controlled tag names, but upgrade Node and Astro together when convenient.
