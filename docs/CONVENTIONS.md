# Build conventions (binding for every contributor and subagent)

Read this whole file before writing anything. `PLAN.md` is the page-level spec (keywords, sections, word counts, schema). `BRIEF.md` overrides the plan where they differ. `PRODUCT.md` is product truth. This file is how we build.

## 1. Decided facts. Never contradict, never embellish

- Business: Austin Managed Home Watch, austinmanaged.com. Broker model: vetted local partners perform visits; Austin Managed owns the brand, billing, checklist, report format and client relationship. Founder: Nick Hayghe, Austin-based, tech/MSP background.
- Plans: **$150/mo** (1 visit a month), **$250/mo** (2 visits a month, "Most popular"), **$350/mo** (weekly visits). Add-ons **"from $95"**. No other prices, discounts, fees, guarantees or trials exist. Use `src/data/plans.ts`, never retype prices.
- A visit: a scheduled visual inspection of an unoccupied home against the published checklist, interior and exterior, followed by a timestamped, GPS-verified photo report to the owner's phone and email.
- NOT: property management, house sitting, pet sitting, security or alarm response, cleaning, landscaping, or licensed trade work (repairs are referred to licensed vendors and coordinated).
- **Austin Managed is NOT insured, NOT bonded, NOT NHWA accredited.** No copy, schema, badge, icon, alt text, or trust slot may claim or imply otherwise ("fully covered", "protected", "certified", "licensed" as a trust claim, shield or badge icons next to our name are all out). The only places these words may appear: (a) the FAQ answer and guide passages that state our status plainly and truthfully, (b) text about the homeowner's own insurance policy, (c) text about what to ask any provider, (d) the provider application field. If you are unsure, leave it out.
- No phone number. `BUSINESS_PHONE` is empty; never print a number, never write "call us" as the only path.
- No reviews, testimonials, star ratings, client counts, visit counts, years in business, "trusted by", or awards. None, anywhere, including schema.
- **Undecided by the owner. Do not assert any of these:** contract length, cancel-anytime, pause policy, key-handling specifics, who answers alarm calls, a response-time number, a booking tool, referral fees or partner payment terms, turnaround time for reports beyond "after every visit". When a page spec asks for one of these, write that terms are confirmed in writing at the consult before service starts, or omit the block. Never substitute a softer invented claim.
- Coverage: no partner is signed in any city yet. Location pages must not say a named team or partner already works in that city. Use the shared coverage note: we confirm coverage for the specific address at the consult, before any payment.
- Facts and numbers: only from `PLAN.md` and `research/MARKET-RESEARCH.md`, or uncontroversial public geography (real neighborhood names, lakes, highways, school districts, utilities you are certain of). No invented statistics. If a number is not in the research, do not use a number. The checklist item count comes from `src/data/checklist.ts` at build time; never hardcode it.
- Legal and insurance topics are informational: "many policies", "ask your agent", "ask your attorney". No legal promises.

## 2. Voice

"The competent neighbor who does this for a living." Calm, plain, specific, Texas plainspoken. Second person. Proof first: every claim followed by its mechanism. Reassuring, never alarmist; no urgency tactics. About 8th grade reading level. Paragraphs of 1 to 3 sentences. H2s phrased as the questions owners ask where natural.

Hard copy rules (the lint script fails the build on these):
- **No em dashes (—) anywhere** in customer-facing copy, titles, meta, alt text, or schema. Use commas, periods, colons, or "to". En dashes only inside numeric ranges ($150–$350, 7–14 days).
- Banned words: synergy, leverage, solutions, ecosystem, premier, bespoke, passionate, seamless, world-class, hassle-free, "luxury" (except when quoting the search term on the pricing or pillar page). "Peace of mind" at most once per page. No exclamation points in body copy.
- Always "home watch" (two words, lowercase in running text). Never "homewatch". Explain it on first use on every page: "a scheduled visual inspection of your unoccupied home" or a close variant.
- CTA labels are fixed: primary **"Book a Free Home Watch Consult"** (short form in tight UI: "Book a Free Consult"), secondary **"See Plans and Pricing"**. Never "Get a quote", never "Contact us" as a primary CTA.
- Do not lead with per-visit math. Sell what the subscription adds: the standard photo and GPS report after every visit, one checklist, vendor coordination, one bill.

