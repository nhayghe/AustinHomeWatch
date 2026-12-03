# Logo Report: Austin Managed Home Watch

Winner: **Gable Tag**. A key tag cut in the shape of a house; the punched
eyelet is the keyhole. Integrated in the header, footer, favicons, schema
logo and OG image. Nothing committed, pushed or deployed.

## Concepts

Six hand-coded SVG marks on a 64 x 64 grid. Sources: `docs/logo/concepts/`,
defined in `scripts/lib/logo-concepts.mjs`. All concept work was done by the
orchestrator directly; no subagents were used.

| # | Name | Idea |
|---|------|------|
| 1 | Gable Tag | A key tag cut in the shape of a house: the punched eyelet is the keyhole. |
| 2 | Roofline Key | A door key whose bow is a small gabled house. |
| 3 | AM Key Tag | The site's own hanging tag, eyelet and all, carrying an AM monogram. |
| 4 | Morning Watch | A watchful arc over a gable; the round attic window doubles as the pupil. |
| 5 | Keyhole A | A slab-serif A for Austin, standing like a gable; its counter and leg gap are one keyhole. |
| 6 | Cabinet Hook | One key hanging from the brass rail of the key cabinet. |

## Scoring

Scored 1 to 5 against the brief's criteria after rendering each at 208, 88,
32 and 16 pixels, two-color, reversed on cabinet green, and one-color.

| Concept | 16-32px | One color | Reversed | No cliche | Timeless | Fits site | Total |
|---|---|---|---|---|---|---|---|
| 1 Gable Tag | 5 | 5 | 5 | 4 | 5 | 5 | **29** |
| 5 Keyhole A | 5 | 5 | 5 | 4 | 5 | 3 | 27 |
| 3 AM Key Tag | 2 | 4 | 4 | 4 | 4 | 5 | 23 |
| 6 Cabinet Hook | 3 | 4 | 4 | 3 | 4 | 4 | 22 |
| 2 Roofline Key | 3 | 5 | 4 | 1 | 3 | 2 | 18 |
| 4 Morning Watch | 3 | 3 | 4 | 2 | 2 | 2 | 16 |

Why the others lost:

- **Roofline Key**: killed. A house-shaped key bow is the stock real-estate
  and locksmith mark; it would look bought, not made.
- **Morning Watch**: killed. The arc over a house reads as an insurance or
  smart-home icon (close to a wifi glyph), and the pupil window tips toward
  surveillance at small sizes. Generic.
- **AM Key Tag**: the most on-brand at large size, but the monogram turns to
  mush at 16px and "AM" also reads as a time of day.
- **Cabinet Hook**: true to the theme, but at favicon size it is just a key,
  and the thin rail and bits drop out at 16px.
- **Keyhole A**: strong runner-up. Clean at every size and ownable, but it
  says "Austin" and "key" without saying "home", and it has no tie to the
  tag language the whole site is built from.

Competitor check, stated plainly: I did not view the actual logos of
Watchwell, Oakspring or Hill Country Home Watch. Distinctness was judged
against what those names imply (a well or watch motif, an oak, hill
silhouettes). Gable Tag uses none of those. Worth a short visual comparison
by a person before sign-off.

## Winner and why

**Gable Tag** wins because it is the only concept that is three things in
one shape: a house, a key tag, and a keyhole.

- It comes from the site rather than being added to it. Every card on the
  site is an off-white tag with clipped top corners and a brass eyelet. The
  mark is that tag with the corner clips enlarged until the top becomes a
  roofline.
- The flat apex keeps it out of clip-art territory. A pointed gable plus a
  keyhole is a locksmith logo; the clipped-corner tag silhouette and the
  brass grommet are what make it this company's.
- It reads at 16px as a solid silhouette with one hole, in one color, and
  reversed. No thin strokes to lose.
- It says what the business does without an eye or a shield: we hold the key
  to your house.

Refinements made to the winner:

- Keyhole is a true knockout (`fill-rule: evenodd`), so the mark needs no
  background color and works on any ground.
- Brass ring redrawn as an open arc that stops short of the slot. In the
  first draft it ran behind the slot and butted into it.
- One ring weight (2.5 units) with an equal 2.5 unit gap to the keyhole head.
- Ring color follows the tag, not the page: brass-400 on a green tag,
  brass-600 on a stock tag. Both are existing tokens.
- A small cut for 16 to 24px: no ring, keyhole about 30% larger.
- One-color versions drop the ring (it would vanish into the tag).
- Lockup type is optically centered on y 33 of 64, one unit low, because the
  tag is bottom-heavy.
- Clear space: 12 units of the 64 grid (about the keyhole head diameter) on
  every side. Minimum mark size 16px; use the small cut under 24px.

Palette and fonts are the site's own tokens only: cabinet-800 `#1b3f36`,
stock-50 `#fbf8f2`, ink-900, ink-600, cabinet-200, brass-400, brass-600;
Besley 700 for the name, Atkinson Hyperlegible Next 600 for the service line.

