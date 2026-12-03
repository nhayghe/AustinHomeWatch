# SEO Audit Report: Austin Managed Home Watch (austinmanaged.com)

Date: 2026-12-03. Scope: onsite technical SEO per `SEO-AUDIT-BRIEF.md`, then the
owner's follow-up instruction to check and publish the eight Tier 3 city pages.

**Result: 14 checklist items fixed, 6 passed as found, 5 items remain open
(all server-level or owner decisions, listed in section 6).**

Final build: `npm run build` succeeds. 76 HTML pages, 70 URLs in the sitemap.
`npm run check:all` passes (contrast, copy lint, links, schema, similarity).
Lighthouse mobile is 100 / 100 / 100 / 100 on all eight pages tested.

## 1. Checklist results

| # | Item | Result | Notes |
|---|---|---|---|
| 1 | robots.txt | **FIXED** | Was a bare `User-agent: *`. Now names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Applebot-Extended and CCBot with an explicit `Allow: /`. Sitemap reference is correct. |
| 2 | Sitemap | **FIXED** | Valid XML, 70 URLs, each once, all built, no noindex or redirect URLs. Added `lastmod` on the 18 Learn guides from their frontmatter dates. Other pages carry no `lastmod` on purpose (open item R4). |
| 3 | Canonicals | PASS | Every page has a self-referencing absolute canonical on `https://austinmanaged.com` with a trailing slash. The `/pricing/` stub points at `/home-watch/pricing/`. |
| 4 | Meta robots | PASS | `noindex, follow` only on 404, styleguide, the four thank-you pages and the `/pricing/` stub. None of them are in the sitemap. |
| 5 | Titles | PASS | All 76 pages unique, 50 to 60 characters, keyword and location first. No changes made. |
| 6 | Meta descriptions | PASS | All unique, 144 to 160 characters, benefit plus a soft CTA. No changes made. |
| 7 | Headings | **FIXED** | One H1 on every page, no skipped levels. Fixed a broken generated H2 on four audience pages ("Where relocating away use home watch" is now "Where owners like you use home watch"). Seven H2s converted to question form where the section answers a searched question. |
| 8 | Open Graph and Twitter | **FIXED** | Was already complete with a branded 1200x630 image (`og-default.png`, 77 KB, built from the site fonts). Added `og:image:type`, `twitter:image:alt`, `article:published_time`, `article:modified_time` and `article:author` on guides, and an `apple-touch-icon`. |
| 9 | Structured data | **FIXED** | 195 JSON-LD blocks, all valid. Added `logo` to LocalBusiness, `sameAs` support from config, publisher logo and `mainEntityOfPage` on Article, author URL, and AboutPage, ContactPage and CollectionPage nodes. See section 3. |
| 10 | Internal linking | **FIXED** | No orphans, max depth within the checker's limit, no "click here" style anchors. All three hubs link to every cluster page and back. Added contextual links to the three weakest guides. |
| 11 | Images and media | PASS | The site has no raster content images. All artwork is inline SVG marked decorative or labelled. The content schema already refuses an image without alt text. |
| 12 | Performance | **FIXED** | Lighthouse 100s before and after (section 4). Fonts are self-hosted with `font-display: swap` and preloaded. nginx gzip was limited to five types and had no `Vary`; now covers text, XML, JSON, JSON-LD and SVG. Cache headers added for every file class. |
| 13 | URL hygiene | **FIXED** | URLs are lowercase and hyphenated with no parameters. nginx now returns a real 404 with the branded page, a real 301 for `/pricing/`, redirects `/index.html` forms to the folder URL, and keeps slash redirects relative so they do not leak `http://` behind the proxy. `www` to apex is configured but depends on the proxy (R1). |
| 14 | Security headers | **FIXED** | Added `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Content-Security-Policy: frame-ancestors 'self'` and `Permissions-Policy`. These stop other sites framing this one. They do not restrict the booking, Turnstile or analytics embeds on our own pages. |
| 15 | llms.txt | **FIXED** | New `/llms.txt`, generated from the same data as the pages. See the note under "Deviation" below. |
| 16 | Answer-first formatting | **FIXED** | 18 sections now open with a direct answer of roughly 25 to 65 words (home, pillar, pricing, checklist, how it works, reports, FAQ, and seven guides). |
| 17 | Definition | **FIXED** | One wording everywhere: "Home watch is a scheduled visual inspection of an (or your) unoccupied home". Five variants corrected, including one CTA that defined the company instead of the service. |
| 18 | Lists and tables | **FIXED** | All enumerations use real `ul`, `ol`, `dl` or `table` markup. One bug fixed: Spicewood's numbered risk list rendered as a single paragraph because the frontmatter renderer had no numbered-list support. Content fixed and the renderer now supports `1.` lists. |
| 19 | FAQ coverage | **FIXED** | Eight questions rephrased to search phrasing. FAQPage schema is generated from the same items as the visible text, and `check:schema` confirms every question and answer appears on the page. |
| 20 | Entity consistency | PASS | "Austin Managed Home Watch" everywhere, "Austin Managed" as the short form, domain consistent, all 24 city names spelled one way across pages, schema, sitemap and llms.txt. |

