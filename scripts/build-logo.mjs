#!/usr/bin/env node
/**
 * Generates every logo file under public/ from the mark geometry in
 * src/lib/logo.mjs (npm prebuild, before build-og.mjs). Wordmark text is
 * converted to outlines with fontkit from the self-hosted fontsource files,
 * so the SVGs never depend on installed fonts. No network access.
 *
 * Writes
 * - public/favicon.svg, favicon-16.png, favicon-32.png   small cut of the mark
 * - public/apple-touch-icon.png (180)                    reversed on green
 * - public/logo.png (512)                                schema.org `logo`
 * - public/logo/mark-*.svg                               mark only
 * - public/logo/lockup-*.svg, lockup-stacked-*.svg       mark + wordmark
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { LOGO_COLORS as C, MARK_BODY_SMALL, markInner } from '../src/lib/logo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const besley = fontkit
  .openSync(require.resolve('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2'))
  .getVariation({ wght: 700 });
const atkinson = fontkit
  .openSync(
    require.resolve(
      '@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
    ),
  )
  .getVariation({ wght: 600 });

const r = (n) => Math.round(n * 100) / 100;

/** Text to outline path data at (x, baseline y). Tracking in em. */
function outline(font, str, x, y, size, trackingEm = 0) {
  const scale = size / font.unitsPerEm;
  const run = font.layout(str);
  let cursor = 0;
  const parts = [];
  run.glyphs.forEach((glyph, i) => {
    const d = glyph.path.scale(scale, -scale).translate(x + cursor, y).toSVG();
    if (d) parts.push(d);
    cursor += run.positions[i].xAdvance * scale + trackingEm * size;
  });
  return { d: parts.join(' '), width: cursor - trackingEm * size };
}
const capHeight = (font, size) => (font.capHeight / font.unitsPerEm) * size;

const NAME = 'Austin Managed';
const SERVICE = 'Home Watch';
const TITLE = 'Austin Managed Home Watch';

/**
 * Palettes. `tag` is the mark, `ring` its eyelet ring (null: one color),
 * `name` and `service` the two wordmark lines, `rule` the divider.
 */
const PALETTES = {
  color: { tag: C.green, ring: C.brassOnGreen, name: C.green, service: C.inkSoft, rule: C.brassOnStock },
  reversed: { tag: C.stock, ring: C.brassOnStock, name: C.stock, service: C.greenSoft, rule: C.brassOnGreen },
  'mono-dark': { tag: C.ink, ring: null, name: C.ink, service: C.ink, rule: C.ink },
  'mono-light': { tag: C.stock, ring: null, name: C.stock, service: C.stock, rule: C.stock },
};

const wrap = (w, h, body, title = TITLE) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

function mark(p) {
  return wrap(64, 64, markInner({ fg: p.tag, ring: p.ring }));
}

/** Horizontal lockup, the header arrangement: mark, name, rule, service. */
function lockup(p) {
  const nameSize = 34;
  const svcSize = 23;
  // Caps centered on y 33: the tag is bottom-heavy, so its optical middle
  // sits a unit under the geometric one.
  const base = 33 + capHeight(besley, nameSize) / 2;
  const x0 = 64 + 14;
  const name = outline(besley, NAME, x0, base, nameSize, -0.015);
  const ruleX = x0 + name.width + 15;
  const svc = outline(atkinson, SERVICE, ruleX + 15, base, svcSize, 0);
  const w = ruleX + 15 + svc.width + 2;
  return wrap(
    w,
    64,
    markInner({ fg: p.tag, ring: p.ring }) +
      `<path fill="${p.name}" d="${name.d}"/>` +
      `<path stroke="${p.rule}" stroke-width="1.5" d="M${r(ruleX)} ${r(base - capHeight(besley, nameSize) - 5)}V${r(base + 6)}"/>` +
      `<path fill="${p.service}" d="${svc.d}"/>`,
  );
}

/** Stacked lockup: mark at left, name over service line. For narrow spaces. */
function stacked(p) {
  const nameSize = 30;
  const svcSize = 17;
  const x0 = 64 + 14;
  // Name cap top on y 9, service baseline on y 56: both inside the tag's
  // shoulders (y 5 to 59), with the descender of "g" clear of the line below.
  const name = outline(besley, NAME, x0, 9 + capHeight(besley, nameSize), nameSize, -0.015);
  const svc = outline(atkinson, SERVICE, x0 + 1, 56, svcSize, 0.03);
  const w = x0 + Math.max(name.width, svc.width) + 2;
  return wrap(
    w,
    64,
    markInner({ fg: p.tag, ring: p.ring }) + `<path fill="${p.name}" d="${name.d}"/>` + `<path fill="${p.service}" d="${svc.d}"/>`,
  );
}

const pub = join(root, 'public');
mkdirSync(join(pub, 'logo'), { recursive: true });
const written = [];
const write = (rel, data) => {
  writeFileSync(join(pub, rel), data);
  written.push(rel);
};

for (const [key, p] of Object.entries(PALETTES)) {
  write(`logo/mark-${key}.svg`, mark(p));
  write(`logo/lockup-${key}.svg`, lockup(p));
  write(`logo/lockup-stacked-${key}.svg`, stacked(p));
}

// Favicon: the small cut. Green tag on light tabs, stock tag on dark tabs.
write(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 1 60 62"><style>path{fill:${C.green}}@media (prefers-color-scheme:dark){path{fill:${C.stock}}}</style><path fill-rule="evenodd" d="${MARK_BODY_SMALL}"/></svg>\n`,
);

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * Math.max(1, size / 64) * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const small = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="2 1 60 62">${markInner({ fg: C.green, small: true })}</svg>`;
write('favicon-16.png', await png(small, 16));
write('favicon-32.png', await png(small, 32));

/** Square tile: ground color with the full mark at `scale` of the tile. */
const tile = (ground, p, scale) => {
  const off = r((64 - 64 * scale) / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="${ground}"/><g transform="translate(${off} ${off}) scale(${scale})">${markInner({ fg: p.tag, ring: p.ring })}</g></svg>`;
};
write('apple-touch-icon.png', await png(tile(C.green, PALETTES.reversed, 0.72), 180));
// schema.org `logo`: on the stock ground so it reads on any background.
write('logo.png', await png(tile(C.stock, PALETTES.color, 0.76), 512));

console.log(`logo assets written: ${written.join(', ')}`);
