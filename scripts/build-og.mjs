#!/usr/bin/env node
/**
 * Generates public/og-default.png (1200x630) from an authored SVG at build
 * time (npm prebuild). Text is converted to outlines with fontkit from the
 * self-hosted fontsource files, so the image never depends on system fonts.
 * No network access.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const besleyFile = require.resolve('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2');
const atkinsonFile = require.resolve(
  '@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
);

const besley = fontkit.openSync(besleyFile).getVariation({ wght: 650 });
const besleyBold = fontkit.openSync(besleyFile).getVariation({ wght: 700 });
const atkinson = fontkit.openSync(atkinsonFile).getVariation({ wght: 500 });
const atkinsonBold = fontkit.openSync(atkinsonFile).getVariation({ wght: 700 });

/** Text to an SVG path at (x, baseline y), size in px. */
function text(font, str, x, y, size, fill, tracking = 0) {
  const scale = size / font.unitsPerEm;
  const run = font.layout(str);
  let cursor = 0;
  const parts = [];
  run.glyphs.forEach((glyph, i) => {
    const d = glyph.path.scale(scale, -scale).translate(x + cursor, y).toSVG();
    if (d) parts.push(d);
    cursor += run.positions[i].xAdvance * scale + tracking;
  });
  return { svg: `<path fill="${fill}" d="${parts.join(' ')}"/>`, width: cursor };
}

const C = {
  field: '#1b3f36',
  deep: '#14302a',
  stock: '#fbf8f2',
  stock100: '#f5f1e8',
  muted: '#bcd3c7',
  ink: '#1a2420',
  inkSoft: '#485650',
  brass: '#b9975b',
  clay: '#b4532a',
  rule: '#ddd4c1',
};

const W = 1200;
const H = 630;
const h1a = text(besley, 'Home watch for', 80, 250, 66, C.stock);
const h1b = text(besley, 'empty Austin homes', 80, 330, 66, C.stock);
const sub = text(atkinson, 'Scheduled checks. A photo report after every visit.', 80, 420, 30, C.muted);
const mark = text(besleyBold, 'Austin Managed', 80, 540, 34, C.stock);
const svc = text(atkinsonBold, 'Home Watch', 80 + mark.width + 30, 538, 24, C.muted);
const domain = text(atkinson, 'austinmanaged.com', 80, 580, 22, C.muted);

// The hanging tag at right: rail, cord, tag with eyelet, report lines.
const tx = 840;
const ty = 150;
const tw = 270;
const th = 380;
const c = 26;
const tagTitle = text(besley, 'Visit report', tx + 32, ty + 112, 34, C.ink);
const tagSample = text(atkinson, 'Sample', tx + 32, ty + 146, 20, C.inkSoft);
const rows = [
  ['Arrived', '10:02 AM'],
  ['Left', '10:41 AM'],
  ['GPS check-in', 'Verified'],
  ['Photos', '4 attached'],
];
const rowSvg = rows
  .map(([k, v], i) => {
    const y = ty + 200 + i * 40;
    const key = text(atkinson, k, tx + 32, y, 20, C.inkSoft);
    const val = text(atkinsonBold, v, 0, 0, 20, C.ink);
    const valPlaced = text(atkinsonBold, v, tx + tw - 32 - val.width, y, 20, C.ink);
    return `${key.svg}${valPlaced.svg}<path d="M${tx + 32} ${y + 14} H${tx + tw - 32}" stroke="${C.rule}" stroke-width="1.5"/>`;
  })
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#06120f" flood-opacity="0.45"/>
    </filter>
    <mask id="hole"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/><circle cx="${tx + tw / 2}" cy="${ty + 44}" r="11" fill="#000"/></mask>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.field}"/>
  <rect y="${H - 12}" width="${W}" height="12" fill="${C.deep}"/>
  <path d="M760 60 H${W}" stroke="${C.brass}" stroke-width="2"/>
  <path d="M${tx + tw / 2 - 4} 60 v14 c0 6 4 9 8 9 c4 0 7 -3 7 -7" fill="none" stroke="${C.brass}" stroke-width="3" stroke-linecap="round"/>
  <path d="M${tx + tw / 2} 80 V${ty + 44}" stroke="${C.muted}" stroke-width="2.5"/>
  <g transform="rotate(-2 ${tx + tw / 2} ${ty + 44})">
    <g filter="url(#s)" mask="url(#hole)">
      <path d="M${tx + c} ${ty} H${tx + tw - c} L${tx + tw} ${ty + c} V${ty + th} H${tx} V${ty + c} Z" fill="${C.stock}"/>
    </g>
    <circle cx="${tx + tw / 2}" cy="${ty + 44}" r="14" fill="none" stroke="${C.brass}" stroke-width="5"/>
    ${tagTitle.svg}${tagSample.svg}${rowSvg}
  </g>
  ${h1a.svg}${h1b.svg}${sub.svg}
  <path d="M80 480 H700" stroke="${C.brass}" stroke-width="1.5"/>
  ${mark.svg}
  <path d="M${80 + mark.width + 15} 512 V545" stroke="${C.brass}" stroke-width="1.5"/>
  ${svc.svg}${domain.svg}
</svg>`;

mkdirSync(join(root, 'public'), { recursive: true });
const out = join(root, 'public', 'og-default.png');
const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(out, png);
console.log(`og-default.png written (${Math.round(png.length / 1024)} KB)`);

// Square brand mark from the favicon artwork, on the stock ground so it reads
// on any background: logo.png (512, schema.org `logo`) and the 180px
// apple-touch-icon.
const favicon = readFileSync(join(root, 'public', 'favicon.svg'), 'utf8');
const inner = favicon.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const square = (size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" fill="${C.stock}"/><g transform="translate(3.2 3.2) scale(0.8)">${inner}</g></svg>`;
for (const [file, size] of [
  ['logo.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  const buf = await sharp(Buffer.from(square(size)), { density: 72 * (size / 32) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();
  writeFileSync(join(root, 'public', file), buf);
  console.log(`${file} written (${Math.round(buf.length / 1024)} KB)`);
}
