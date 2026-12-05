# Report: checklist PDF (CHECKLIST-PDF-BRIEF)

Done 2026-12-05. The checklist lead magnet is now a real, downloadable PDF
served from the site, linked from both the confirmation email and the
checklist thank-you page.

## The PDF

- Path: `public/downloads/empty-house-checklist.pdf`, served at
  `https://austinmanaged.com/downloads/empty-house-checklist.pdf` and present
  in dist output at `downloads/empty-house-checklist.pdf`.
- 5 pages, US Letter, 34,352 bytes (34 KB).
- Pages 1-4: the full 55-item checklist from `src/data/checklist.ts`, grouped
  exactly as the data groups it (Exterior, Interior, Systems, Water, Security,
  Pool and exterior systems), every item with an empty checkbox, conditional
  items marked "(where present)", plus the Texas "why" notes the data carries.
  Page 4 ends with a notes section and the consult offer band. Page 5: the
  14-day countdown insert from `src/data/countdown.ts` (same source as guide
  G4, so they cannot drift).
- Identity: deep cabinet green band with the Gable Tag mark (drawn from the
  path data in `src/lib/logo.mjs`, keyhole knockout and brass ring intact,
  hanging from its string), stock paper tones, Besley display type and
  Atkinson Hyperlegible Next body (embedded subsets), brand colors read from
  the tokens in `src/styles/global.css`.
- Title band: what it is, who it is from, and austinmanaged.com. Footer on
  every page: "Austin Managed Home Watch - austinmanaged.com" with
  "Page N of 5" on the right.
- Hard rules verified: `pdftotext` extraction contains zero em dashes, and the
  copy makes no insurance, bonding, licensing, accreditation, guarantee,
  rating or review claims (the only mention of insurance is the countdown's
  "call your insurance agent" advice to the homeowner).

## How it is generated

- `scripts/build-checklist-pdf.mjs` (committed), run with `npm run build:pdf`.
  It renders with pdfkit + fontkit directly from the data files; the script
  fails if the rendered item count ever differs from `checklistItemCount`.
- Reproducible: the PDF CreationDate is pinned, so re-running the script is
  byte-identical until the data changes (verified: two runs, same sha256).
- Added to `prebuild`, so every `npm run build` regenerates the PDF before
  Astro copies `public/` into `dist/`. The site build cannot ship a stale PDF.
- The old `lead-magnet/austin-home-watch-checklist.pdf` (the previous output
  of this script, never linked anywhere) is removed; the public downloads file
  is now the single artifact.

## Thank-you page

`src/pages/thank-you/checklist.astro` now shows a prominent
"Download the checklist (PDF)" button directly under the lede (new optional
`download` prop on `ThankYou.astro`), and the lede and steps tell the reader
they can download it right there instead of waiting for the email.
`src/lib/links.ts` passes `/downloads/` file paths through the link registry;
`check:links` verifies the file exists in `dist/`.

## Confirmation email

`workers/forms/src/index.js` checklist confirmation now links to the PDF URL
instead of the checklist web page. Note: the worker must be redeployed
(`wrangler deploy` in `workers/forms/`) for the live email to pick this up.

## Checks

`npm run build` (76 pages) and `npm run check:all` (contrast, copy, links,
schema, similarity) all pass; `check:links` confirms the thank-you page link
resolves to the file in `dist/downloads/`.