## 3. Design system: the key cabinet

The world is the key handover. You hand over a key, you get back proof. See `.impeccable/surfaces/src-pages-index-astro.md` for the direction contract, and read `/home/nick/.claude/skills/impeccable/reference/craft-floor.md` before any UI work. The Impeccable detector hook runs after each Edit/Write on UI files; fix what it flags before moving on.

- **Color** (committed strategy: green owns whole regions, it is not an accent). Tokens live in `src/styles/global.css`: `cabinet` greens (deep enamel green fields: hero, CTA bands, footer), `stock` off-whites (tag paper, reading ground), `ink` (green-tinted near-black text), `clay` (terracotta, reserved for the one live thing in view: the primary button, the current visit marker, the "Most popular" flag), `brass` (eyelets and hook rails, decorative only). Never use gray text on green: tint from the field. No gradients as decoration, no glass, no glow.
- **Type**: Besley (Clarendon-lineage serif) for headings and tag lettering; Atkinson Hyperlegible Next for body and UI; tabular numerals for times, prices, counts. Self-hosted via fontsource. Body 18px minimum on mobile, measure 65 to 75ch. No uppercase tracked eyebrows.
- **The tag** is the component language: an off-white label with clipped top corners and a punched eyelet, hanging from a hairline hook rail. Plans are tags, cities are tags, audiences are tags, the sample visit is a tag. Flat, never photoreal. Tags on a rail vary in content and size where the content differs; do not make every section a row of identical tags.
- **Motion**: things hang and settle. Tags swing a few degrees on hover and focus; the hero tag settles once on load. Nothing fades up on scroll. All motion off under `prefers-reduced-motion`.
- **Banned patterns**: a small label or kicker above a heading; rows of same-size icon + heading + text cards as page structure; nested cards; one-sided accent borders on boxes; hard offset shadows; gradient text; emoji or unicode glyphs as icons; decorative section numbers (numbers are fine on real sequences such as the how-it-works steps); stock-photo placeholders; modals and popups.
- **Imagery**: there is no photography. Do not add stock photos, placeholder images, or AI-style illustrations. Visuals are the authored components: the sample report, the checklist, tags, the service-area map. Any image that does ship needs alt text (schema-enforced).
- **Accessibility**: WCAG 2.1 AA, visible focus rings, 44px minimum tap targets, semantic landmarks, one H1 per page.

## 4. Architecture

- Astro, static output, `trailingSlash: 'always'`, `site: https://austinmanaged.com`. Tailwind CSS. No client framework. Pages must read and forms must submit with JavaScript off.
- Config from env in `src/config.ts` (see `.env.example`): `BUSINESS_PHONE`, `BUSINESS_EMAIL`, `PUBLIC_FORM_WEBHOOK_URL`, `PUBLIC_FORM_TEST_MODE`, `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_GA4_ID`, `PUBLIC_GSC_VERIFICATION`, `PUBLIC_CLARITY_ID`, `PUBLIC_BOOKING_EMBED_URL`, `RESPONSE_COMMITMENT`, `GBP_REVIEW_URL`. Every one may be empty, and the UI that depends on it then renders nothing.
- Collections: `locations`, `audiences`, `guides` in `src/content/`, schemas in `src/content.config.ts`. A new city is a data file, never a code change. `published: false` keeps a location out of routes, sitemap, grids and links.
- Internal links go through the helpers in `src/lib/links.ts`, which drop targets that do not exist yet, so a page may list related slugs that arrive in a later phase.
- Every page uses `BaseLayout` with a unique `title` (50 to 60 chars) and `description` (140 to 160 chars, contains a CTA verb), breadcrumbs below home, and the JSON-LD its template calls for via `src/lib/schema.ts`. Never hand-write JSON-LD in a page.
- Commercial pages carry: hero CTA, a mid-page CTA band after the proof section, a closing CTA band. Guides carry one inline CTA in the first third and one end CTA.

