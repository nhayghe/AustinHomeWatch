# BRIEF — Austin Managed Home Watch website build

You are the ORCHESTRATOR (Fable). Plan and integrate; do not write the bulk of the code yourself.
Delegate page and code implementation to Opus subagents at MEDIUM reasoning effort, in parallel batches by pillar (see plan §10 phases). Review each subagent's output against the plan's quality gates (§9.4) before accepting it, and send failures back for fixes.

## Source of truth
`PLAN.md` in this project folder is the complete specification: every page, its target keywords, sections, word counts, schema, CRO rules, tone rules, and build phases. Follow it exactly. Where the plan says [PENDING] or lists a decision in §11, use the DECIDED values below and never invent claims.

## Decided (do not revisit, do not invent alternatives)
- Business: Austin Managed Home Watch (austinmanaged.com). Broker model: vetted local partners perform visits; Austin Managed owns brand, billing, client relationship.
- Pricing: $150/mo (1 visit), $250/mo (2 visits, "Most popular"), $350/mo (weekly). Add-ons "from $95".
- NOT insured, NOT bonded, NOT NHWA accredited. The site and any schema must contain ZERO insured/bonded/accredited claims, badges, or trust slots implying them. Empty trust slots render nothing.
- No business phone number yet: BUSINESS_PHONE config stays empty and all click-to-call UI hides when empty.
- No reviews exist: reviews page renders its honest empty state; no placeholder testimonials anywhere; no AggregateRating schema.
- No em dashes in any customer-facing copy. En dashes OK in numeric ranges.
- No fake stats, client counts, or years-in-business claims anywhere.

## Setup first
1. Run `/impeccable init` in this project (the Impeccable anti-slop design skill is installed globally on this machine) and use the Impeccable skill for all design work throughout the build. Its detector hooks are live; fix what they flag.
2. Init git in this folder; commit at each phase boundary with clear messages.
3. Create `CHECKPOINT.md` and keep it current: phases done, pages done/remaining, gate results, open flags. Update it before any pause and at every phase boundary.
4. Stack per plan §2: Astro + Tailwind, fully static, content collections for locations/audiences/guides, forms post to a configurable webhook (env var, test mode OK), GA4/GSC hooks via env config.

## Build order
Phase 0 foundation → Phase 1 launch core (26 pages) → Phase 2 complete the map (24 pages) → Phase 3 guides G7–G14, G17–G18 + Tier 3 location DATA files only (do not publish Tier 3 pages). Serve the built site on the LAN at http://192.168.10.200:8092 (check the port is free first) when Phase 1 is complete, and keep it serving through later phases.

## Quality gates (plan §9.4, enforce per phase)
Lighthouse mobile ≥90 performance / 100 SEO on sampled pages per template; zero orphan or broken internal links; schema validates; location pages pass the uniqueness bar (no two location pages >60% identical body text; run a similarity check and record the result in CHECKPOINT.md); forms tested in test mode; Impeccable detector findings addressed.

## Protected / forbidden
- Do not deploy anywhere public. LAN preview on this machine only. No DNS, no Dokploy, no Cloudflare changes.
- Do not buy, sign up for, or submit anything. No GBP creation (that is an ops task for the owner).
- No secrets exist in this folder; do not print or commit any credentials you encounter on this machine.
- Do not save keywords to OpenSEO or contact any external service besides package registries needed for the build (npm).

## Done means
All Phase 0–3 deliverables built, gates recorded in CHECKPOINT.md, site serving on the LAN preview port, and a `SUMMARY.md` in the project root: what was built, page inventory with URLs, gate results, open flags, and what the owner still has to do (GBP, phone number, booking tool choice, partner signing) before a public launch.