**Deviation from the brief.** The brief asked for `public/llms.txt`. It is
generated by `src/pages/llms.txt.ts` instead and served at the same URL. A
static file would have gone stale the moment a city was published. The Tier 3
publish below proved the point: all eight cities appeared in it with no edit.

## 2. What changed

Infrastructure and templates:

- `src/pages/robots.txt.ts`: AI crawler rules.
- `src/pages/llms.txt.ts`: new.
- `astro.config.mjs`: sitemap `lastmod` for guides.
- `nginx.conf`: rewritten (compression, caching, security headers, 404, redirects, `www` server block).
- `src/lib/schema.ts`: logo, `sameAs`, publisher, founder URL, `webPage()` builder.
- `src/config.ts`, `.env.example`: new `BUSINESS_SAME_AS` setting.
- `src/data/site.ts`: logo path.
- `scripts/build-og.mjs`: also writes `public/logo.png` (512px) and `public/apple-touch-icon.png`.
- `scripts/check-schema.mjs`: stricter Article checks, new page types.
- `src/lib/markdown.ts`: numbered-list support, plain-text output kept in step with it.
- `src/components/BaseLayout.astro`, `ArticleLayout.astro`, `AudienceLayout.astro`, `InlineCta.astro`.
- `README.md`: crawler files, server config and the new setting documented.

Copy and structure (no new claims, no em dashes, no title or description changes):

- `src/pages/index.astro`, `faq.astro`, `for-realtors.astro`, `about.astro`, `contact.astro`
- `src/pages/home-watch/`: `index`, `pricing`, `whats-included`, `how-it-works`, `reports`
- `src/pages/learn/index.astro`, `src/pages/who-we-serve/index.astro` (schema only)
- Guides: `what-is-home-watch`, `home-watch-cost`, `home-watch-report-whats-inside`, `home-watch-vs-property-management`, `how-often-should-a-vacant-home-be-checked`, `texas-freeze-vacant-home`, `vacant-home-insurance-texas`, `executor-guide-vacant-estate-home-texas`
- Audiences: `relocating-away`, `second-home-owners`
- Locations: `bee-cave`, `dripping-springs`, `georgetown`, `jonestown`, `leander`, `marble-falls`, `spicewood`, `west-lake-hills`
- Tier 3 locations: `published: true` on eight files (section 5)

Heading and FAQ changes, before to after:

| Page | Before | After |
|---|---|---|
| Pricing H2 | Pick how often someone walks the house | How much does each home watch plan cost? |
| Pricing H2 | Add-on services | What do add-on services cost? |
| What's included H2 | The full home watch checklist | What is on the home watch checklist? |
| How it works H2 | The four steps | How does home watch work, step by step? |
| Reports H2 | A full sample report, annotated | What is in a home watch report? |
| What is home watch (guide) H2 | What home watch is not | How is home watch different from house sitting or property management? |
| Audience pages H2 | Where {audience name} use home watch | Where owners like you use home watch |
| FAQ | What do you check on a visit? | What does a home watch visit include? |
| FAQ | Can you take care of pets or water plants? | Is home watch the same as house sitting? |
| FAQ | How do the visit reports work? | What is in a home watch report? |
| FAQ | How much does home watch cost? | How much does home watch cost in Austin? |
| Dripping Springs FAQ | Can I see what home watch costs before I book a consult? | How much does home watch cost in Dripping Springs? |
| Bee Cave FAQ | Is a large house priced differently? | Does home watch cost more for a large Bee Cave home? |
| Marble Falls FAQ | Is Marble Falls inside your service area? ... | Do you offer home watch in Marble Falls? ... |
| Jonestown FAQ | Our Jonestown place is a small cabin. Is home watch worth it for a house that size? | Is home watch worth it for a small Jonestown cabin? |

