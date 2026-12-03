#!/usr/bin/env node
/**
 * Verifies every text/background pair the design system uses against WCAG AA.
 * Reads the color tokens from src/styles/global.css (@theme) so the check
 * follows the real values. Exits 1 when any pair is under its threshold.
 * Update the comment block in global.css when you change a pair.
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries(
  [...css.matchAll(/--color-([a-z]+-\d+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2].toLowerCase()]),
);

// [foreground, background, minimum ratio, usage]
const PAIRS = [
  ['ink-900', 'stock-50', 4.5, 'body on tag paper'],
  ['ink-900', 'stock-100', 4.5, 'body on reading ground'],
  ['ink-900', 'stock-200', 4.5, 'body on deep stock band'],
  ['ink-600', 'stock-50', 4.5, 'secondary text'],
  ['ink-600', 'stock-100', 4.5, 'secondary text'],
  ['ink-600', 'stock-200', 4.5, 'secondary text'],
  ['ink-500', 'stock-50', 4.5, 'placeholder, fine print'],
  ['ink-500', 'stock-100', 4.5, 'fine print'],
  ['cabinet-800', 'stock-50', 4.5, 'links, green text on paper'],
  ['cabinet-800', 'stock-100', 4.5, 'links, green text'],
  ['cabinet-800', 'stock-200', 4.5, 'links on deep stock'],
  ['clay-700', 'stock-50', 4.5, 'clay text, flags'],
  ['clay-700', 'stock-100', 4.5, 'clay text, flags'],
  ['clay-700', 'stock-200', 4.5, 'clay text, flags'],
  ['stock-50', 'cabinet-800', 4.5, 'text on green tag'],
  ['stock-50', 'clay-600', 4.5, 'primary button'],
  ['stock-50', 'clay-700', 4.5, 'primary button hover'],
  ['clay-700', 'clay-100', 4.5, 'flag text on clay tint'],
  ['stock-100', 'cabinet-800', 4.5, 'body on field'],
  ['stock-100', 'cabinet-900', 4.5, 'body on footer'],
  ['cabinet-200', 'cabinet-800', 4.5, 'secondary text on field'],
  ['cabinet-200', 'cabinet-900', 4.5, 'secondary text on footer'],
  ['cabinet-200', 'cabinet-700', 4.5, 'secondary text on raised green'],
  ['clay-300', 'cabinet-800', 4.5, 'live marker text on green'],
  ['ink-400', 'stock-50', 3, 'form field borders'],
  ['ink-400', 'stock-100', 3, 'form field borders'],
  ['cabinet-800', 'stock-100', 3, 'focus ring on stock'],
  ['brass-300', 'cabinet-800', 3, 'focus ring on green'],
  ['brass-300', 'cabinet-900', 3, 'focus ring on footer'],
  ['brass-600', 'stock-50', 3, 'eyelet ring on outline tags'],
  ['brass-600', 'stock-100', 3, 'eyelet ring, hooks and rails on stock'],
];

const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255]
    .map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    })
    .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

let failed = 0;
for (const [fg, bg, min, usage] of PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`missing token: ${!tokens[fg] ? fg : bg}`);
    failed++;
    continue;
  }
  const r = ratio(tokens[fg], tokens[bg]);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${fg.padEnd(12)} ${tokens[fg]} on ${bg.padEnd(12)} ${tokens[bg]}  ${r.toFixed(2).padStart(5)}  (min ${min})  ${usage}`,
  );
}
if (failed) {
  console.error(`\ncheck:contrast failed: ${failed} pair(s) below WCAG AA`);
  process.exit(1);
}
console.log(`\ncheck:contrast passed: ${PAIRS.length} pairs`);
