# NAP: the one canonical business identity

Name, area, phone, web. Use these strings exactly, everywhere: Google Business Profile, Bing Places, Apple Business Connect, Yelp, Nextdoor, BBB, chambers, email signatures, invoices. Inconsistent NAP splits your local ranking signals.

Source of truth in code: `src/data/site.ts` (`SITE`, `NAP`) and the `BUSINESS_PHONE` env var (`src/config.ts`).

| Field | Canonical value | Notes |
|---|---|---|
| Business name | `Austin Managed Home Watch` | Exactly this. No "LLC" unless it is on the legal registration and you use it everywhere. Never "Austin Managed Homewatch" (one word is the senior-care brand). Never add keywords or city names to the name. |
| Short brand | `Austin Managed` | Page titles and the wordmark only. Not for listings. |
| Address | **Hidden.** Service-area business. | Verify GBP with your private business address; never publish it. The site has no address on purpose. |
| Service area line | `Serving the Austin metro, Lake Travis and the near Hill Country` | Use where a listing has a free-text area field. |
| Phone | **NOT SET.** The value of `BUSINESS_PHONE` once chosen. | Format for listings: `(512) 555-0100` style. Use the same number on every listing. If you later add a call-tracking number, keep the main number as primary on GBP and add tracking as an additional number. |
| Website | `https://austinmanaged.com/` | Apex, https, trailing slash. GBP uses the UTM-tagged version (see `gbp-setup-checklist.md`). |
| Email | The value of `BUSINESS_EMAIL` once chosen | Same address on every listing that asks. |
| Primary category | `Property maintenance` | See the GBP checklist. |
| Hours | Decide once, use everywhere | Hours are for when you answer, not when visits happen. Not yet decided. |

## Description (short, reusable)

> Austin Managed Home Watch checks empty homes in the Austin metro, Lake Travis and the near Hill Country on a set schedule. Every visit follows a published checklist and ends with a timestamped, GPS-verified photo report. Plans start at $150 a month. Not property management, house sitting or alarm response.

Do not add: insured, bonded, licensed, certified, accredited, NHWA, "trusted", years in business, client counts, or reviews. None are true today (`docs/CONVENTIONS.md` section 1).

## When something changes

Change it here first, then in `src/data/site.ts` or `.env`, then on every listing in `citations-checklist.md` (tick the "NAP updated" column again).