Every figure in the new answer-first sentences was already on the same page or
comes from `src/data/plans.ts` and `src/data/checklist.ts`. I read each copy
edit against the original text before accepting it.

## 3. Schema validation

Method: `scripts/check-schema.mjs` parses every JSON-LD block in `dist/` and
checks required fields per type, absolute URLs, breadcrumb positions, that no
business node carries `address`, `aggregateRating`, `review`, `award`,
`hasCredential` or `memberOf`, and that every FAQ question and answer and every
Article headline appears in the page's visible text. I extended it in this
audit to require `dateModified`, `image`, `publisher.logo` and
`mainEntityOfPage` on Article and to validate the new page types.

Result: **195 blocks, 0 failures.** LocalBusiness 1, WebSite 1, Service 40,
FAQPage 62, BreadcrumbList 69, Article 18, AboutPage 1, ContactPage 1,
CollectionPage 2.

The business type stays `LocalBusiness`. `HomeAndConstructionBusiness` was an
option in the brief, but home watch is not construction and the narrower type
would misdescribe it. No rating, review, licence, insurance or accreditation
fields exist anywhere.

**Not verified:** Google's Rich Results Test and the Schema.org validator were
not run, because they need the live URL. Run them after deploy (section 7).

## 4. Lighthouse (mobile)

| Page | Before | After | LCP | CLS |
|---|---|---|---|---|
| `/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.3 s | 0 |
| `/home-watch/pricing/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/service-areas/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.0 s | 0 |
| `/service-areas/lakeway/` | not measured | 100 / 100 / 100 / 100 | 1.3 s | 0 |
| `/service-areas/wimberley/` (Tier 3) | not built | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/service-areas/kyle/` (Tier 3) | not built | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/learn/what-is-home-watch/` | not measured | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/book-a-consult/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.1 s | 0 |

Scores are performance / accessibility / best practices / SEO. "Before" is the
project's last recorded run in `.reports/lighthouse.txt`. Measured against the
local preview server, not production. Page weight is 89 to 98 KiB.

nginx was tested by running the new config in a local `nginx:alpine` container
against the build: `nginx -t` passes, pages return 200 with gzip and all
headers, unknown and mixed-case URLs return 404 with the branded page,
`/pricing/` and `/index.html` return 301, and a request with
`Host: www.austinmanaged.com` returns 301 to the apex.

## 5. Tier 3 city pages

All eight were checked, then published by setting `published: true`. No content
edits were needed.

Page count grew from 68 to 76. Sitemap grew from 62 to 70 URLs.

| City | Highest similarity to another city (limit 0.60) | Schema | Links | Claims review | In sitemap, hub, llms.txt, `areaServed` |
|---|---|---|---|---|---|
| Wimberley | 0.469 with Marble Falls | Service, BreadcrumbList, FAQPage (5) valid | pass | pass | yes |
| Fredericksburg | 0.430 with Marble Falls | Service, BreadcrumbList, FAQPage (5) valid | pass | pass | yes |
| Canyon Lake | 0.465 with Wimberley | Service, BreadcrumbList, FAQPage (5) valid | pass | pass | yes |
| Buda | 0.444 with Canyon Lake | Service, BreadcrumbList, FAQPage (4) valid | pass | pass | yes |
| Kyle | 0.434 with Wimberley | Service, BreadcrumbList, FAQPage (4) valid | pass | pass | yes |
| Hutto | 0.459 with Manor | Service, BreadcrumbList, FAQPage (4) valid | pass | pass | yes |
| Manor | 0.459 with Hutto | Service, BreadcrumbList, FAQPage (4) valid | pass | pass | yes |
| San Marcos | 0.437 with Wimberley | Service, BreadcrumbList, FAQPage (4) valid | pass | pass | yes |

What each column means:

- **Similarity:** `check:similarity` across all 24 city pages. The highest pair
  sitewide is Marble Falls and Wimberley at 0.469, well under the 0.60 limit.
  Each Tier 3 page is 1,430 to 1,510 words of body text.