## 5. Component and helper reference

Use these; do not fork them. If a shared component is missing something, add a prop in a backward-compatible way and note it in your report. Every component file starts with a doc comment that repeats its props; `/styleguide/` renders all of them. Imports below are relative to `src/pages/` (adjust `../` depth).

### 5.1 Rules that apply to every component

- **Links**: never write an internal `href` by hand. Use `href()` / `links()` from `src/lib/links.ts`, a component that does, or a markdown link in MDX (routed through `SafeLink`). A link to a page that does not exist yet is dropped (or rendered as plain text), never shipped broken. Routes: `ROUTES` and `route.location/audience/guide(slug)` in `src/data/site.ts`.
- **Grounds**: every region declares its ground with a tone class (`tone-stock`, `tone-paper`, `tone-stock-deep`, `tone-green`, `tone-deep`) or via `Section tone=`. Components read the semantic variables (`--fg`, `--muted`, `--fine`, `--rule`, `--rule-strong`, `--link`, `--accent`, `--focus`, `--rail`, `--cord`, `--tag-shadow`), so they work on green and stock without props. Never set gray text on green.
- **Clay** is the one live thing in view: `.btn-primary`, the "Most popular" flag, the current map marker, flagged report items. Do not use clay for decoration or headings.
- **Facts** come from `src/data/*` (prices, checklist, CTA labels, NAP, the not-list, the coverage note). Never retype a price, a CTA label or the checklist count.
- **One H1 per page**: `Hero` (or the layouts) renders it. Section headings are H2.
- **Section ids** used by layouts (`#faq`, `#pricing`, `#how`, `#checklist`, `#consult`, `#report`, `#neighborhoods`) are anchors other pages may link to.

### 5.2 Tokens and utilities (`src/styles/global.css`)

- Colors (Tailwind utilities exist for each, e.g. `bg-cabinet-800`, `text-ink-600`): `cabinet-950/900/800/700/600/500/300/200/100/50`, `stock-50/100/200/300/400`, `ink-900/700/600/500/400`, `clay-700/600/500/300/100`, `brass-600/400/300`. The default Tailwind palette is removed. Verified pairs are listed at the top of `global.css`; `npm run check:contrast` enforces them.
- Type sizes (Tailwind `text-*`): `fine` 14px, `meta` 16px, `body` 18 to 19px, `lead`, `h4`, `h3`, `h2`, `h1`, `display` (max 6rem). Fonts: `font-display` (Besley), `font-sans` (Atkinson Hyperlegible Next).
- Utilities: `wrap` (78rem + side padding), `wrap-narrow` (52rem), `measure` (68ch), `section-y`, `section-y-tight`, `lead`, `muted`, `fine`, `display`, `tnum` (tabular numerals for numbers in body copy), `fig` (Besley tabular lining figures: prices, times, tallies and tag lettering), `visually-hidden`, `stack`.
- Buttons: `.btn` + `.btn-primary` (clay, one per view) or `.btn-secondary` (outline in `--fg`); size `.btn-lg`; `.btn-block`. Quiet link with arrow: `<a class="link-arrow">Label <Icon name="arrow-right" /></a>`.
- Tag lettering inside a `Tag`: `.tag-title` (Besley), `.tag-meta` (fine, muted). Both are block-level.
- Motion: `--ease-out-expo`, `--ease-out-quart`. The only authored motion is the tag swing/settle; nothing fades up on scroll. Everything respects `prefers-reduced-motion`.

### 5.3 Layout and page chrome

