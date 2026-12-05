# Brief: real checklist PDF for the checklist email

Owner decision (2026-12-04): the checklist confirmation email currently just
links to a web page, and the page it lands on pushes the form again. The
email must deliver an actual PDF of the checklist. Build the PDF.

## Source of truth
- src/data/checklist.ts is the checklist content (the 55-point inspection
  checklist the site advertises). Use its real items, grouped as the data
  groups them. Do NOT invent items, claims, prices, or guarantees.

## Deliverable
1. A designed, print-ready PDF generated from the checklist data, saved at
   public/downloads/empty-house-checklist.pdf (serves at
   https://austinmanaged.com/downloads/empty-house-checklist.pdf).
   - US Letter, clean print layout, generous margins.
   - Matches the site identity: deep cabinet green + warm stock paper tones,
     the serif display type, the Gable Tag logo mark (src/lib/logo.mjs /
     public assets), Austin Managed Home Watch name.
   - Title page header: what it is, who it is from, austinmanaged.com.
   - Every item gets an empty checkbox square so a homeowner can print it
     and tick items off by hand.
   - Footer on each page: "Austin Managed Home Watch - austinmanaged.com"
     plus page numbers.
   - Generate it with a reproducible script committed at
     scripts/build-checklist-pdf.mjs (HTML + headless Chromium print-to-PDF
     is fine; the runner has Chromium via Playwright). Re-running the script
     must regenerate the same PDF from the data file.
2. On the checklist thank-you page (src/pages/thank-you/checklist.astro),
   add a clear download link to the PDF ("Download the checklist (PDF)")
   so the on-site path delivers it too, not only the email.
3. npm run build + npm run check:all must pass. The PDF must be in dist
   output at downloads/empty-house-checklist.pdf.

## Hard rules
- No em dashes anywhere in the PDF text.
- No insurance, bonding, licensing, accreditation, guarantee, rating or
  review claims. The business is not insured or bonded and copy must not
  imply otherwise.
- Commit and push when done, with a short report in CHECKLIST-PDF-REPORT.md:
  page count, file size, how it was generated, and the thank-you page change.
