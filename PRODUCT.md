# Product

<!-- impeccable:product-schema 1 -->

Source: written from BRIEF.md and PLAN.md (2026-12-03) without a live interview, at the owner's instruction to proceed without further input. Items marked (inferred) were not stated verbatim in those documents.

## Platform

web

## Stack

Astro + Tailwind CSS, fully static output. Decided in BRIEF.md and PLAN.md section 2. Content collections for locations, audiences, guides. Forms post to a configurable webhook (env var, test mode). GA4 and Search Console hooks via env config. No JavaScript required to read any page or submit a form.

## Users

Primary: owners aged roughly 45 to 70 of a $600k to $3M home in the Austin metro, Lake Travis, or near Hill Country that they cannot see right now. Second-home owners, snowbirds, owners on extended travel, owners who relocated and have not sold, sellers of vacant listings, and executors of estate homes. They are uneasy, not scared, and have been let down by flaky handymen and unreturned calls. Mostly on mobile.

Secondary: referral sources (listing agents, probate and estate attorneys, insurance agents, relocation pros) and prospective fulfillment partners (independent home watch operators, inspectors, concierges).

## Product Purpose

Austin Managed Home Watch sells scheduled visual inspections of unoccupied homes on a monthly subscription. Every visit follows a published checklist and ends with a timestamped, GPS-verified photo report sent to the owner. The website exists to explain an unfamiliar category, own local and long-tail search before competitors do, and turn visitors into booked consults. Secondary conversion: checklist download for email capture.

## Positioning

A broker model with one standard: vetted local partners perform the visits, Austin Managed owns the brand, billing, checklist, report format, and client relationship. Published pricing, a published checklist, and a plain list of what the service does not do. Candor is the differentiator in a category where competitors oversell.

## Operating Context

- Owner evaluates on a phone, often referred by a Realtor or attorney, and decides in a short consult call.
- The visit report (photos, GPS, timestamp, checklist results) and the visit checklist are the central artifacts of the service.
- Texas-specific risks frame the need: summer heat and AC failure, slow leaks turning to mold, freeze events, hail, mail and packages signalling vacancy.
- Insurance context: many homeowners policies treat homes vacant 60+ days differently; some carriers want documented checks every 7 to 14 days. Informational only, never legal or insurance advice.

## Capabilities and Constraints

- Plans: $150/mo (1 visit), $250/mo (2 visits, "Most popular"), $350/mo (weekly). Add-ons "from $95". No other discounts, fees, or guarantees.
- Not property management, not house sitting, not pet sitting, not security or alarm response, not cleaning or landscaping, no licensed trade work (repairs are referred and coordinated).
- NOT insured, NOT bonded, NOT NHWA accredited. Zero claims, badges, schema, or trust slots implying otherwise. Unconfirmed trust slots render nothing.
- No business phone yet. BUSINESS_PHONE is empty and all click-to-call UI hides.
- No reviews. No testimonials, no AggregateRating, honest empty state on the reviews page.
- No fake stats, client counts, or years-in-business claims.
- Service area is limited to the cities enumerated in PLAN.md section 5.2. Tier 3 cities are data only, unpublished.
- Undecided by the owner (must not be asserted as fact): contract and cancellation terms, pause policy, key and alarm-response policy, response-time commitment, booking tool, referral terms for partners, founder photo and logo.
- Terminology: always "home watch" (two words), explained on first use per page. Never "homewatch".

## Brand Commitments

- Name: Austin Managed. Service: Austin Managed Home Watch. Domain austinmanaged.com.
- Voice: "the competent neighbor who does this for a living". Calm, plain, specific, Texas plainspoken, proof-first, second person, never alarmist, about 8th grade reading level, paragraphs of 1 to 3 sentences.
- No em dashes in customer-facing copy. En dashes only in numeric ranges.
- Banned words: synergy, leverage, solutions, ecosystem, premier, luxury (except quoting a search term), bespoke. "Peace of mind" at most once per page. No exclamation points in body copy.
- CTA wording is uniform: primary "Book a Free Home Watch Consult", secondary "See Plans and Pricing". The short form "Book a Free Consult" is used only in tight UI (sticky header button, mobile action bar, plan tags, form submit), per PLAN.md section 7.2. Partner and recruiting pages use form-specific labels for their own forms.
- A sticky header button and a mobile sticky Book bar appear on every page, guides included (PLAN.md section 7.2).
- Binding visual constraints from PLAN.md 10.1: deep green or deep navy, warm off-white, one Texas accent (terracotta or burnt orange) used sparingly; sturdy serif or humanist sans headlines with clean sans body; large tap targets; no SaaS gradient or glass look, no terminal or tech look. The sample report and checklist visuals are the signature assets.

## Evidence on Hand

- Keyword and SERP research: `research/` (metrics.txt, r1 to r3, serp, serp2).
- Market facts with sources: `research/MARKET-RESEARCH.md` (Travis absentee ownership 17.4%, non-homestead 24.7%; Lakeway about 9% of about 8,300 units vacant; Lago Vista 11.8% vacant; Jonestown about 20% vacant; Georgetown +58.5% and Leander +53.8% growth 2020 to 2025; TDI 60-day vacancy guidance; Texas Estates Code 351.101).
- Absent and not to be fabricated: photography, founder photo, logo, reviews, client counts, real visit reports. The sample report must be fictional and labelled as a sample.

## Product Principles

1. Proof before promise: every claim is followed by its mechanism.
2. Say what we do not do as plainly as what we do.
3. A missing fact renders nothing. Never substitute a softer claim.
4. One owner, one specific house: local and verifiable beats general.
5. The report and the checklist are the product; show them.

## Accessibility & Inclusion

WCAG 2.1 AA. Audience skews 45 to 70 and mobile: generous type sizes, large tap targets, strong contrast, visible focus states, alt text required by the content schema.