| Component | Props | Example |
|---|---|---|
| `BaseLayout` | `title`* (50 to 60 chars), `description`* (140 to 160, CTA verb), `canonical?`, `ogImage?`, `ogType?: 'website'\|'article'`, `noindex?`, `reducedNav?` (header without nav, compact footer, no mobile bar: /book-a-consult/), `breadcrumbs?: {label, href?}[]` (below Home, last = current page; also emits BreadcrumbList), `breadcrumbTone?: 'green'\|'stock'` (match the first section), `jsonLd?: object[]` (from `src/lib/schema.ts`), `city?` (analytics). Slots: default, `head`, `breadcrumbs`. | `<BaseLayout title="Home Watch Pricing in Austin, TX \| Austin Managed" description="..." breadcrumbs={[{ label: 'Home Watch', href: ROUTES.pillar }, { label: 'Pricing' }]} jsonLd={[service({ name: 'Home watch plans', description, path: ROUTES.pricing, offers: true })]}>` |
| `Header`, `Footer`, `MobileActionBar`, `Breadcrumbs` | Rendered by BaseLayout. Do not place in pages. Nav comes from `src/data/nav.ts`. | |
| `Hero` | `title`* (the H1), `lede?`, `primaryHref?` (default book), `primaryLabel?`, `secondaryHref?: string\|null` (default pricing; `null` hides), `secondaryLabel?`, `trust?` (default true). Slots: default (under lede), `aside` (a hanging tag). Green field. | `<Hero title="Home Watch Pricing" lede="..."><Tag slot="aside" hang settle size="lg">...</Tag></Hero>` |
| `Section` | `tone?: 'stock'\|'paper'\|'stock-deep'\|'green'\|'deep'`, `width?: 'wide'\|'narrow'`, `space?: 'normal'\|'tight'\|'none'`, `heading?` (renders the H2), `intro?`, `id?` (default: slug of heading), `rail?` (brass hairline on top), `class?` | `<Section tone="paper" heading="What does a visit check?"><ChecklistSummary /></Section>` |
| `Prose` | `as?`, `class?`. 68ch reading typography for MDX, legal, long copy. | `<Prose><Content /></Prose>` |
| `LegalShell` | `title`*, `description`*, `heading`*, `updated?: Date`. Slot = legal text. Used by /privacy/ and /terms/. | `<LegalShell heading="Privacy" title="..." description="..." updated={new Date('2026-12-10')}>...</LegalShell>` |
| `ThankYou` | `title`, `description`, `heading`, `lede`, `steps?: string[]`, `links?: {href,label}[]`. noindex. | see `src/pages/thank-you/*.astro` |

Do not alternate green and stock mechanically; let content decide. Commercial pages: hero CTA, `CtaBand variant="mid"` right after the proof section, `CtaBand variant="closing"` last. Guides: one `InlineCta` in the first third plus the end CTA (ArticleLayout adds it).

### 5.4 The tag system

| Component | Props | Example |
|---|---|---|
| `Tag` | `size?: 'sm'\|'md'\|'lg'` (default md), `tone?: 'stock'` (paper on green, default) `\| 'outline'` (paper on stock, hairline) `\| 'green'` (green on stock), `href?` (whole tag is a link; missing pages render static), `as?: 'div'\|'li'\|'article'`, `hang?` (cord + hook, pivots on the eyelet), `swing?` (default: hang or href), `settle?` (one-time settle on load: hero tag only, one per page), `tilt?: number` (deg; written inline as `--tilt-base`, which CSS can override per breakpoint with `--tilt-mobile`), `class?`, `bodyAttrs?` (attributes on the body, e.g. `{ 'data-plan': 'weekly' }`) | `<Tag hang size="sm" tone="outline" href={route.location('lakeway')}><span class="tag-title">Lakeway</span></Tag>` |
| `HookRail` | Children must be `<Tag as="li" hang>`. `layout?: 'flow'\|'grid'`, `min?` (grid column min, default 16rem), `gap?: 'tight'\|'normal'\|'loose'`, `vary?` (slight tilt variety, default true), `label?` (aria-label), `class?` | `<HookRail label="Nearby"><Tag as="li" hang ...>...</Tag></HookRail>` |
| `Icon` | `name`: check, flag, camera, pin, home, arrow-right, menu, close, phone, clock, calendar, mail, thermometer, doc, key, alert. `size?`, `label?` (omit = decorative), `class?`. No shield/badge icon exists on purpose. | `<Icon name="check" />` |

A standalone hanging tag draws a short rail stub; inside `HookRail` it joins the row's rail. Tags vary in size with their content; do not build sections as rows of identical tags.

### 5.5 Content components

