# Launch blockers: owner decisions and what each unlocks

For Nick. Source: PLAN section 11. Each row says what is undecided, what the site does today, and the exact env var or file that changes once you decide. Env vars live in `.env` (see `.env.example`, read only through `src/config.ts`); rebuild after any change and run `npm run check:all`.

| # | Decision | Site today | What unlocks it |
|---|---|---|---|
| 1 | **Business phone number** | No phone anywhere. Click-to-call, mobile Call button and schema `telephone` render nothing. | `BUSINESS_PHONE` in `.env`. Also blocks GBP and every citation (`docs/ops/gbp-setup-checklist.md`, `nap.md`). |
| 2 | Insurance and bonding | **Decided: launch without.** FAQ states it plainly; no insured/bonded claims anywhere. | Only if coverage is bought later: get it in writing, then flip `insured-partners` in `src/data/trust.ts` (set `confirmed: true` and a label that says exactly what is true), and rewrite the insurance answer in `src/pages/faq.astro`. Never before. |
| 3 | NHWA accreditation | **Decided: not pursuing.** No badges or claims. | Nothing to unlock. If that changes, update the FAQ answer in `src/pages/faq.astro`. |
| 4a | Contract length / cancel anytime | Pages say terms are confirmed in writing at the consult (`TERMS_AT_CONSULT` in `src/data/site.ts`). FAQ "Is there a contract" answer defers to the service agreement. | Once decided: flip `contract-terms` in `src/data/trust.ts` with the exact wording; update the contract and pause answers in `src/pages/faq.astro` and the contract FAQ in `src/pages/book-a-consult.astro`; pricing page terms block. |
| 4b | Pause policy for seasonal clients | Deferred to the service agreement. | Same files as 4a (`src/pages/faq.astro` "Can I pause"). |
| 4c | Key handling and alarm-response role (who is first call) | Deferred to the service agreement. FAQ says we are not an alarm response service. | `src/pages/faq.astro` "keys" group. Do not publish key-storage specifics that would help a burglar. |
| 5 | Booking tool (Cal.com / Google appointment schedule / form only) | `/book-a-consult/` is form only; the embed slot renders nothing. | `PUBLIC_BOOKING_EMBED_URL` in `.env` (an embeddable https URL). The "Prefer to pick a time yourself?" section then appears on `/book-a-consult/`. |
| 6a | Lead destination (n8n webhook, notification channel) | With neither set, forms render disabled with a "not connected" note. Test mode posts to the preview server. | `PUBLIC_FORM_WEBHOOK_URL` in `.env` (and `PUBLIC_FORM_TEST_MODE` empty for production). Payload format: `README.md`. Optional: `BUSINESS_EMAIL` for the mailto fallback and the email shown on `/contact/`. |
| 6b | Response-time commitment | No response time is printed anywhere. | `RESPONSE_COMMITMENT` in `.env` (e.g. the exact sentence you will stand behind). It prints on `/book-a-consult/`, `/contact/`, the form success states and the thank-you pages. |
| 7 | Provider coverage per city | Every location page uses the address-level coverage note; no page claims a local team. | Per city: `published: true/false` in `src/content/locations/<slug>.mdx`. Do not publish a city with no partner able to reach it. |
| 8 | Partner economics (Realtor / attorney referral terms) | `/for-realtors/` and `/partners/` are Phase 2 and not built. | Write the copy for those pages after terms are set. No file to flip. |
| 9 | Legal review (service agreement, liability for missed issues, site terms) | `/privacy/` and `/terms/` are written to match the build; each has a source comment asking for Texas attorney review before public launch. | Attorney edits to `src/pages/privacy.astro` and `src/pages/terms.astro`. The service agreement itself is not on the site. |
| 10 | Logo and founder photo | Typeset wordmark. `/about/` has no image and no placeholder. | Logo: header/footer wordmark and `public/favicon.svg`, OG image (`scripts/build-og.mjs`). Founder photo: add to `src/pages/about.astro` with real alt text. |

## Also needed at deploy (not decisions, just values)

| Value | Env var | Effect |
|---|---|---|
| GA4 measurement ID | `PUBLIC_GA4_ID` | Analytics and form events. The privacy page switches its analytics section on automatically. |
| Search Console token | `PUBLIC_GSC_VERIFICATION` | Verification meta tag. Then submit `sitemap-index.xml`. |
| Microsoft Clarity ID (optional) | `PUBLIC_CLARITY_ID` | Clarity script; privacy page updates itself. |
| Cloudflare Turnstile site key | `PUBLIC_TURNSTILE_SITE_KEY` | Widget on forms; verify the token server-side in n8n. Privacy page updates itself. |
| GBP review link | `GBP_REVIEW_URL` | "Leave a review" link on the reviews page (`docs/ops/reviews-engine.md`). |
