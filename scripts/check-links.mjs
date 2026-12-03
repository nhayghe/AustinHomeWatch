#!/usr/bin/env node
/**
 * check:links: crawls dist/. Fails on:
 *   - broken internal links or #anchors
 *   - sitemap pages with zero inbound internal links (orphans)
 *   - pages more than 3 clicks from home (skipped with a warning while
 *     there is no home page)
 *   - pages without exactly one H1, a title, a meta description or a canonical
 *   - duplicate titles or descriptions across pages
 * Writes title/description lengths outside 50-60 / 140-160 to
 * .reports/meta-lengths.txt as warnings.
 * Redirect stubs are checked only for a valid target. /styleguide/ is
 * excluded from orphan and depth checks, and its links do not count as
 * inbound links.
 */
import {
  REVIEW_ONLY,
  allFiles,
  canonical,
  h1Count,
  hrefs,
  ids,
  isRedirectStub,
  metaContent,
  pages,
  requireDist,
  sitemapPaths,
  title,
  writeReport,
} from './lib/html.mjs';

requireDist();

const all = pages();
const byRoute = new Map(all.map((p) => [p.route, p]));
const files = new Set(allFiles());
const failures = [];
const warnings = [];
const fail = (route, msg) => failures.push(`${route}  ${msg}`);

function resolveTarget(path) {
  if (byRoute.has(path)) return byRoute.get(path);
  if (!path.endsWith('/') && byRoute.has(`${path}/`)) return null; // trailing slash policy: must link with slash
  return null;
}

const inbound = new Map();
const graph = new Map();

for (const page of all) {
  const { route, html } = page;
  const out = new Set();

  if (isRedirectStub(html)) {
    const target = html.match(/http-equiv="refresh"[^>]*content="\d+;\s*url=([^"]+)"/i)?.[1];
    if (!target || !byRoute.has(new URL(target, 'https://x.test').pathname)) fail(route, `redirect target missing: ${target}`);
    continue;
  }

  for (const raw of hrefs(html)) {
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(raw) || raw === '') continue;
    const url = new URL(raw, `https://x.test${route}`);
    const path = url.pathname;
    const hash = url.hash ? decodeURIComponent(url.hash.slice(1)) : '';

    let target = resolveTarget(path);
    const isFile = !target && files.has(path);
    if (!target && !isFile) {
      fail(route, `broken link: ${raw}${!path.endsWith('/') && byRoute.has(`${path}/`) ? ' (missing trailing slash)' : ''}`);
      continue;
    }
    if (hash && target && !ids(target.html).has(hash)) fail(route, `broken anchor: ${raw}`);
    if (target && target.route !== route) {
      out.add(target.route);
      if (!REVIEW_ONLY.some((re) => re.test(route))) {
        inbound.set(target.route, (inbound.get(target.route) ?? 0) + 1);
      }
    }
  }
  graph.set(route, out);

  // Page-level SEO basics
  const h1s = h1Count(html);
  if (h1s !== 1) fail(route, `has ${h1s} H1 elements (needs exactly 1)`);
  const t = title(html);
  const d = metaContent(html, 'name', 'description');
  if (!t) fail(route, 'missing <title>');
  if (!d) fail(route, 'missing meta description');
  if (!canonical(html)) fail(route, 'missing canonical');
  if (t && (t.length < 50 || t.length > 60)) warnings.push(`${route}  title ${t.length} chars: ${t}`);
  if (d && (d.length < 140 || d.length > 160)) warnings.push(`${route}  description ${d.length} chars: ${d}`);
}

// Unique titles and descriptions (redirect stubs excluded)
const seenT = new Map();
const seenD = new Map();
for (const p of all) {
  if (isRedirectStub(p.html)) continue;
  const t = title(p.html);
  const d = metaContent(p.html, 'name', 'description');
  if (t) seenT.set(t, [...(seenT.get(t) ?? []), p.route]);
  if (d) seenD.set(d, [...(seenD.get(d) ?? []), p.route]);
}
for (const [t, routes] of seenT) if (routes.length > 1) fail(routes.join(', '), `duplicate title: ${t}`);
for (const [d, routes] of seenD) if (routes.length > 1) fail(routes.join(', '), `duplicate description: ${d.slice(0, 60)}...`);

// Orphans: sitemap pages with no inbound links (home is the root, exempt)
const sitemap = sitemapPaths();
for (const path of sitemap) {
  if (path === '/' || REVIEW_ONLY.some((re) => re.test(path))) continue;
  if (!byRoute.has(path)) fail(path, 'in sitemap but not built');
  else if (!inbound.get(path)) fail(path, 'orphan: in the sitemap with zero inbound internal links');
}

// Depth from home
let depthNote = '';
if (byRoute.has('/')) {
  const depth = new Map([['/', 0]]);
  const queue = ['/'];
  while (queue.length) {
    const r = queue.shift();
    for (const next of graph.get(r) ?? []) {
      if (!depth.has(next)) {
        depth.set(next, depth.get(r) + 1);
        queue.push(next);
      }
    }
  }
  for (const path of sitemap) {
    if (REVIEW_ONLY.some((re) => re.test(path))) continue;
    const dpt = depth.get(path);
    if (dpt === undefined) fail(path, 'not reachable from home');
    else if (dpt > 3) fail(path, `${dpt} clicks from home (max 3)`);
  }
} else {
  depthNote = 'WARNING: no home page in dist/, click-depth check skipped.';
  console.warn(depthNote);
}

writeReport(
  'meta-lengths.txt',
  `Title (50-60) and description (140-160) length warnings. Generated ${new Date().toISOString()}.\n\n${warnings.length ? warnings.join('\n') : '(none)'}\n`,
);

if (failures.length) {
  console.error(`check:links FAILED with ${failures.length} problem(s):\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(
  `check:links passed: ${all.length} pages, ${sitemap.length} in sitemap. ${warnings.length} meta-length warning(s) in .reports/meta-lengths.txt.${depthNote ? ` ${depthNote}` : ''}`,
);
