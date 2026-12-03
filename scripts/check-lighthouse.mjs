#!/usr/bin/env node
/**
 * check:lighthouse: Lighthouse (mobile) on the given paths of the built site.
 *
 *   npm run check:lighthouse -- /privacy/ /service-areas/lakeway/
 *
 * Serves dist/ on a temporary localhost port with scripts/preview-server.mjs,
 * runs Chromium from Playwright's cache (~/.cache/ms-playwright/chromium-*,
 * preferring chromium-1140) with --headless=new --no-sandbox, or CHROME_PATH
 * when set. Writes a summary table to .reports/lighthouse.txt. Fails under
 * 90 performance or under 100 SEO on any path.
 */
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { startServer } from './preview-server.mjs';
import { DIST, requireDist, writeReport } from './lib/html.mjs';

requireDist();
const paths = process.argv.slice(2).filter((a) => a.startsWith('/'));
if (!paths.length) {
  console.error('Usage: npm run check:lighthouse -- /path/ [/other/]');
  process.exit(1);
}

function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const base = join(homedir(), '.cache', 'ms-playwright');
  const dirs = existsSync(base) ? readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)) : [];
  dirs.sort((a, b) => (a === 'chromium-1140' ? -1 : b === 'chromium-1140' ? 1 : b.localeCompare(a)));
  for (const d of dirs) {
    for (const rel of ['chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
      const p = join(base, d, rel);
      if (existsSync(p)) return p;
    }
  }
  return null;
}

const chromePath = findChrome();
if (!chromePath) {
  console.error('No Chromium found. Set CHROME_PATH or install Playwright Chromium.');
  process.exit(1);
}
process.env.CHROME_PATH = chromePath;

const server = startServer({ port: 0, quiet: true, root: DIST });
await new Promise((r) => server.once('listening', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] });
const rows = [];
let failed = false;
try {
  for (const path of paths) {
    const result = await lighthouse(`${origin}${path}`, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: 'mobile',
    });
    const c = result.lhr.categories;
    const score = (k) => Math.round((c[k]?.score ?? 0) * 100);
    const a = result.lhr.audits;
    const row = {
      path,
      perf: score('performance'),
      a11y: score('accessibility'),
      bp: score('best-practices'),
      seo: score('seo'),
      lcp: a['largest-contentful-paint']?.displayValue ?? '',
      cls: a['cumulative-layout-shift']?.displayValue ?? '',
      tbt: a['total-blocking-time']?.displayValue ?? '',
      weight: a['total-byte-weight']?.displayValue ?? '',
    };
    if (row.perf < 90 || row.seo < 100) {
      failed = true;
      row.fail = [
        row.perf < 90 ? 'performance < 90' : '',
        row.seo < 100
          ? `seo < 100 (${Object.values(a)
              .filter((x) => result.lhr.categories.seo.auditRefs.some((r) => r.id === x.id) && x.score === 0)
              .map((x) => x.id)
              .join(', ')})`
          : '',
      ]
        .filter(Boolean)
        .join('; ');
    }
    rows.push(row);
    console.log(`${path}  perf ${row.perf}  a11y ${row.a11y}  bp ${row.bp}  seo ${row.seo}  LCP ${row.lcp}  CLS ${row.cls}`);
  }
} finally {
  await chrome.kill();
  server.close();
}

const head = `${'path'.padEnd(44)} perf  a11y  bp   seo   LCP       CLS     TBT      weight`;
const lines = rows.map(
  (r) =>
    `${r.path.padEnd(44)} ${String(r.perf).padStart(4)}  ${String(r.a11y).padStart(4)}  ${String(r.bp).padStart(3)}  ${String(r.seo).padStart(4)}   ${r.lcp.padEnd(9)} ${r.cls.padEnd(7)} ${r.tbt.padEnd(8)} ${r.weight}${r.fail ? `   FAIL: ${r.fail}` : ''}`,
);
writeReport(
  'lighthouse.txt',
  `Lighthouse mobile, ${new Date().toISOString()}, Chromium: ${chromePath}\nGates: performance >= 90, SEO = 100.\n\n${head}\n${lines.join('\n')}\n`,
);

if (failed) {
  console.error('\ncheck:lighthouse FAILED (see .reports/lighthouse.txt)');
  process.exit(1);
}
console.log('\ncheck:lighthouse passed. Table in .reports/lighthouse.txt');