## Final assets

Geometry lives in one place, `src/lib/logo.mjs`. Everything below is
generated from it by `scripts/build-logo.mjs`. Wordmark text is outlined, so
the SVGs need no fonts installed.

| File | What |
|---|---|
| `public/logo/lockup-color.svg` | Full lockup, dark on light |
| `public/logo/lockup-reversed.svg` | Full lockup, light on dark |
| `public/logo/lockup-mono-dark.svg`, `lockup-mono-light.svg` | Full lockup, one color |
| `public/logo/lockup-stacked-color.svg`, `-reversed.svg`, `-mono-dark.svg`, `-mono-light.svg` | Stacked lockup (name over service line) |
| `public/logo/mark-color.svg`, `mark-reversed.svg` | Mark only |
| `public/logo/mark-mono-dark.svg`, `mark-mono-light.svg` | Mark only, one color |
| `public/favicon.svg` | Small cut; green on light tabs, stock on dark tabs |
| `public/favicon-16.png`, `public/favicon-32.png` | PNG favicons (new files) |
| `public/apple-touch-icon.png` | 180px, stock tag on cabinet green |
| `public/logo.png` | 512px, two-color mark on stock; schema.org `logo` |
| `public/og-default.png` | Regenerated; see below |

All lockup and mark SVGs have transparent backgrounds. The reversed and
mono-light files are meant for dark grounds.

## What changed in the site

- `src/lib/logo.mjs` (new): mark geometry, colors, usage rules.
- `src/components/Logo.astro` (new): inline SVG mark, `currentColor` tag.
- `src/components/Header.astro`: mark added before the typeset wordmark. The
  wordmark text is unchanged and still live HTML text.
- `src/components/Footer.astro`: mark added before the footer wordmark.
- `src/components/BaseLayout.astro`: two `<link rel="icon">` lines for the
  16 and 32px PNGs.
- `scripts/build-logo.mjs` (new) and `package.json` `prebuild`: now
  `build-logo.mjs && build-og.mjs`.
- `scripts/build-og.mjs`: no longer generates `logo.png` or
  `apple-touch-icon.png` (that moved to `build-logo.mjs`, so a rebuild cannot
  bring back the old artwork). The OG image brand line now carries the mark
  at 44px before "Austin Managed", which shifts that one line of text 56px
  right; nothing else in the image moved.
- `scripts/build-logo-sheet.mjs`, `scripts/lib/logo-concepts.mjs` (new): the
  concept and winner sheets. Not part of the site build.
- `DESIGN.md`: one phrase in the header description now names the mark.
- Schema: `SITE.logo` is still `/logo.png`, 512 x 512. No schema code changed.
- No site copy or claims changed.

### Header layout changes you should know about

The mark adds about 40px to the wordmark, which caused collisions with the
Menu button and the nav. Fixed in `Header.astro`:

- "Home Watch" service line now hides below 544px (was 480px) and also
  between 1024 and 1199px, where the desktop nav needs the room.
- Below 400px the mark is 28px and the name 19px; below 360px, 24px and 16px.
- Between 1024 and 1199px: mark 28px, name 20px, nav link padding 0.5rem
  (was 0.7rem), and nav links no longer wrap. The nav was wrapping to two
  lines at 1024px when I first measured (with the mark in place, and by my
  arithmetic before it too); it is now one line.

Measured after the fix on `/` and `/book-a-consult/` at 320, 340, 359, 360,
375, 390, 400, 480, 544, 768, 1024 and 1200px: no horizontal scroll and at
least 12px between every header item. One residual: at exactly 320px the
name runs 0.6px past its box into that 12px gap. Not visible.

## Check results

Run after the final build (76 pages).

| Check | Result |
|---|---|
| `npm run build` | Passed, 76 pages |
| `check:contrast` | Passed, 31 pairs |
| `check:copy` | Passed |
| `check:links` | Passed, 77 pages, 70 in sitemap, 0 meta-length warnings |
| `check:schema` | Passed, 195 JSON-LD blocks |
| `check:similarity` | Passed |
| `check:lighthouse` | Not run (not part of `check:all`) |

The check run rewrote three existing files under `.reports/`
(`claims-review.txt`, `location-similarity.txt`, `meta-lengths.txt`); they
show as modified in git.

Not tested: the favicon in real browsers and on an iOS home screen (checked
only as rendered PNGs and in the sheet).

## Screenshots

- `.reports/logo-concepts.png`: all six concepts, large, reversed,
  one-color, 32 and 16px.
- `.reports/logo-winner.png`: winner mark, all lockups, one-color versions,
  header size, favicon sizes, clear space.
- `.reports/logo-header-widths.png`: the live header at 320, 390, 768, 1024
  and 1280px, and the footer.
- Sheet sources: `.reports/logo-concepts.html`, `.reports/logo-winner.html`
  (regenerate with `node scripts/build-logo-sheet.mjs`).
