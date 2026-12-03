# Logo Brief — Austin Managed Home Watch (austinmanaged.com)

You are Fable, orchestrating. You may spawn Opus subagents (medium reasoning)
for concept exploration. Goal: design the logo for Austin Managed Home Watch
and integrate the winning mark into this Astro site. The current site uses a
plain typeset wordmark; the owner wants a real logo.

Project: ~/code/austin-managed-homewatch. Node:
export PATH="$HOME/.local/node22/bin:$PATH" before npm commands.

## Brand facts
- Business: Austin Managed Home Watch. Brokered home watch: scheduled visual
  inspections of unoccupied homes (second homes, snowbirds, relocations,
  estates) across the Austin, TX area. Trust, vigilance, and care are the
  emotional core. Customers are affluent homeowners who are away.
- Site design: deep green "key cabinet" theme, serif display type, warm
  off-white. Read the site's actual design tokens (CSS variables, Tailwind
  config, src/config) and use the REAL palette and fonts; do not invent
  new brand colors.
- The header renders "Austin Managed" with "Home Watch" as the service line.
  The full consumer-facing name is "Austin Managed Home Watch".

## Process
1. Explore at least 4 genuinely distinct concepts as hand-coded SVG
   (vector, drawn with code — no AI raster images, no stock icons, no
   icon-font glyphs). Directions worth exploring (pick the strongest 4+,
   add your own): key + roofline; house silhouette with a keyhole;
   key tag carrying an "AM" monogram; a watchful arc/eye over a roofline
   (must read friendly, not surveillance-creepy); Texas-s subtle geographic
   cue only if it stays tasteful.
2. Judge each against: legibility at favicon size (16-32px for the mark),
   works in ONE color, works reversed on the deep green header, no
   real-estate clip-art cliches (no swoosh roofs, no generic house+checkmark
   stock look), timeless over trendy, distinct from local competitors
   (Watchwell, Oakspring, Hill Country Home Watch — do not imitate them).
   Run the Impeccable detector mindset: if it looks like generic AI slop,
   kill it.
3. Pick ONE winner and say why in the report. Refine it properly: consistent
   stroke weights, optical alignment, spacing clearspace rules.
4. Produce final assets:
   - Full lockup (mark + wordmark) in dark-on-light and light-on-dark.
   - Mark only (icon) version.
   - Single-color mono versions.
   - favicon.svg plus PNG favicons (16/32/180 apple-touch) regenerated.
   - public/logo.png updated (the schema/OG pipeline uses it; keep the
     build-og script consistent so a rebuild does not overwrite the new
     logo with the old typeset one — update the script if it generates it).
5. Integrate: header and footer use the new logo (SVG inline or img,
   matching how the site handles assets), schema logo path still valid,
   OG image unchanged unless the logo placement in it needs the new mark.
6. Rebuild; run the project's checks (build, links, schema, contrast,
   copy lint). Header must not break layout at mobile widths.
7. Render a concept sheet: one HTML/PNG sheet showing all concepts at
   large size + the winner at header size, favicon size, and reversed on
   green. Save screenshots under ~/code/austin-managed-homewatch/.reports/
   (logo-concepts.png and logo-winner.png at minimum).

## Constraints
- No changes to site copy or claims. Logo work only (plus the asset/build
  plumbing it requires).
- No em dashes in any visible text you add.
- Do not commit, push, or deploy. The parent agent presents to the owner
  and deploys after approval.

## Deliverable
LOGO-REPORT.md in repo root: the concepts (name + one-line idea each),
the scoring, the winner and why, the final asset list with paths, what
changed in the site, check results, and the screenshot paths. End your
final message with: "LOGO COMPLETE" plus the winner's concept name.
