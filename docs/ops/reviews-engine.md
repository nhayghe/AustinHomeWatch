# Reviews engine

For Nick. Source: PLAN sections 7.2 and 8. Real reviews only, from real clients, ever.

## Rules that never bend

- Never write, buy, swap or incentivize reviews. No discounts or gifts for a review.
- Never put a review, star rating, count or testimonial on the site until it is real. The site's reviews wall reads `src/data/reviews.ts` and renders nothing while it is empty. Never add `AggregateRating` or review schema by hand.
- Ask every client the same way (Google's policy forbids asking only happy clients).
- Partner home watch providers must not ask clients for reviews on their own profiles for Austin Managed visits.

## Setup (once)

- [ ] GBP verified (`gbp-setup-checklist.md`).
- [ ] Copy the GBP review short link ("Ask for reviews" in the profile) into `.env` as `GBP_REVIEW_URL`, rebuild. This turns on the "Leave a review" link on the reviews page.
- [ ] Make a QR code for the same link (any free generator; test it on two phones).
- [ ] Add the link and QR to the footer of the visit report email template: one line, e.g. "If our reports are useful to you, a Google review helps other owners find us." Under the report, not above it.

## When to ask

- [ ] **After the 2nd delivered report** for each new client (they have seen the process work twice).
- [ ] One personal message from Nick (text or email, whichever the client prefers), with the short link. One gentle reminder after a week at most, then stop.
- [ ] Track asks in a simple sheet: client, date of 2nd report, asked on, reminded on, reviewed (y/n).

## Responding

- [ ] Respond to every review within 24 hours, from the owner account.
- [ ] Thank the person, mention something specific, never include their address or anything that reveals the house is empty.
- [ ] For a negative review: thank them, own what is true, offer to talk directly, no arguing in public.

## Target

- Pass the leading local competitor's review count within 90 days of launch (PLAN 8: about 7 reviews at research time). That means at least 8 real reviews, which means asking every client after their 2nd report from day one.

## Putting real reviews on the site (later)

- [ ] Only with the reviewer's permission to quote them on the site.
- [ ] Add to `src/data/reviews.ts` exactly as written (first name and city is enough; no street).
- [ ] Rebuild and run `npm run check:all`.
