#!/usr/bin/env node
/**
 * build:pdf: generates the checklist lead magnet (PLAN 7.4, CHECKLIST-PDF-BRIEF)
 *
 *   npm run build:pdf   (also runs in prebuild, so dist/ never drifts)
 *
 * Output: public/downloads/empty-house-checklist.pdf, served at
 * /downloads/empty-house-checklist.pdf. The checklist confirmation email
 * (workers/forms) and the checklist thank-you page both point here.
 *
 * Reproducible: CreationDate is pinned and all content comes from the data
 * files below, so re-running writes a byte-identical PDF until the data
 * changes. Content sources, shared with the site so they never drift:
 *   - src/data/checklist.ts  (the /home-watch/whats-included/ checklist)
 *   - src/data/countdown.ts  (the 14-day countdown insert, reused by guide G4)
 *   - src/data/plans.ts, src/data/site.ts (price range, CTA, domain)
 * Colors are read from the tokens in src/styles/global.css.
 *
 * Fonts: Besley and Atkinson Hyperlegible Next from the installed fontsource
 * packages. They ship as variable WOFF2; fontkit instances the weights we
 * need and pdfkit embeds a subset. If that fails for any reason, the script
 * falls back to the standard PDF fonts (Times-Bold / Helvetica) and says so.
 *
 * Node 22.18+ loads the .ts data files directly (type stripping).
 */
import { createWriteStream, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import * as fontkit from 'fontkit';
import { MARK_BODY, MARK_RING, MARK_RING_WIDTH } from '../src/lib/logo.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const OUT_DIR = join(ROOT, 'public/downloads');
const OUT = join(OUT_DIR, 'empty-house-checklist.pdf');

const { checklistGroups, checklistItemCount } = await import(join(ROOT, 'src/data/checklist.ts'));
const { countdown, countdownSeasonal, COUNTDOWN_TITLE, COUNTDOWN_INTRO } = await import(join(ROOT, 'src/data/countdown.ts'));
const { priceRangeLabel } = await import(join(ROOT, 'src/data/plans.ts'));
const { SITE, ROUTES, CTA, HOME_WATCH_DEFINITION } = await import(join(ROOT, 'src/data/site.ts'));

// ---------------------------------------------------------------- colors
const css = readFileSync(join(ROOT, 'src/styles/global.css'), 'utf8');
const token = (name) => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`Color token --color-${name} not found in global.css`);
  return m[1];
};
const C = {
  green: token('cabinet-800'),
  greenDeep: token('cabinet-900'),
  green600: token('cabinet-600'),
  green200: token('cabinet-200'),
  green100: token('cabinet-100'),
  paper: token('stock-50'),
  stock: token('stock-100'),
  stock200: token('stock-200'),
  stock300: token('stock-300'),
  stock400: token('stock-400'),
  ink: token('ink-900'),
  ink700: token('ink-700'),
  ink600: token('ink-600'),
  ink500: token('ink-500'),
  clay: token('clay-700'),
  brass: token('brass-400'),
  brass600: token('brass-600'),
};

// ---------------------------------------------------------------- doc + fonts
const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 54, bottom: 64, left: 54, right: 54 },
  bufferPages: true,
  autoFirstPage: true,
  lang: 'en-US',
  displayTitle: true,
  info: {
    // Pinned so re-running the script is byte-identical until the data changes.
    CreationDate: new Date(Date.UTC(2026, 11, 4)),
    Title: 'The Austin Home Watch Checklist',
    Author: SITE.name,
    Subject: `The ${checklistItemCount}-item home watch checklist, plus ${COUNTDOWN_TITLE}`,
    Keywords: 'home watch checklist, Austin, Texas, vacant home, second home',
  },
});

const F = { display: 'Times-Bold', body: 'Helvetica', bold: 'Helvetica-Bold' };
let fontNote = 'standard PDF fonts (fallback)';
try {
  const besleyFile = require.resolve('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2');
  const atkinsonFile = require.resolve(
    '@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
  );
  // pdfkit dedupes fonts by PostScript name, and every instance of a variable
  // font shares one; give each instance its own name so the weights survive.
  const instance = (file, wght, psName) => {
    const font = fontkit.openSync(file).getVariation({ wght });
    Object.defineProperty(font, 'postscriptName', { value: psName });
    return font;
  };
  doc.registerFont('display', instance(besleyFile, 650, 'Besley-SemiBold'));
  doc.registerFont('body', instance(atkinsonFile, 400, 'AtkinsonHyperlegibleNext-Regular'));
  doc.registerFont('bold', instance(atkinsonFile, 700, 'AtkinsonHyperlegibleNext-Bold'));
  doc.font('display').font('body').font('bold');
  F.display = 'display';
  F.body = 'body';
  F.bold = 'bold';
  fontNote = 'Besley + Atkinson Hyperlegible Next (embedded subsets)';
} catch (err) {
  console.warn(`build:pdf: could not embed brand fonts (${err.message}); using standard PDF fonts.`);
}

