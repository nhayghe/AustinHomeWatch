# SEO Audit + Fix Brief — Austin Managed Home Watch (austinmanaged.com)

You are Fable, orchestrating. You may spawn Opus subagents (medium reasoning)
for parallel audit slices. Goal: make the onsite technical SEO of this Astro
site as close to perfect as achievable in code, optimized for (a) classic
rankings, (b) featured snippets, and (c) Google AI Overviews / AI answers.
The owner submits to Google Search Console himself afterward; your job is
everything onsite.

Repo: ~/code/austin-managed-homewatch (Astro + Tailwind, static dist).
Node: export PATH="$HOME/.local/node22/bin:$PATH" before npm commands.

## Hard constraints
- NO new claims in copy: no insurance, bonding, licensing, accreditation,
  guarantees, ratings, review counts, or years-in-business claims. The site
  deliberately launches uninsured/unaccredited and says so plainly. Do not
  add schema fields that imply any of these (no aggregateRating, no
  review schema, no license numbers).
- No em dashes in customer-facing copy (owner rule). En dashes in ranges OK.
- Tier 3 city pages stay UNPUBLISHED (coverage rule). Do not publish them.
- Do not break existing quality: keep Lighthouse mobile at/near 100s, zero
  broken internal links, valid schema. Re-run the project's existing checks
  if present (link check, copy lint, uniqueness checks).
- Every fix goes in source (src/, public/, config), never hand-edits in dist.

## Audit checklist (verify each, fix what's broken)
### Technical / crawlability
1. robots.txt: allows all normal crawlers AND AI crawlers explicitly
   (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
   PerplexityBot, Google-Extended, Applebot-Extended, CCBot) — add explicit
   Allow lines if not present. Sitemap reference correct.
2. Sitemap: every published page present exactly once, no unpublished/Tier 3
   URLs, no 404/redirect URLs, valid XML, lastmod where supported.
3. Canonicals: every page self-referencing absolute canonical on
   https://austinmanaged.com, consistent trailing slashes.
4. Meta robots: no accidental noindex/nofollow anywhere published.
5. Titles: unique per page, primary keyword + location intent, ~50-60 chars
   where feasible; no duplicates, no stuffing.
6. Meta descriptions: unique per page, ~140-160 chars, contain a concrete
   benefit + soft CTA; no duplicates.
7. Headings: exactly one H1 per page matching intent; logical H2/H3 order;
   question-format H2s where the content answers a question (snippet bait).
8. Open Graph + Twitter cards: complete on every page (title, description,
   url, type, image). If no dedicated OG image exists, create a simple
   branded 1200x630 OG image asset (match site design: deep green, serif
   wordmark) and reference it sitewide; per-page images only if trivially
   derivable.
9. Structured data: validate ALL JSON-LD (parse + required fields per type).
   Ensure coverage: Organization/LocalBusiness (HomeAndConstructionBusiness
   or LocalBusiness with areaServed listing served cities, url, logo,
   sameAs when set in config), WebSite, Service on service pages,
   FAQPage wherever FAQs render, BreadcrumbList on subpages, Article +
   author/date on Learn guides. Fix any invalid or missing-required-field
   blocks. NO fabricated fields.
10. Internal linking: no orphan published pages (every page reachable from
    nav/footer/home or a hub); descriptive anchor text; hub pages link to
    all their cluster pages and back.
11. Images/media: alt text on every content image (descriptive, keyword
    where natural, never stuffed); width/height or aspect-ratio to prevent
    CLS; lazy loading below the fold; reasonable file sizes.
12. Performance/CWV: run Lighthouse mobile on home, a service page, a city
    page, a Learn guide, /book-a-consult/. Fix regressions you introduce;
    report scores. Check font loading (font-display swap), no render-blocking
    surprises, gzip/brotli + cache headers in nginx.conf where missing.
13. URL hygiene: lowercase, hyphenated, no parameters; 404 page returns real
    404 status with links home; www -> apex and http -> https handled at
    server level (REPORT ONLY if not fixable in repo; nginx/Dokploy note).
14. Security/quality headers in nginx.conf where safe: X-Content-Type-Options,
    Referrer-Policy, X-Frame-Options or CSP frame-ancestors (careful: do not
    break the booking/form embeds if any are configured).
15. llms.txt: create public/llms.txt summarizing the business, services,
    service areas (published cities only), key pages, and contact route,
    per the llms.txt convention. Factual only, mirrors site copy, no claims
    the site doesn't make.

### Snippet + AI Overview optimization
16. Answer-first formatting: key pages (home, what is home watch content,
    pricing, cost guide, FAQ) lead sections with a concise direct answer
    (roughly 40-60 words) right under the question/intent heading before
    detail. Adjust copy ONLY where it improves directness without adding
    claims or em dashes.
17. Definitions: the "what is home watch" definition appears as a clean,
    quotable paragraph (it feeds AI answers). Make sure it's consistent
    everywhere it appears.
18. Lists/tables: where content enumerates (what's included, pricing tiers,
    checklist items), ensure real <ul>/<ol>/<table> markup, not styled divs.
19. FAQ coverage: FAQ sections use real question phrasing people search
    ("How much does home watch cost in Austin?", "What does a home watch
    visit include?") with FAQPage schema matching visible text EXACTLY
    (schema text must equal on-page text).
20. Entity consistency: business name "Austin Managed Home Watch", domain,
    service area names spelled identically across pages, schema, llms.txt,
    and meta. Flag any inconsistency.

## Deliverables
1. Fixes applied in source + successful `npm run build`.
2. SEO-AUDIT-REPORT.md in repo root: per-checklist-item PASS/FIXED/ISSUE,
   what changed (file list), Lighthouse scores (before if available/after),
   schema validation method + result, and a short "Owner actions" section
   (GSC submission steps + anything server-level like www redirect if not
   fixable in repo, GBP notes). Mark clearly anything you could NOT verify.
3. A final tmux-visible summary line: "SEO AUDIT COMPLETE" plus one-line
   counts (fixed N, issues remaining M).

Do not git commit or push; the parent agent reviews, commits, deploys.
Do not deploy. Build only.
