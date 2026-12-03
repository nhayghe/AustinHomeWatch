#!/usr/bin/env node
/**
 * check:similarity: pairwise body-text similarity of built
 * /service-areas/<city>/ pages (PLAN 5.2 uniqueness bar). Main text only:
 * header, footer and nav stripped. Two measures:
 *   - 5-word shingle Jaccard
 *   - sequence-matcher ratio on word tokens (difflib-style 2M/T)
 * Writes the matrix to .reports/location-similarity.txt. Fails if any pair
 * exceeds 0.60 on either measure. Passes trivially with 0 or 1 location.
 */
import { pages, requireDist, stripTags, writeReport } from './lib/html.mjs';

requireDist();
const LIMIT = 0.6;

function mainText(html) {
  const m = html.match(/<main[^>]*>([\s\S]*)<\/main>/i);
  let body = m ? m[1] : html;
  body = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<form[\s\S]*?<\/form>/gi, ' ')
    .replace(/<header class="site-header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer class="site-footer[\s\S]*?<\/footer>/gi, ' ');
  return stripTags(body).toLowerCase();
}

const words = (t) => t.match(/[a-z0-9$%'.]+/g) ?? [];

function shingles(tokens, n = 5) {
  const s = new Set();
  for (let i = 0; i + n <= tokens.length; i++) s.add(tokens.slice(i, i + n).join(' '));
  return s;
}
function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

/** difflib.SequenceMatcher.ratio() on token arrays (no autojunk). */
function seqRatio(a, b) {
  const b2j = new Map();
  b.forEach((t, j) => b2j.set(t, [...(b2j.get(t) ?? []), j]));
  function longest(alo, ahi, blo, bhi) {
    let besti = alo,
      bestj = blo,
      bestsize = 0;
    let j2len = new Map();
    for (let i = alo; i < ahi; i++) {
      const newj2len = new Map();
      for (const j of b2j.get(a[i]) ?? []) {
        if (j < blo) continue;
        if (j >= bhi) break;
        const k = (j2len.get(j - 1) ?? 0) + 1;
        newj2len.set(j, k);
        if (k > bestsize) {
          besti = i - k + 1;
          bestj = j - k + 1;
          bestsize = k;
        }
      }
      j2len = newj2len;
    }
    return [besti, bestj, bestsize];
  }
  let matches = 0;
  const stack = [[0, a.length, 0, b.length]];
  while (stack.length) {
    const [alo, ahi, blo, bhi] = stack.pop();
    const [i, j, k] = longest(alo, ahi, blo, bhi);
    if (k) {
      matches += k;
      if (alo < i && blo < j) stack.push([alo, i, blo, j]);
      if (i + k < ahi && j + k < bhi) stack.push([i + k, ahi, j + k, bhi]);
    }
  }
  const total = a.length + b.length;
  return total ? (2 * matches) / total : 0;
}

const locs = pages()
  .filter((p) => /^\/service-areas\/[^/]+\/$/.test(p.route))
  .map((p) => {
    const tokens = words(mainText(p.html));
    return { slug: p.route.split('/')[2], tokens, sh: shingles(tokens) };
  });

const lines = [`Location similarity (main body text). Limit ${LIMIT}. Generated ${new Date().toISOString()}.`, ''];
lines.push(`Pages: ${locs.length}`);
for (const l of locs) lines.push(`  ${l.slug.padEnd(20)} ${l.tokens.length} words`);
lines.push('');

const failures = [];
const rows = [];
for (let i = 0; i < locs.length; i++) {
  for (let j = i + 1; j < locs.length; j++) {
    const a = locs[i];
    const b = locs[j];
    const jac = jaccard(a.sh, b.sh);
    const seq = seqRatio(a.tokens, b.tokens);
    rows.push({ pair: `${a.slug} / ${b.slug}`, jac, seq });
    if (jac > LIMIT || seq > LIMIT) failures.push(`${a.slug} / ${b.slug}: jaccard ${jac.toFixed(3)}, sequence ${seq.toFixed(3)}`);
  }
}
rows.sort((x, y) => Math.max(y.jac, y.seq) - Math.max(x.jac, x.seq));
lines.push('Pairs, most similar first:');
lines.push(`  ${'pair'.padEnd(44)} jaccard5  sequence`);
for (const r of rows) lines.push(`  ${r.pair.padEnd(44)} ${r.jac.toFixed(3).padStart(8)}  ${r.seq.toFixed(3).padStart(8)}`);
if (!rows.length) lines.push('  (fewer than two location pages: nothing to compare)');

if (locs.length > 1) {
  lines.push('', 'Matrix (jaccard5 / sequence):');
  const pad = 12;
  lines.push(' '.repeat(pad) + locs.map((l) => l.slug.slice(0, 11).padStart(pad)).join(''));
  for (const a of locs) {
    const cells = locs.map((b) => {
      if (a === b) return '-'.padStart(pad);
      const r = rows.find((x) => x.pair === `${a.slug} / ${b.slug}` || x.pair === `${b.slug} / ${a.slug}`);
      return `${r.jac.toFixed(2)}/${r.seq.toFixed(2)}`.padStart(pad);
    });
    lines.push(a.slug.slice(0, 11).padEnd(pad) + cells.join(''));
  }
}
writeReport('location-similarity.txt', lines.join('\n') + '\n');

if (failures.length) {
  console.error(`check:similarity FAILED: ${failures.length} pair(s) above ${LIMIT}:\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
const top = rows[0];
console.log(
  `check:similarity passed: ${locs.length} location page(s)${top ? `, highest pair ${top.pair} (jaccard ${top.jac.toFixed(3)}, sequence ${top.seq.toFixed(3)})` : ''}. Matrix in .reports/location-similarity.txt.`,
);
