#!/usr/bin/env node
/**
 * Writes the logo concept sheet (LOGO-BRIEF.md step 7): every explored
 * concept as an SVG under docs/logo/concepts/, plus two HTML sheets under
 * .reports/ (logo-concepts.html, logo-winner.html). Screenshot them with
 * headless Chromium to get the PNGs. Not part of the site build.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';
import { concepts } from './lib/logo-concepts.mjs';
import { markInner } from '../src/lib/logo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const besley = fontkit
  .openSync(require.resolve('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2'))
  .getVariation({ wght: 800 });

function glyphPath(font, str, cx, baseline, size, tracking = 0) {
  const scale = size / font.unitsPerEm;
  const run = font.layout(str);
  const width = run.positions.reduce((w, p) => w + p.xAdvance * scale + tracking, -tracking);
  let cursor = cx - width / 2;
  return run.glyphs
    .map((g, i) => {
      const d = g.path.scale(scale, -scale).translate(cursor, baseline).toSVG();
      cursor += run.positions[i].xAdvance * scale + tracking;
      return d;
    })
    .join(' ');
}
const glyphs = { am: glyphPath(besley, 'AM', 32, 50, 21, 0.5) };

const C = { green: '#1b3f36', deep: '#14302a', stock: '#fbf8f2', stock100: '#f5f1e8', ink: '#1a2420', brassOnStock: '#8e7240', brassOnGreen: '#d8be8e', muted: '#485650', rule: '#ddd4c1' };
const svg = (c, fg, bg, accent, size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${size ? ` width="${size}" height="${size}"` : ''} role="img" aria-label="${c.name}">${c.draw(fg, bg, accent, glyphs)}</svg>`;

mkdirSync(join(root, 'docs/logo/concepts'), { recursive: true });
mkdirSync(join(root, '.reports'), { recursive: true });
concepts.forEach((c, i) => {
  writeFileSync(join(root, 'docs/logo/concepts', `${i + 1}-${c.id}.svg`), svg(c, C.green, C.stock, C.brassOnStock) + '\n');
});

const fontCss = `
@font-face{font-family:Besley;src:url(file://${require.resolve('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2')}) format('woff2');font-weight:400 900}
@font-face{font-family:Atkinson;src:url(file://${require.resolve('@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}
*{box-sizing:border-box}body{margin:0;padding:48px;background:${C.stock100};color:${C.ink};font-family:Atkinson,Arial,sans-serif}
h1{font-family:Besley,Georgia,serif;font-weight:700;font-size:34px;margin:0 0 6px;letter-spacing:-.015em}
h2{font-family:Besley,Georgia,serif;font-weight:700;font-size:22px;margin:0 0 4px}
p{margin:0;color:${C.muted};font-size:16px;line-height:1.45}
.lede{margin-bottom:36px;max-width:70ch}
.cap{font-size:13px;font-weight:700;color:${C.muted};margin-top:8px}
svg{display:block}`;

const conceptCard = (c, i) => `
<section class="card">
  <div class="big">${svg(c, C.green, C.stock, C.brassOnStock, 208)}</div>
  <div class="side">
    <div class="tile rev">${svg(c, C.stock, C.green, C.brassOnGreen, 88)}</div>
    <div class="tile">${svg(c, C.ink, C.stock, C.ink, 88)}</div>
    <div class="small">${svg(c, C.green, C.stock, C.brassOnStock, 32)}${svg(c, C.green, C.stock, C.brassOnStock, 16)}
      <span class="chip">${svg(c, C.stock, C.green, C.brassOnGreen, 32)}${svg(c, C.stock, C.green, C.brassOnGreen, 16)}</span></div>
  </div>
  <div class="txt"><h2>${i + 1}. ${c.name}</h2><p>${c.idea}</p></div>
</section>`;

writeFileSync(
  join(root, '.reports/logo-concepts.html'),
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Logo concepts</title><style>${fontCss}
body{width:1700px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.card{background:${C.stock};border:1px solid ${C.rule};padding:28px;display:grid;grid-template-columns:208px 1fr;gap:20px 28px}
.side{display:grid;grid-template-columns:auto auto;gap:12px;align-content:start;justify-content:start}
.tile{padding:14px;border:1px solid ${C.rule}}
.tile.rev{background:${C.green};border-color:${C.green}}
.small{grid-column:1/-1;display:flex;align-items:center;gap:12px}
.chip{display:inline-flex;align-items:center;gap:12px;background:${C.green};padding:8px 12px}
.txt{grid-column:1/-1}
</style><h1>Austin Managed Home Watch: logo concepts</h1>
<p class="lede">Six hand-coded SVG marks. Each shows the two-color mark on stock, reversed on cabinet green, one-color ink, and at 32 and 16 pixels.</p>
<div class="grid">${concepts.map(conceptCard).join('')}</div></html>`,
);

// Winner sheet: the refined Gable Tag and the shipped files from public/.
const pubSvg = (rel) => readFileSync(join(root, 'public', rel), 'utf8').replace(/<title>.*?<\/title>/, '');
const sized = (rel, h) => pubSvg(rel).replace(/ width="[\d.]+" height="[\d.]+"/, ` height="${h}"`);
const m = (opts, size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${markInner(opts)}</svg>`;
const fav = (fg, size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 1 60 62" width="${size}" height="${size}">${markInner({ fg, small: true })}</svg>`;
const clear = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -7 88 78" width="264" height="234">
  <rect x="-6" y="-7" width="76" height="78" fill="none" stroke="${C.brassOnStock}" stroke-width=".5" stroke-dasharray="2 2"/>
  <rect x="6" y="5" width="52" height="54" fill="none" stroke="${C.rule}" stroke-width=".5"/>
  ${markInner({ fg: C.green, ring: '#b9975b' })}
  <path d="M-6 32h12M58 32h12M32 -7v12M32 59v12" stroke="${C.brassOnStock}" stroke-width=".75"/></svg>`;

writeFileSync(
  join(root, '.reports/logo-winner.html'),
  `<!doctype html><html lang="en"><meta charset="utf-8"><title>Logo winner</title><style>${fontCss}
body{width:1500px}
.row{display:grid;gap:28px;margin-bottom:28px}
.r2{grid-template-columns:420px 1fr}.r3{grid-template-columns:repeat(3,1fr)}.r22{grid-template-columns:1fr 1fr}
.panel{background:${C.stock};border:1px solid ${C.rule};padding:32px;display:flex;flex-direction:column;justify-content:center;gap:22px}
.panel.g{background:${C.green};border-color:${C.green}}.panel.g .cap{color:#bcd3c7}
.panel.w{background:#fff}
.line{display:flex;align-items:center;gap:28px;flex-wrap:wrap}
.hdr{background:${C.green};border-bottom:1px solid #b9975b;height:68px;display:flex;align-items:center;padding:0 40px}
.fav{display:flex;align-items:flex-end;gap:26px}.fav div{text-align:center}
.tab{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px 8px 0 0;font-size:12px}
</style><h1>Winner: Gable Tag</h1>
<p class="lede">A key tag cut in the shape of a house; the punched eyelet is the keyhole. Refined: open brass ring that clears the slot, true knockout keyhole, a small cut for favicon sizes.</p>
<div class="row r2">
  <div class="panel" style="align-items:center">${m({ fg: C.green, ring: '#b9975b' }, 300)}<div class="cap">Mark, two color</div></div>
  <div class="panel g" style="align-items:center">${m({ fg: C.stock, ring: C.brassOnStock }, 300)}<div class="cap">Mark, reversed on cabinet green</div></div>
</div>
<div class="row r22">
  <div class="panel">${sized('logo/lockup-color.svg', 72)}<div class="cap">Lockup, dark on light</div>${sized('logo/lockup-stacked-color.svg', 72)}<div class="cap">Stacked lockup, dark on light</div></div>
  <div class="panel g">${sized('logo/lockup-reversed.svg', 72)}<div class="cap">Lockup, light on dark</div>${sized('logo/lockup-stacked-reversed.svg', 72)}<div class="cap">Stacked lockup, light on dark</div></div>
</div>
<div class="row r22">
  <div class="panel w">${sized('logo/lockup-mono-dark.svg', 56)}<div class="line">${sized('logo/lockup-stacked-mono-dark.svg', 56)}${sized('logo/mark-mono-dark.svg', 56)}</div><div class="cap">One color, dark</div></div>
  <div class="panel" style="background:${C.ink};border-color:${C.ink}">${sized('logo/lockup-mono-light.svg', 56)}<div class="line">${sized('logo/lockup-stacked-mono-light.svg', 56)}${sized('logo/mark-mono-light.svg', 56)}</div><div class="cap" style="color:#bcd3c7">One color, light</div></div>
</div>
<div class="row r3">
  <div class="panel" style="padding:0;gap:0;justify-content:flex-start"><div class="hdr">${sized('logo/lockup-reversed.svg', 32)}</div><div class="cap" style="padding:14px 32px 0">Header size: 32px mark on the 68px green header</div>
    <div style="padding:20px 32px 28px" class="line">${sized('logo/lockup-color.svg', 32)}</div></div>
  <div class="panel"><div class="fav">
      <div>${m({ fg: C.green, ring: '#b9975b' }, 64)}<div class="cap">64</div></div>
      <div>${m({ fg: C.green, ring: '#b9975b' }, 48)}<div class="cap">48</div></div>
      <div>${fav(C.green, 32)}<div class="cap">32</div></div>
      <div>${fav(C.green, 24)}<div class="cap">24</div></div>
      <div>${fav(C.green, 16)}<div class="cap">16</div></div></div>
    <div class="line"><span class="tab" style="background:#fff;border:1px solid ${C.rule}"><img src="../public/favicon-16.png" width="16" height="16" alt=""> Austin Managed</span>
      <span class="tab" style="background:#2b2b2b;color:#eee">${fav(C.stock, 16)} Austin Managed</span>
      <img src="../public/apple-touch-icon.png" width="60" height="60" style="border-radius:13px" alt=""></div>
    <div class="cap">Favicon: small cut under 24px (no ring, larger keyhole). Light tab, dark tab, touch icon.</div></div>
  <div class="panel" style="align-items:center">${clear}<div class="cap">Clear space: 12 units of the 64 grid (the keyhole head diameter) on every side</div></div>
</div></html>`,
);
console.log(`concept sheet written (${concepts.length} concepts)`);