const PAGE_W = doc.page.width;
const PAGE_H = doc.page.height;
const M = doc.page.margins;
const CONTENT_W = PAGE_W - M.left - M.right;
const BOTTOM = PAGE_H - M.bottom;

const text = (str, x, y, opts = {}) => {
  const { font = F.body, size = 10.5, color = C.ink, ...rest } = opts;
  doc.font(font).fontSize(size).fillColor(color).text(str, x, y, { lineGap: 2, ...rest });
  return doc.y;
};
const height = (str, width, { font = F.body, size = 10.5, ...rest } = {}) =>
  doc.font(font).fontSize(size).heightOfString(str, { width, lineGap: 2, ...rest });

/**
 * The Gable Tag mark (src/lib/logo.mjs) scaled to `w` points wide.
 * The keyhole is a true knockout, so whatever is under the mark shows through.
 */
function drawMark(x, y, w, { fg, ring = null }) {
  const s = w / 64;
  doc.save();
  doc.translate(x, y).scale(s);
  doc.path(MARK_BODY).fill(fg, 'even-odd');
  if (ring) doc.path(MARK_RING).lineWidth(MARK_RING_WIDTH).stroke(ring);
  doc.restore();
}

function checkbox(x, y, size = 9) {
  doc.lineWidth(0.9).rect(x, y, size, size).stroke(C.ink600);
}

function runningHeader() {
  text('The Austin Home Watch Checklist', M.left, 30, { font: F.bold, size: 8.5, color: C.ink500 });
  doc.moveTo(M.left, 44).lineTo(PAGE_W - M.right, 44).lineWidth(0.5).stroke(C.stock400);
  doc.y = M.top + 4;
}

function ensure(space) {
  if (doc.y + space > BOTTOM) {
    doc.addPage();
    runningHeader();
  }
}

// ---------------------------------------------------------------- page 1 band
const BAND_H = 212;
doc.rect(0, 0, PAGE_W, BAND_H).fill(C.green);
doc.moveTo(0, BAND_H).lineTo(PAGE_W, BAND_H).lineWidth(2).stroke(C.brass);

// The Gable Tag mark hangs from a string; the string shows through the
// knocked-out keyhole. On the 64 grid at MARK_W/64 scale, the tag body spans
// y 5-59 and the keyhole head centers at (32, 29).
const MARK_W = 128;
const markX = PAGE_W - M.right - MARK_W + 12;
const markY = 22;
const markS = MARK_W / 64;
doc.moveTo(markX + 32 * markS, 0).lineTo(markX + 32 * markS, markY + 29 * markS).lineWidth(0.8).stroke(C.green200);
drawMark(markX, markY, MARK_W, { fg: C.paper, ring: C.brass });
text(`${checklistItemCount} checks on every visit`, markX, markY + 59 * markS + 10, { font: F.bold, size: 10, color: C.green200, width: MARK_W, align: 'center' });

const bandTextW = markX - M.left - 24;
text(`${SITE.name}  |  ${SITE.domain}`, M.left, 46, { font: F.bold, size: 9.5, color: C.green200, width: bandTextW });
text('The Austin Home Watch Checklist', M.left, 66, { font: F.display, size: 30, color: C.paper, width: bandTextW, lineGap: -7 });
text(
  `The ${checklistItemCount} checks a home watch visit runs, inside and out, with the Texas reason behind the riskiest ones.`,
  M.left,
  doc.y + 10,
  { size: 11.5, color: C.green100, width: bandTextW },
);

// ---------------------------------------------------------------- intro
doc.y = BAND_H + 26;
text('How to use this list', M.left, doc.y, { font: F.display, size: 15, color: C.ink });
const intro = [
  `Home watch is ${HOME_WATCH_DEFINITION}. This is the same list we run on every visit, in the order we walk a house: outside first, then every room, the systems, the water, security, and anything outdoors like a pool or a well.`,
  'Mark each item as you go: clear, flagged, or not at this house. Photograph the thermostat and the water heater pan every time, and anything that looks wrong. Write the date and the time you arrived and left at the top.',
];
for (const p of intro) text(p, M.left, doc.y + 6, { size: 10.5, color: C.ink700, width: CONTENT_W });