- **Schema and links:** `check:schema` and `check:links` on the rebuilt site.
  Each page has one H1, a unique 57 to 60 character title, a unique 153 to 160
  character description, a self canonical, and its "Near" block resolves. Kyle
  and San Marcos now show neighbours because those neighbours are live too.
- **Claims review:** I read all eight pages. None claims insurance, bonding,
  licensing, accreditation, guarantees, ratings or years in business. The
  statistics (Kyle and Hutto growth, Williamson County population, Travis
  County migration, the 2010 end of the state builder warranty) match
  `research/MARKET-RESEARCH.md`. Five pages say plainly that no reliable
  vacancy figure exists rather than quoting one. Fredericksburg and Canyon
  Lake state the distance caveat and that coverage is confirmed per address.

The service-areas map was checked by screenshot after publishing. All 24 labels
are readable, and Fredericksburg is pinned to the west edge with its "(farther
west)" label as designed.

Two things for the owner to know:

- `README.md` lists "confirm provider coverage for the city in writing" as the
  first step before flipping a Tier 3 city. I published on the owner's
  instruction and did not verify that coverage exists. Each page does say
  coverage is confirmed per address at the consult.
- Region grouping is approximate for four of these cities. Hutto and Manor sit
  under "North of Austin" (both are east or northeast), and Buda, Kyle and San
  Marcos sit under "Hill Country and southwest" (they are on I-35, south). This
  affects the footer and hub grouping labels only. A fifth region, such as
  "South and east of Austin", would fix it and needs a short intro written for
  the hub.

## 6. Open items

| # | Item | Why it is open |
|---|---|---|
| R1 | `www` to apex and `http` to `https` | TLS and scheme redirects belong to the Dokploy proxy, so they cannot be verified from the repo. The nginx `www` redirect only fires if `www.austinmanaged.com` is also routed to the container. |
| R2 | Brotli | The stock `nginx:alpine` image has no Brotli module. gzip is on. Enable compression at the proxy or CDN if Brotli is wanted. |
| R3 | `sameAs`, phone and email in schema | The schema supports all three but the settings are empty, so none is published. Nothing was invented. |
| R4 | `lastmod` on non-guide pages | Only guides have a real date. A build timestamp on every URL would be inaccurate, and search engines discount sitemaps that do that. |
| R5 | Tier 3 coverage and region labels | See the two notes at the end of section 5. |

## 7. Owner actions

Google Search Console:

1. Add a Domain property for `austinmanaged.com` and verify by DNS. Or use a URL-prefix property and set `PUBLIC_GSC_VERIFICATION` to the HTML-tag token, then redeploy.
2. Submit `https://austinmanaged.com/sitemap-index.xml` under Sitemaps.
3. Use URL Inspection to request indexing for the home page, `/home-watch/`, `/home-watch/pricing/`, `/service-areas/` and `/learn/what-is-home-watch/`.
4. After a few days, check Pages for anything "Excluded" that should not be. The thank-you pages, the styleguide and `/pricing/` are expected there.
5. Run the Rich Results Test on the home page, the pricing page, one city page and one guide.
6. Submit the same sitemap in Bing Webmaster Tools. Bing's index feeds several AI assistants.

Server (Dokploy):

1. Add `www.austinmanaged.com` as a second domain on the app so the redirect can fire, and confirm the proxy forces HTTPS.
2. After deploy, confirm with `curl -sI`: `http://austinmanaged.com/` and `https://www.austinmanaged.com/` both return 301 to `https://austinmanaged.com/`, a made-up URL returns 404, and `/robots.txt`, `/llms.txt` and `/sitemap-index.xml` return 200.
3. Set the production environment variables: `BUSINESS_PHONE`, `BUSINESS_EMAIL`, `PUBLIC_FORM_WEBHOOK_URL` and `PUBLIC_GA4_ID`. The local `.env` has form test mode on, which must not be set in production.

Google Business Profile:

1. Create the profile as a service-area business with no street address shown, using the name "Austin Managed Home Watch" exactly.
2. Add the service areas using the same city names as the site.
3. Once the profile is live, put its URL (and any Facebook or LinkedIn page) in `BUSINESS_SAME_AS` and redeploy, so the schema links the entities.
4. Do not add review or rating markup when reviews arrive. Google does not allow self-serving review markup for a local business.

Ongoing:

- When a guide changes materially, set `updatedDate` in its frontmatter. That updates the visible date, the Article schema and the sitemap `lastmod` together.
