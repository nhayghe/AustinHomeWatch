---
name: Austin Managed Home Watch
description: The key cabinet. You hand over a key, you get back proof.
colors:
  cabinet-900: "#14302a"
  cabinet-800: "#1b3f36"
  cabinet-700: "#24503f"
  cabinet-600: "#33664f"
  cabinet-500: "#4f7d69"
  cabinet-300: "#9db8ab"
  cabinet-200: "#bcd3c7"
  cabinet-100: "#dde9e2"
  cabinet-50: "#eef4f0"
  stock-50: "#fbf8f2"
  stock-100: "#f5f1e8"
  stock-200: "#ece6d8"
  stock-300: "#ddd4c1"
  stock-400: "#c4b89e"
  ink-900: "#1a2420"
  ink-700: "#33403a"
  ink-600: "#485650"
  ink-500: "#5b6862"
  ink-400: "#76817c"
  clay-700: "#9a4220"
  clay-600: "#b4532a"
  clay-500: "#c25f33"
  clay-300: "#eba582"
  clay-100: "#f6e1d4"
  brass-600: "#8e7240"
  brass-400: "#b9975b"
  brass-300: "#d8be8e"
typography:
  display:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.55rem + 5.1vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  h1:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(2.375rem, 1.55rem + 3.5vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  h2:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(1.875rem, 1.42rem + 1.9vw, 2.875rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.018em"
  h3:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(1.4375rem, 1.24rem + 0.85vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  h4:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.18rem + 0.3vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  tag-title:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.18rem + 0.3vw, 1.375rem)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  fig:
    fontFamily: "Besley, Georgia, serif"
    fontWeight: 650
    letterSpacing: "0"
    fontFeature: "'tnum' 1, 'lnum' 1"
  lead:
    fontFamily: "Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.14rem + 0.48vw, 1.4375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.08rem + 0.2vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  fine:
    fontFamily: "Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.005em"
rounded:
  flag: "2px"
  control: "3px"
spacing:
  gutter: "clamp(1.125rem, 4vw, 2.5rem)"
  section-y: "clamp(3.5rem, 2.4rem + 4.5vw, 7rem)"
  section-y-tight: "clamp(2.5rem, 1.9rem + 2.5vw, 4.25rem)"
  section-head: "clamp(1.75rem, 1.3rem + 1.8vw, 3rem)"
  rail-gap-x: "1rem"
  rail-gap-y: "1.75rem"
  tag-pad: "1.25rem"
  field-gap: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.clay-600}"
    textColor: "{colors.stock-50}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.35rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.clay-700}"
    textColor: "{colors.stock-50}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-900}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.35rem"
    height: "3rem"
  button-secondary-hover:
    backgroundColor: "{colors.ink-900}"
    textColor: "{colors.stock-100}"
  button-secondary-on-green:
    backgroundColor: "transparent"
    textColor: "{colors.stock-100}"
  button-secondary-on-green-hover:
    backgroundColor: "{colors.stock-100}"
    textColor: "{colors.cabinet-800}"
  button-lg:
    padding: "0.85rem 1.6rem"
    height: "3.5rem"
  tag-stock:
    backgroundColor: "{colors.stock-50}"
    textColor: "{colors.ink-900}"
    padding: "0 1.25rem 1.25rem"
  tag-outline:
    backgroundColor: "{colors.stock-50}"
    textColor: "{colors.ink-900}"
    padding: "0 1.25rem 1.25rem"
  tag-green:
    backgroundColor: "{colors.cabinet-800}"
    textColor: "{colors.stock-100}"
    padding: "0 1.25rem 1.25rem"
  plan-flag:
    backgroundColor: "{colors.clay-600}"
    textColor: "{colors.stock-50}"
    typography: "{typography.fine}"
    rounded: "{rounded.flag}"
    padding: "0.15rem 0.55rem"
  input:
    backgroundColor: "{colors.stock-50}"
    textColor: "{colors.ink-900}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.85rem"
    height: "3rem"
  choice:
    backgroundColor: "{colors.stock-50}"
    textColor: "{colors.ink-900}"
    typography: "{typography.meta}"
    rounded: "{rounded.control}"
    padding: "0.35rem 0.9rem 0.35rem 0.7rem"
    height: "2.75rem"
  report-flag:
    backgroundColor: "{colors.clay-100}"
    textColor: "{colors.clay-700}"
    rounded: "{rounded.control}"
    padding: "1rem 1.1rem"
---

# Design System: Austin Managed Home Watch

## Overview

**Creative North Star: "The Key Cabinet"**

The site is the cabinet a key gets hung in when it is handed over. Deep enamel green covers whole regions the way a painted steel cabinet does. Everything the visitor can pick (a plan, a city, a kind of owner, the sample visit) hangs from a hairline brass rail on an off-white paper tag with clipped top corners and a punched eyelet. What comes back for the key is the visit report, so the report and the checklist are drawn as real documents in live text, never as pictures of documents.

The mood is calm, plain and exact. The page is dense where a form would be dense (the report, the checklist tally, the plan tags) and open everywhere else, with one long reading measure and generous section spacing. Green is a ground, never an accent. Terracotta clay is rare enough that it always means "this one": the action to take, the flagged finding, the popular plan. Brass is hardware only.

There is no photography. The frames inside the sample report hold authored line drawings labelled "Sample", to be replaced by real visit photos from the owner. The only raster that ships is `public/og-default.png`, rendered at build time from an authored SVG by `scripts/build-og.mjs` (text outlined with fontkit from the self-hosted font files, rasterized with sharp; no image generation, no network).

**Key Characteristics:**
- Green fields own whole regions: hero, checklist and audience sections, CTA bands, header, footer.
- Warm off-white stock in three depths is the reading ground and the tag paper.
- The tag (clipped top corners, punched eyelet, cord, hook, rail) is the component language.
- Besley for headings, tag lettering and every figure; Atkinson Hyperlegible Next for everything read as prose or UI.
- Depth comes from one soft two-layer drop shadow under tags. Everything else is flat and ruled.
- Motion is physical: tags swing on the eyelet and the hero tag settles once. Nothing fades in.

## Colors

A committed two-ground palette: enamel green and paper stock at page scale, green-tinted ink for text, terracotta clay for the single live thing, brass for hardware.

### Primary
- **Cabinet Enamel** (cabinet-800): the field. Hero, green sections, CTA bands, the sticky header, the green tag. On stock it is also the link color and the focus ring.
- **Cabinet Deep** (cabinet-900): the footer ground (`tone-deep`).
- **Cabinet Raised and Rules** (cabinet-700, cabinet-600, cabinet-500): raised green surfaces, rules on green (600, strong 500), link underline on stock (500), and the tick and list icons on paper (600).
- **Cabinet Mist** (cabinet-200, cabinet-300, cabinet-100, cabinet-50): secondary and fine text on green (200) and the cord on green; the lightest steps are pale green tints on stock.

### Secondary
- **Terracotta Clay** (clay-600): the primary button, the "Most popular" plan flag, the current-city map marker, the GPS mark on the report, the text caret. Hover is clay-700.
- **Clay Text** (clay-700): flag text and form errors on stock. On green the same role is clay-300.
- **Clay Tint** (clay-100, border clay-500 or clay-600): the ground of a flagged report item and the form error summary.

### Tertiary
- **Brass Hardware** (brass-400): eyelet rings on green, hook rails and hooks on green, the header's bottom rail, the mobile action bar's top rail.
- **Brass on Stock** (brass-600): the same hardware on stock grounds, where the lighter brass would vanish.
- **Brass Light** (brass-300): the focus ring and link underline on green, and the text selection ground.

### Neutral
- **Tag Paper** (stock-50): tag bodies, form fields, the `tone-paper` ground.
- **Reading Ground** (stock-100): the default page ground (`tone-stock`).
- **Deep Stock** (stock-200): the `tone-stock-deep` band (FAQ on the home page).
- **Stock Rules** (stock-300, stock-400): hairline rules on stock (300, strong 400) and the hairline edge of the outline tag (400).
- **Cabinet Ink** (ink-900): body text. A near-black tinted toward the green.
- **Ink steps** (ink-700, ink-600, ink-500, ink-400): the punched eyelet hole and field hover border (700), secondary text and the cord on stock (600), fine print and placeholders (500), form field borders (400).

### Named Rules
**The One Live Thing Rule.** One clay action per viewport: a single `.btn-primary`. The sticky header's book button is an outline button for this reason, and the mobile action bar tucks away while an in-page primary button or a lead form is on screen. Clay otherwise appears only as a mark of state (a flagged finding, the popular plan, the current city), never on headings and never as decoration.

**The Field Rule.** Green is a ground, not an accent. Every region declares its ground with a tone (`stock`, `paper`, `stock-deep`, `green`, `deep`) and components read the semantic roles for that ground (text, muted, fine, rule, strong rule, link, accent, focus, rail, cord, tag shadow), so one component works on both. Secondary text on green is tinted from the field (cabinet-200), never gray.

**The Hardware Rule.** Brass is for eyelets, hooks, rails and focus rings. It is not a text color.

**The Verified Pair Rule.** Every foreground and ground pairing in use is listed at the top of `src/styles/global.css` and enforced by `scripts/check-contrast.mjs` (4.5:1 for text, 3:1 for field borders, focus rings and hardware). A new pairing is added to that list before it ships.

## Typography

**Display Font:** Besley (variable, self-hosted; fallback Georgia, serif)
**Body Font:** Atkinson Hyperlegible Next (variable, self-hosted; fallback Arial, sans-serif)

**Character:** A sturdy Clarendon-lineage slab does the lettering a tag or a printed form would carry, and a high-legibility humanist sans does the reading. The pairing is practical, a little old-fashioned, and easy on eyes aged 45 to 70.

### Hierarchy
- **Display** (600, fluid up to 6rem, line-height 1, tracking -0.03em): a utility for the largest statements. The home hero H1 uses its own step between h1 and display (fluid 2.5rem to 5rem, line-height 1.02).
- **Headline** (h1 600, fluid 2.375 to 4.25rem, 1.04; h2 600, fluid 1.875 to 2.875rem, 1.1): one H1 per page; H2s are section questions. Balanced wrapping.
- **Title** (h3 600, fluid 1.4375 to 1.875rem, 1.2; h4 600, fluid 1.25 to 1.375rem, 1.3; tag title 650, 1.12): group names, FAQ questions, plan names, tag lettering. Tag titles scale with tag size (1.0625rem on small, h4 on medium, h3 on large).
- **Body** (400, fluid 1.125 to 1.1875rem, 1.6): never below 18px. Reading measure 68ch. Lead paragraphs step up to fluid 1.25 to 1.4375rem at 1.5.
- **Label** (700, 1rem, tracking 0.005em, sentence case): buttons, field labels, flags. Meta text is 1rem regular; fine print is 0.875rem in the fine color. Bold is 700.

### Named Rules
**The Figures Rule.** Prices, times, tallies and counts are tag lettering: Besley, tabular and lining, zero tracking (the `fig` utility). Numerals inside running body copy stay in Atkinson with tabular figures (`tnum`).

**The Sentence Case Rule.** No uppercase and no tracked-out labels anywhere. Emphasis comes from weight and from the serif, not from case.

## Layout

Full-bleed bands, each with a declared ground, hold a centered wrap of 78rem (52rem for reading pages) with a fluid side gutter (1.125rem to 2.5rem). Section padding is fluid (3.5rem to 7rem, tight 2.5rem to 4.25rem). A section head is capped at 46rem with a muted lead intro, and sits a fluid 1.75rem to 3rem above its content.

Two-column compositions are asymmetric and switch on at 60rem: 7fr/5fr for the hero and the section under it, 5fr/6fr for text beside the sample report (the text column is sticky), 4fr/7fr for text beside the map. Below that everything is one column. Token breakpoints are 30rem, 48rem, 64rem and 80rem; components also use 40rem (two-column forms) and 56rem (steps go horizontal).

The hero tag hangs from a rail at the top right and overhangs the hero's bottom edge by a fluid 9rem to 22rem, so the next section begins on the report. On phones the tag hangs below the CTAs at nearly full width and nearly plumb (-0.3deg), and buttons go full width under 30rem.

Tags on a rail either flow (sized by content, wrapping, each row drawing its own rail) or sit in an auto-fit grid (minimum column 13rem to 17.5rem) that stacks on phones. Rail gaps are 1rem by 1.75rem (tight 0.75 by 1.25, loose 1.5 by 2.5). Tap targets are at least 2.75rem; buttons and fields are 3rem, large buttons 3.5rem. Grounds follow content; green and stock do not alternate mechanically.

**The Rail Rule.** Two adjacent sections on the same family of ground are divided by a 1px hook-rail hairline in brass, automatically. Rules inside components are 1px in the rule color, 1.5px in ink for the head of a form-like sheet.

## Elevation & Depth

Flat by default. Regions are separated by ground changes and hairlines. The one elevated object is the tag, which casts a soft two-layer drop shadow as if hanging a few millimetres off the cabinet wall. Because the tag shape is clipped, the shadow is a filter on an unclipped wrapper, not a box shadow. The shadow belongs to the ground: lighter on stock, deeper on green.

### Shadow Vocabulary
- **Tag on stock** (`filter: drop-shadow(0 1px 1px rgb(26 36 32 / 0.12)) drop-shadow(0 6px 10px rgb(26 36 32 / 0.12))`): any tag on a stock ground.
- **Tag on green** (`filter: drop-shadow(0 1px 1px rgb(6 18 15 / 0.35)) drop-shadow(0 10px 14px rgb(6 18 15 / 0.38))`): any tag on a green ground.
- **Eyelet hole** (`box-shadow: inset 0 1px 1.5px rgb(14 36 31 / 0.6)` on an ink-700 disc): the punched hole of an outline tag.
- **Selected choice** (`box-shadow: inset 0 0 0 1px` in cabinet-800): thickens the border of a checked radio or checkbox chip.

### Named Rules
**The Hanging Things Only Rule.** Only tags cast shadows. Buttons, fields, report panels, bands and the header are flat.

## Shapes

Square and exact. Controls and panels take a barely softened 3px corner; small flags and stamps 2px. Circles are reserved for hardware and sequence: eyelets, step numbers, timeline dots, radio inputs.

The signature silhouette is the tag: a six-point polygon with both top corners clipped at 45 degrees (9px small, 14px medium, 22px large) and a hole punched through the paper on the centre line, ringed in brass. On a green field the paper carries itself. On stock the silhouette has to do the work, so the outline tag deepens the clip (13px, 20px, 30px), draws a 1px stock-400 hairline edge, uses the darker brass ring, and shows a dark hole inside the ring. A hanging tag adds a 1.5px cord from the rail to the eyelet and a small J-shaped hook (12 by 14px, 2px round stroke) that is always visible on the rail.

Icons are one authored set: 1.75 stroke on a 24 grid, round caps and joins, current color. There is deliberately no shield or badge icon.

## Components

### Buttons
Plain, sturdy and flat, in sentence case.
- **Shape:** 3px corners, 2px border, 3rem minimum height (3.5rem large), padding 0.7rem 1.35rem (large 0.85rem 1.6rem), Atkinson 700 at 1rem.
- **Primary:** clay-600 ground with stock-50 text. One per viewport.
- **Secondary:** transparent with a 2px border and text in the ground's text color; on hover it fills with the text color and the label takes the ground color. Works unchanged on green and stock.
- **Hover / Focus / Active:** color transitions at 180ms ease-out-quart; active nudges down 1px; focus is a 3px ring offset 3px (cabinet-800 on stock, brass-300 on green). Disabled drops to 0.55 opacity.
- **Arrow link:** the quiet tertiary action. Bold text link with a trailing arrow that slides 3px on hover, 2.75rem tall.

### Tags
The component language. Paper or green, three sizes, static or hanging, optionally a link.
- **Tones:** stock (paper on green), outline (paper on stock), green (green on stock).
- **Structure:** eyelet at top centre, content below it with side padding 0.9rem, 1.25rem or fluid 1.25 to 2rem by size.
- **Lettering:** a Besley title and a fine muted meta line.
- **Motion:** a hanging or linked tag swings on its eyelet by a few degrees on pointer hover and keyboard focus (4, 2.5 or 1.2 degrees, smaller for larger tags) over 0.55s, and returns on a damped spring over 1.3s. The hero tag settles once on load (1.9s, from 6 degrees). Hover swing applies only where a real pointer hovers. Reduced motion: static at the resting tilt.
- **Resting tilt:** tags in a flowing rail rest at slightly different angles (-1.2, 0.8, -0.4, 1.4 degrees); tags in a grid hang plumb.
- **Focus:** a linked tag shows the focus ring around the whole tag shape, offset 4px.

### Hook Rail
A 1px brass hairline that tags hang from. Each tag draws its own segment and overlaps its neighbours, so every wrapped row has a rail. A standalone hanging tag draws a 5rem stub. The same hairline is the header's bottom edge and the section divider.

### Report Sheet
The sample visit report and the checklist summary share one form grammar on tag paper: a head ruled off beneath, definition rows with fine muted labels and Besley values, group rows with a right-aligned n/n tally in figures, ticked items separated by hairlines, and a clay-tinted panel for the one flagged item with its timed follow-up steps. The report is always marked as a sample with a small ruled stamp, and its photo frames hold labelled line drawings. The checklist summary is a large hanging tag that does not swing.

### Plan Tags
The three plans hang from a grid rail. Each carries the plan name in Besley, the price as a large figure with "a month" beside it, and the visit cadence. The popular plan carries a small solid clay flag and, in the full variant, is the large tag with the only clay button; the other plans use secondary buttons. The full variant hangs on its own green board.

### Inputs / Fields
- **Style:** stock-50 ground, 1.5px ink-400 border, 3px corners, 3rem minimum height, body-size text, bold label above, fine muted hint.
- **Hover / Focus:** border darkens to ink-700 on hover; focus adds the 3px ring at 1px offset and an ink-900 border.
- **Choices:** radio and checkbox options are bordered chips 2.75rem tall; the checked chip takes a cabinet-800 border thickened by an inset line.
- **Error:** 2px clay-600 border with a bold clay message that names the problem; a clay-tinted summary panel lists errors with links. Success is a paper panel with a 1.5px cabinet-800 border and a Besley title.

### Navigation
A sticky cabinet-green header (4.25rem tall) with a brass rail along its bottom edge, the Gable Tag mark (src/lib/logo.mjs) beside a typeset Besley wordmark, sans nav links with a brass underline on the current page, and an outline book button. On phones the nav becomes a full-width panel under the header and a fixed bottom action bar carries the primary button, tucking away when an in-page primary action is visible.

### Steps and FAQ
Real sequences are numbered: a Besley numeral in a 3.25rem brass-ringed circle, joined to the next by a 1px rail (vertical on phones, horizontal from 56rem). FAQ items are native disclosure rows between strong hairlines, with an h4-size Besley question and a brass chevron that rotates over 300ms.

## Do's and Don'ts

### Do:
- **Do** declare a ground on every region and read the semantic roles, so the same component works on green and on stock.
- **Do** keep one clay button in any viewport, and use clay otherwise only to mark a state: flagged, popular, current.
- **Do** set every price, time, tally and count in Besley tabular figures, and keep numerals in running copy in Atkinson with tabular figures.
- **Do** use the outline tag on stock (deeper clip, hairline edge, dark punched hole, darker brass ring) and the stock tag on green.
- **Do** draw a visible hook wherever a tag meets a rail, and let tags vary in size and content with what they carry.
- **Do** keep body text at 18px or larger, measures near 68ch, and tap targets at 2.75rem or more.
- **Do** add any new color pairing to the verified list and pass the contrast check before shipping.
- **Do** label every sample artifact as a sample, and give every shipping raster a recorded source (today: `og-default.png` from `scripts/build-og.mjs`).

### Don't:
- **Don't** use green as an accent color on small elements; it owns regions.
- **Don't** set gray text on green; tint from the field (cabinet-200).
- **Don't** use brass for text.
- **Don't** put shadows on anything that is not a hanging tag, and never a hard offset shadow.
- **Don't** fade or slide content in on scroll. The only authored motion is the swing and the settle, and both stop under reduced motion.
- **Don't** add stock photos, placeholder images or generated illustrations. Visuals are the authored components.
- **Don't** set a small label above a heading, uppercase or track out any text, or use emoji or unicode glyphs as icons.
- **Don't** build a section as a row of identical icon, heading and text cards, nest cards, or put a one-sided accent border on a box.
- **Don't** use decorative gradients, glass or glow. The cabinet is painted steel and paper.
- **Don't** add a shield or badge icon, or any mark that implies insurance, bonding or accreditation.