| Component | Props | Example |
|---|---|---|
| `TrustStrip` | `layout?: 'row'\|'stack'`, `class?`. Renders only `confirmed` items in `src/data/trust.ts`. | `<TrustStrip layout="stack" />` (beside forms) |
| `CtaBand` | `variant?: 'mid'\|'closing'`, `heading?`, `body?`, `secondary?` (pricing link, default true; false on the pricing page), `city?` (mid heading). Renders nothing until /book-a-consult/ or pricing exists. | `<CtaBand variant="mid" city="Lakeway" />` |
| `InlineCta` | `kind?: 'pillar'\|'pricing'\|'checklist'\|'consult'` (default in guides: the guide's `primaryCta`), `text?` | in guide MDX: `<InlineCta />` |
| `ChecklistOffer` | `heading?`, `body?`. Lead-magnet band; nothing until /get-the-checklist/ exists. | `<ChecklistOffer />` |
| `Faq` | `items`* `{q, a}[]` (inline markdown in answers), `heading?` (default "Questions owners ask"; `''` omits), `mode?: 'details'\|'open'`, `schema?` (FAQPage JSON-LD, default true; **one per page**, set false on a second Faq), `id?` (default faq), `tone?: 'stock'\|'paper'\|'stock-deep'` | `<Faq items={faqs} />` |
| `PricingTags` | `variant?: 'full'\|'compact'`, `tone?: 'outline'\|'stock'` (compact only: stock on green; full always hangs on its own green board), `headingLevel?: 2\|3`. Full: each plan id is an anchor `#plan-<id>`; CTAs go to `/book-a-consult/?plan=<id>` with `data-plan`. Compact tags link to pricing. | `<PricingTags />`, `<PricingTags variant="compact" />` |
| `SampleReport` | `variant?: 'full'\|'teaser'\|'tag'\|'phone'`, `headingLevel?: 2\|3`, `link?` (link to /home-watch/reports/). `tag` goes inside `<Tag size="lg">`. Always fictional and labelled. | `<SampleReport variant="full" headingLevel={2} />` |
| `ChecklistSummary` | `examples?` (per group, default 2), `link?`, `headingLevel?: 3\|4`, `tone?: 'outline'\|'stock'` (stock on green), `total?` (default true; false when the section intro already states the count). Renders the checklist as a report-form tag with n/n group tallies. | `<ChecklistSummary />` |
| `ChecklistFull` | `headingLevel?: 2\|3`, `jump?` (jump links). Group anchors: `#exterior #interior #systems #water #security #pool-exterior-systems`. | `<ChecklistFull />` |
| `HowItWorksSteps` | `headingLevel?: 2\|3`, `link?`. Fixed 3 steps. | `<HowItWorksSteps />` |
| `NotWhatWeDo` | `heading?` (`''` omits), `headingLevel?: 2\|3`, `intro?` | `<NotWhatWeDo />` |
| `CoverageNote` | `city?`, `class?`. Required on every location page and near forms. | `<CoverageNote city="Lago Vista" />` |
| `AudienceTags` | `slugs?` (order/filter), `tone?: 'outline'\|'stock'\|'green'`, `summaries?`, `items?` (styleguide demo only) | `<AudienceTags />` |
| `CityTags` | `tone?: 'outline'\|'stock'`, `exclude?` (slug), `headingLevel?: 2\|3\|4`, `regions?`, `cities?` (demo only). Published cities by region. | `<CityTags exclude="lakeway" />` |
| `ServiceAreaMap` | `current?` (slug: clay marker), `caption?`, `cities?` (demo only). Published cities; grouped tag list below 40rem. | `<ServiceAreaMap />` |
| `NearbyAreas` | `slugs`*, `city?`, `heading?` | `<NearbyAreas slugs={d.nearby} city={d.name} />` |
| `RelatedLinks` | `items`* `{href,label,description?}[]` (filtered), `heading?` (`''` omits), `headingLevel?` | `<RelatedLinks heading="Keep reading" items={guideLinks(['home-watch-cost'])} />` |
| `ReviewsWall` | `showEmptyState?` (only /reviews/), `heading?`. Renders nothing while `src/data/reviews.ts` is empty. Never emits review schema. | `<ReviewsWall showEmptyState />` |
| `SafeLink` | `href` + `<a>` attrs. Used automatically for MDX markdown links. | `<SafeLink href="/faq/">FAQ</SafeLink>` |

Inside location, audience and guide MDX bodies these are available without an import: `InlineCta, ChecklistOffer, SampleReport, ChecklistSummary, ChecklistFull, CoverageNote, NotWhatWeDo, PricingTags, HowItWorksSteps, RelatedLinks, Tag` (`src/components/mdx.ts`). In `.astro` pages, import them.

### 5.6 Forms (`src/components/forms/`)

| Component | Props | Example |
|---|---|---|
| `ConsultForm` | `variant?: 'full'\|'compact'`, `city?` (preselect), `id?` (unique per page; default `consult`) | `<ConsultForm variant="compact" city="Lakeway" id="consult-lakeway" />` |
| `ChecklistForm` | `id?` | `<ChecklistForm />` |
| `PartnerForm` | `type?: 'realtor'\|'attorney'\|'insurance'\|'other'`, `id?` | `<PartnerForm type="realtor" />` |
| `ProviderForm` | `id?` | `<ProviderForm />` |

Fields are exactly PLAN 7.3 (no address). Hidden: `form_type`, `page`, `redirect`, honeypot `website`, and `plan` on consult (filled from `?plan=`). Thank-you pages: `ROUTES.thankYouConsult/Checklist/Partner/Application`. Place `<TrustStrip layout="stack" />` and `<CoverageNote />` beside the consult form. Payloads and test mode: README.

### 5.7 Helpers and data

- `src/lib/links.ts`: `href(path): string|null` (normalizes the trailing slash, keeps `?query#hash`, resolves `/pricing/` alias, passes through `http`, `mailto`, `tel`, `#`), `hasRoute(path)`, `link(path, label, description?)`, `links(items)` (filters + dedupes), `locationLinks(slugs)`, `audienceLinks(slugs)` (with summary as description), `guideLinks(slugs)` (label = H1), `knownRoutes`. Static routes are discovered from `src/pages` with `import.meta.glob`; collection routes from published entries.
- `src/lib/content.ts`: `publishedLocations` (tier, then name), `publishedAudiences`, `publishedGuides` (G-number order), `getLocation/getAudience/getGuide(slug)`, `locationsByRegion()`, `REGIONS`, `regionLabel(id)`. The only place that filters on `published`.
- `src/lib/schema.ts`: `localBusiness({description?})` (service-area business: no address, telephone only when set, no rating/award/insurance), `webSite()`, `service({name, description, path, areaServed?, serviceType?, offers?})` (`offers: true` adds the three plans as Offers), `planOffers()`, `faqPage(items)` (Faq calls it for you), `breadcrumbList(crumbs, path)` (BaseLayout calls it for you), `article({headline, description, path, datePublished, dateModified?})`, `city(name)`, `absoluteUrl(path)`. Home page: `jsonLd={[localBusiness(), webSite()]}`.
- `src/lib/markdown.ts`: `renderInline(md)`, `renderBlocks(md)` (paragraphs, `- ` lists, `**bold**`, `*em*`, links through `href()`), `toPlainText(md)`. Use with `set:html` for frontmatter strings.
- `src/config.ts`: `config.*` (phoneDisplay, phoneHref, email, ga4Id, responseCommitment, gbpReviewUrl, bookingEmbedUrl, ...), `hasPhone`, `formEndpoint`. Never read `import.meta.env` elsewhere.
- `src/data/site.ts`: `SITE` (name, brand, url, byline), `CTA` (`primary`, `primaryShort`, `secondary`, `checklist`), `ROUTES`, `route`, `NAP`, `HOME_WATCH_DEFINITION`, `NOT_WHAT_WE_DO`, `NOT_WHAT_WE_DO_LINE`, `COVERAGE_NOTE`, `TERMS_AT_CONSULT` (the only allowed wording for undecided terms).
- `src/data/plans.ts`: `plans` (`id`, `name`, `price`, `visits`, `fit`, `includes`, `popular`), `INCLUDED_EVERY_PLAN`, `ADD_ON_FROM` (95), `ADD_ON_NOTE`, `POPULAR_LABEL`, `priceRangeLabel`, `lowestPrice`, `highestPrice`.
- `src/data/checklist.ts`: `checklistGroups` (6 groups), `checklistItems`, `checklistItemCount` (print this, never a literal), `highRiskItems`, `getChecklistGroup(id)`, `getChecklistItem(id)`.
- `src/data/sampleReport.ts`: the fictional report data (`SAMPLE_LABEL`, `sampleReport`, `sampleFlag`, `sampleGroups`).
- `src/data/nav.ts` (header, footer, legal links), `src/data/trust.ts` (flip `confirmed` only with written owner confirmation), `src/data/reviews.ts` (real reviews only), `src/data/geo.ts` (map frame and the river line).

### 5.8 Page-type contracts

- **Home (`src/pages/index.astro`)**: compose the hero from parts (green `Section`/custom section with H1, `.btn` pair, `TrustStrip`, `<Tag hang settle size="lg"><SampleReport variant="tag" /></Tag>` hanging top right, full width below the CTAs on mobile). Then sections per PLAN 5.0 using `HowItWorksSteps`, `ChecklistSummary`, `SampleReport variant="teaser"`, `PricingTags variant="compact"`, `AudienceTags`, `ServiceAreaMap` or `CityTags`, `ReviewsWall` (renders nothing today), `Faq`, `CtaBand`. `jsonLd={[localBusiness(), webSite()]}`, no breadcrumbs.
- **Pillar and Pillar A pages, hubs, trust pages**: `BaseLayout` + `Hero` + `Section`s; breadcrumbs (`[{label:'Home Watch', href: ROUTES.pillar}, {label:'Pricing'}]`); `service({...})` schema where PLAN asks (`offers: true` on pricing); `Faq` for FAQPage. Pricing page: `CtaBand secondary={false}`.
- **Location page**: data only. `src/pages/service-areas/[slug].astro` renders `LocationLayout`: Hero (H1 "Home Watch in {City}, TX", `angle` as lede, a city tag listing neighborhoods) > intro + housing fact > neighborhoods + coverage note > risk profile > logistics + anchor > who buys > MDX body > mid CTA > how it works > checklist summary > compact pricing > compact form (`showCompactForm`) > FAQ (`cityFaqs`) > nearby + related audiences/guides > closing CTA. Schema: Service (`areaServed` = city), BreadcrumbList, FAQPage.
- **Audience page**: data + MDX body. `AudienceLayout`: Hero (`h1`, `lede`, tag with `name` + `summary`) > MDX body (the core content: write H2s as owner questions) > sample report teaser > mid CTA > how it works > compact pricing > compact form (`showCompactForm`) > location tags (`locations`) > FAQ (`faqs`) > related (`guides`, `related`) > closing CTA. Schema: Service, BreadcrumbList, FAQPage.
- **Guide**: data + MDX body. `ArticleLayout` (stock ground, Read mode): H1, `summary`, byline "Nick Hayghe, founder", published/updated dates > body (place ONE `<InlineCta />` in the first third; it defaults to `primaryCta`) > FAQ (`faqs`) > related + "All home watch guides" hub link > end CTA (`primaryCta: checklist` = ChecklistOffer band, otherwise closing CtaBand). Schema: Article, BreadcrumbList, FAQPage when faqs exist.

### 5.9 Authoring entries (complete frontmatter)

Files are `.mdx` (a `.md` file fails the build). Filename = slug. Markdown strings in frontmatter support paragraphs (blank line), `- ` lists, `**bold**`, `*em*` and `[label](/path/)` links (filtered). No em dashes (schema rejects them).

`src/content/locations/lakeway.mdx`:

```mdx
---
slug: lakeway
name: Lakeway
tier: 1                      # 1 | 2 | 3
published: true             # false = no route, sitemap, links, map, form option
region: lake-travis          # austin | lake-travis | north | hill-country-southwest
lat: 30.364
lon: -97.980
mapLabel: right              # optional: right | left | above | below (map label override)
county: Travis
title: "Home Watch in Lakeway, TX | Austin Managed Home Watch"     # 50-60 chars
description: "..."           # 140-160 chars, includes a CTA verb ("Book a free consult.")
angle: "One or two sentences: the city's angle and dominant buyer (hero lede)."
intro: |
  Home watch is a scheduled visual inspection of your unoccupied home. (Explain it on first use.)

  Second paragraph. Inline [links](/home-watch/pricing/) are fine.
neighborhoods: ["The Hills", "Rough Hollow", "Yaupon Creek"]     # min 3, real names
housingFact: "About 9% of Lakeway's roughly 8,300 housing units are vacant."   # research facts only
housingFactSource: "2020 Census, via research/MARKET-RESEARCH.md"   # optional
riskProfile: |
  Paragraphs and/or a list.

  - Item
logistics: "Water and electric providers, gate access, distance from Austin."
whoBuys: "Dominant audience, linked: [second-home owners](/who-we-serve/second-home-owners/)."
anchor: "A named local anchor (lake, ISD, highway, employer) used naturally."
headings:                    # optional overrides; defaults are city-templated questions
  riskProfile: "What does lake humidity do to an empty house in Lakeway?"
cityFaqs:                    # min 2 city-specific; aim for 4 to 6
  - q: "Is this the same as the Lakeway police house watch?"
    a: "No. ..."
  - q: "..."
    a: "..."
nearby: [bee-cave, lago-vista]                       # exactly 2 location slugs
audiences: [second-home-owners, snowbirds]           # exactly 2 audience slugs
guides: [what-is-home-watch, vacant-home-insurance-texas]   # exactly 2 guide slugs
competitorPresent: "Internal note, never rendered."  # optional
showCompactForm: true        # top 6 locations only
---

Optional extra unique prose (MDX). Use `##` headings. Components from 5.5 work here.
```

`src/content/audiences/second-home-owners.mdx`:

```mdx
---
slug: second-home-owners
published: true
name: Second-home owners          # short name for tags and breadcrumbs
title: "Second Home Management in Austin | Austin Managed Home Watch"
description: "..."                # 140-160 chars with a CTA verb
h1: "Second home management for Lake Travis and the Hill Country"
primaryKeyword: second home management
lede: "One or two sentences under the H1."
summary: "One sentence for tags and hubs."
locations: [lakeway, lago-vista, marble-falls, spicewood]
guides: [what-is-home-watch, second-home-maintenance-schedule]
related:
  - { href: "/home-watch/add-on-services/", label: "Pre-arrival prep and other add-ons" }
faqs:
  - q: "..."
    a: "..."
showCompactForm: false
---

## The question owners ask first

Body copy (the core of the page, PLAN 5.3 word counts). Explain home watch on first use.
```

`src/content/guides/what-is-home-watch.mdx`:

```mdx
---
slug: what-is-home-watch
published: true
number: G1                        # G1 to G18
title: "What Is Home Watch? A Plain Guide for Texas Owners | Austin Managed"
description: "..."                # 140-160 chars with a CTA verb
h1: "What is home watch?"
primaryKeyword: what is home watch
summary: "One or two sentences: lede under the H1 and hub text."
publishDate: 2026-12-10
updatedDate: 2026-12-10           # optional
primaryCta: pillar                # pillar | pricing | checklist
related:
  guides: [home-watch-cost]
  audiences: [snowbirds]
  locations: []
  pages: [{ href: "/home-watch/", label: "Home watch services" }]
faqs: []                          # optional { q, a }[]
---

Opening paragraph with the 50-word definition.

<InlineCta />

## Next question as an H2
```

Images (only if real and allowed): `image: { src: ./file.webp, alt: "Descriptive alt text" }`; alt is required by the schema.


## 6. Checks

`npm run build` must pass, then `npm run check:all` (copy lint, link check, schema validation, location similarity). Fix every failure in files you own. Report failures in files you do not own instead of editing them.
