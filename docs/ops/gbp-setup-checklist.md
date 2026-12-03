# Google Business Profile setup checklist

For Nick. Nothing here has been created or submitted. Do these steps yourself in the Google account that will own the business long term. Source: PLAN section 8.

## Before you start (blockers)

- [ ] **Business phone number chosen** and set as `BUSINESS_PHONE` (PLAN 11 item 1). GBP needs a phone at setup, and it must match the site and every citation (`nap.md`).
- [ ] Business email chosen and set as `BUSINESS_EMAIL`.
- [ ] A private business address you can receive verification at. It is used for verification only and stays hidden.
- [ ] The site is live on `https://austinmanaged.com/` (GBP reviewers check the website).

## 1. Create exactly one profile

- [ ] Name: `Austin Managed Home Watch` (exactly; no keywords, no city).
- [ ] Business type: **service-area business**. Do not show the address.
- [ ] **One profile only.** Do not create per-city profiles. Location pages on the site are the city play; extra profiles for a service-area business break Google policy and risk suspension.

## 2. Categories

- [ ] **Primary: `Property maintenance`** (no "home watch" category exists; this is the closest valid one).
- [ ] Secondary to evaluate at setup:
  - `House sitter`: some home watch businesses use it. Consider it only if you are comfortable with the association, since the site says plainly we are not house sitting.
  - Look through other maintenance-adjacent categories Google offers at setup and pick only ones that describe the actual service.
- [ ] **Do not use `Property management company`.** Wrong service and Texas licensing confusion.

## 3. Service areas

- [ ] Add every published Tier 1 and Tier 2 city (see `src/content/locations/*.mdx` where `published: true`). Tier 1: Austin, Lakeway, Lago Vista, Dripping Springs, Cedar Park, Leander, Georgetown, Round Rock. Add Tier 2 as their pages publish.
- [ ] Do not add areas the site does not list.

## 4. Services (mirror the site)

Add each as a service with a short description. Use the $150 starting price where GBP has a price field; leave the price empty where it does not fit.

| Service | Description draft | Price field |
|---|---|---|
| Home watch visits | Scheduled inspection of your empty home against a published checklist, inside and out, with a timestamped, GPS-verified photo report after every visit. | From $150/month |
| Vacant home checks | Visits for empty houses, including homes for sale and estate homes, with a photo report after each one. | From $150/month |
| Second home management | Home watch for lake houses and Hill Country homes between your visits. Not rentals or tenants. | From $150/month |
| Post-storm checks | A check after a hail storm, freeze or heat event, with photos for your records. | From $95 |
| Pre-arrival prep | Getting the house ready before you arrive: thermostat, water, a walk-through. | From $95 |

Plan prices: $150/mo (1 visit), $250/mo (2 visits), $350/mo (weekly). Add-ons from $95. No other prices, discounts or guarantees exist.

## 5. Attributes

- [ ] Set only attributes that are true and confirmed.
- [ ] **Do not set any insured, bonded, licensed, certified or accredited attribute.** Austin Managed is not insured, not bonded and not NHWA accredited (PLAN 11 items 2 and 3).
- [ ] No "online appointments" attribute until a booking tool exists (PLAN 11 item 5).

## 6. Website link (UTM-tagged)

- [ ] Website field:
  `https://austinmanaged.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
  This points to the homepage only (not a city page) and lets GA4 separate GBP clicks from other Google traffic.
- [ ] Appointment link (if offered): `https://austinmanaged.com/book-a-consult/?utm_source=google&utm_medium=organic&utm_campaign=gbp-appointment`

## 7. Photos (10 or more, all real)

- [ ] Only photos that are ours or licensed. No stock, no AI images, no photos of a client's house without written permission.
- [ ] Ideas: a sample visit report on a phone screen (it is labelled fictional on the site; keep it labelled), the checklist page printed, real visit photos once visits exist (with the owner's permission, address not visible), Austin and Lake Travis scenery you took yourself.
- [ ] Logo once one exists (PLAN 11 item 10). Until then, a clean typeset wordmark.
- [ ] No founder photo until you choose to add one.

## 8. Q&A: seed with the top 6 FAQs

Post each question and answer it from the owner account, per Google's Q&A policy. Answers below match `/faq/`; keep them in sync if the site changes. Note: Google has been changing or removing Q&A on some profiles; if the feature is not available, skip this step.

1. **What is home watch?** Home watch is a scheduled visual inspection of your unoccupied home. Someone walks through the house on a set schedule, inside and out, checks it against a written checklist, and sends you a photo report.
2. **What do you check on a visit?** Every visit follows the same published checklist: the outside, the inside, the AC and other systems, water (sinks, toilets, the water heater, signs of leaks), doors, windows and locks, and pool equipment where there is a pool. The full list is on austinmanaged.com.
3. **How much does it cost?** $150 a month for 1 visit, $250 a month for 2 visits, $350 a month for weekly visits. One-time checks and add-ons start from $95.
4. **What if something breaks while I am away?** We document it with photos, tell you right away, and, with your approval, coordinate a licensed vendor to fix it. We do not do the repair ourselves.
5. **Do you take care of pets, plants or rentals?** No. We are not pet sitting, house sitting or property management. Home watch is for empty houses.
6. **Do you cover my area?** We serve the Austin metro, Lake Travis and the near Hill Country. Coverage is confirmed for your specific address at a free consult, before any payment.

Do not seed a question about insurance, bonding or accreditation on GBP. If a customer asks it, answer with the same wording as the site FAQ.

## 9. Opening post

- [ ] One plain post: what home watch is, the three plans, and a "Book" button to the UTM-tagged consult link above. No "grand opening" urgency or discounts.

## 10. After verification

- [ ] Get the review short link from GBP ("Ask for reviews") and set it as `GBP_REVIEW_URL` (see `reviews-engine.md`).
- [ ] Submit the sitemap in Google Search Console and set `PUBLIC_GSC_VERIFICATION`.
- [ ] Turn on GBP notifications for reviews and messages.