const visitLine = 'Date ____________    Arrived ________    Left ________    Checked by ______________________';
text(visitLine, M.left, doc.y + 12, { font: F.bold, size: 9.5, color: C.ink600, width: CONTENT_W });
doc.y += 14;

// ---------------------------------------------------------------- groups
const LABEL_X = M.left + 18;
const LABEL_W = CONTENT_W - 18;
let n = 0;
for (const group of checklistGroups) {
  // Keep the group head with at least its first item.
  const first = group.items[0];
  const firstH = height(first.label, LABEL_W) + (first.why ? height(first.why, LABEL_W, { size: 9 }) + 2 : 0);
  ensure(60 + firstH);
  const headY = doc.y + 10;
  text(group.title, M.left, headY, { font: F.display, size: 16, color: C.ink, width: CONTENT_W - 80 });
  text(`${group.items.length} items`, PAGE_W - M.right - 80, headY + 4, { font: F.bold, size: 9, color: C.ink500, width: 80, align: 'right' });
  doc.y = headY + 25;
  text(group.summary, M.left, doc.y, { size: 9.5, color: C.ink600, width: CONTENT_W });
  doc.y += 4;
  doc.moveTo(M.left, doc.y).lineTo(PAGE_W - M.right, doc.y).lineWidth(1.2).stroke(C.ink);
  doc.y += 8;

  for (const item of group.items) {
    n += 1;
    const label = item.conditional ? `${item.label} (where present)` : item.label;
    const whyText = item.why ? `Why it matters in Texas: ${item.why}` : null;
    const h = height(label, LABEL_W) + (whyText ? height(whyText, LABEL_W, { size: 9 }) + 2 : 0);
    ensure(h + 8);
    const y = doc.y;
    checkbox(M.left + 1, y + 2.5);
    text(label, LABEL_X, y, { size: 10.5, color: C.ink, width: LABEL_W });
    if (whyText) {
      doc.y += 1;
      doc.font(F.bold).fontSize(9).fillColor(C.green600).text('Why it matters in Texas: ', LABEL_X, doc.y, { continued: true, width: LABEL_W, lineGap: 2 });
      doc.font(F.body).fillColor(C.ink600).text(item.why, { lineGap: 2 });
    }
    doc.y += 6;
    doc.moveTo(LABEL_X, doc.y - 3).lineTo(PAGE_W - M.right, doc.y - 3).lineWidth(0.4).stroke(C.stock300);
  }
  doc.y += 6;
}
if (n !== checklistItemCount) throw new Error(`Rendered ${n} items, expected ${checklistItemCount}`);

// ---------------------------------------------------------------- notes + offer
const notesH = 120;
ensure(notesH + 120);
doc.y += 8;
text('Notes for this visit', M.left, doc.y, { font: F.display, size: 13, color: C.ink });
let ly = doc.y + 8;
for (let i = 0; i < 4; i += 1) {
  doc.moveTo(M.left, ly + 18).lineTo(PAGE_W - M.right, ly + 18).lineWidth(0.5).stroke(C.stock400);
  ly += 22;
}
doc.y = ly + 18;

const offerTitle = 'Rather have it done for you?';
const offerBody = `Austin Managed Home Watch runs this checklist on a schedule and sends a timestamped, GPS-verified photo report to your phone and email after every visit. Plans run ${priceRangeLabel}. ${CTA.primary} at ${SITE.domain}${ROUTES.book}`;
const offerH = 24 + height(offerTitle, CONTENT_W - 36, { font: F.display, size: 14 }) + height(offerBody, CONTENT_W - 36, { size: 10 });
ensure(offerH + 4);
const oy = doc.y;
doc.rect(M.left, oy, CONTENT_W, offerH).fill(C.green);
text(offerTitle, M.left + 18, oy + 12, { font: F.display, size: 14, color: C.paper, width: CONTENT_W - 36 });
text(offerBody, M.left + 18, doc.y + 3, { size: 10, color: C.green100, width: CONTENT_W - 36 });

// ---------------------------------------------------------------- countdown insert (one page)
doc.addPage();
const CB_TITLE = { font: F.display, size: 20, lineGap: -4 };
const CB_H = Math.ceil(
  48 + height(COUNTDOWN_TITLE, CONTENT_W, CB_TITLE) + 6 + height(COUNTDOWN_INTRO, CONTENT_W, { size: 10 }) + 22,
);
doc.rect(0, 0, PAGE_W, CB_H).fill(C.green);
doc.moveTo(0, CB_H).lineTo(PAGE_W, CB_H).lineWidth(2).stroke(C.brass);
text(COUNTDOWN_TITLE, M.left, 48, { ...CB_TITLE, color: C.paper, width: CONTENT_W });
text(COUNTDOWN_INTRO, M.left, doc.y + 6, { size: 10, color: C.green100, width: CONTENT_W });

const GAP = 22;
const COL_W = (CONTENT_W - GAP) / 2;
const TASK_X = 14;
const TASK_SIZE = 8.75;
const cellHeight = (step) =>
  14 +
  height(step.title, COL_W, { font: F.display, size: 12.5 }) +
  6 +
  step.tasks.reduce((sum, t) => sum + height(t, COL_W - TASK_X, { size: TASK_SIZE }) + 4, 0);

let cy = CB_H + 18;
for (let i = 0; i < countdown.length; i += 2) {
  const row = countdown.slice(i, i + 2);
  const rowH = Math.max(...row.map(cellHeight));
  row.forEach((step, j) => {
    const x = M.left + j * (COL_W + GAP);
    doc.moveTo(x, cy).lineTo(x + COL_W, cy).lineWidth(1.2).stroke(C.ink);
    text(step.when, x, cy + 6, { font: F.bold, size: 9, color: C.brass600, width: COL_W });
    text(step.title, x, doc.y, { font: F.display, size: 12.5, color: C.ink, width: COL_W });
    let ty = doc.y + 5;
    for (const t of step.tasks) {
      doc.lineWidth(0.8).rect(x + 1, ty + 2, 7, 7).stroke(C.ink600);
      text(t, x + TASK_X, ty, { size: TASK_SIZE, color: C.ink700, width: COL_W - TASK_X });
      ty = doc.y + 4;
    }
  });
  cy += rowH + 8;
}

const seasonalH = 18 + countdownSeasonal.reduce((s, x) => s + height(`${x.season}: ${x.note}`, CONTENT_W - 28, { size: 9.5 }) + 5, 0);
if (cy + seasonalH > PAGE_H - 58) {
  console.error(`countdown overflow: ends at ${Math.round(cy + seasonalH)}pt, limit ${PAGE_H - 58}pt`);
  throw new Error('The 14-day countdown no longer fits on one page. Shorten src/data/countdown.ts.');
}
doc.rect(M.left, cy, CONTENT_W, seasonalH).fill(C.stock200);
let sy = cy + 10;
for (const s of countdownSeasonal) {
  doc.font(F.bold).fontSize(9.5).fillColor(C.ink).text(`${s.season}: `, M.left + 14, sy, { continued: true, width: CONTENT_W - 28, lineGap: 2 });
  doc.font(F.body).fillColor(C.ink700).text(s.note, { lineGap: 2 });
  sy = doc.y + 5;
}

// ---------------------------------------------------------------- footers
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i += 1) {
  doc.switchToPage(i);
  const savedBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  const fy = PAGE_H - 40;
  doc.moveTo(M.left, fy - 8).lineTo(PAGE_W - M.right, fy - 8).lineWidth(0.5).stroke(C.stock400);
  doc.font(F.body).fontSize(8.5).fillColor(C.ink500).text(`${SITE.name} - ${SITE.domain}`, M.left, fy, {
    width: CONTENT_W - 90,
    lineBreak: false,
  });
  doc.text(`Page ${i + 1} of ${range.count}`, PAGE_W - M.right - 90, fy, { width: 90, align: 'right', lineBreak: false });
  doc.page.margins.bottom = savedBottom;
}

// ---------------------------------------------------------------- write
mkdirSync(OUT_DIR, { recursive: true });
const stream = createWriteStream(OUT);
doc.pipe(stream);
doc.end();
await new Promise((res, rej) => {
  stream.on('finish', res);
  stream.on('error', rej);
});
console.log(`build:pdf: wrote ${OUT.replace(`${ROOT}/`, '')} (${range.count} pages, ${checklistItemCount} items, ${fontNote}).`);
