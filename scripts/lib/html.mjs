/**
 * Shared helpers for the check scripts: walk dist/, map files to routes,
 * and pull text, links, meta and JSON-LD out of built HTML. Zero
 * dependencies; the HTML is our own build output, so regex parsing is enough.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = process.env.DIST_DIR ? (process.env.DIST_DIR.startsWith('/') ? process.env.DIST_DIR : join(ROOT, process.env.DIST_DIR)) : join(ROOT, 'dist');
export const REPORTS = join(ROOT, '.reports');
export const SITE = 'https://austinmanaged.com';

/** Pages never subject to orphan/depth/sitemap checks. */
export const REVIEW_ONLY = [/^\/styleguide\//];

export function requireDist() {
  if (!existsSync(DIST)) {
    console.error('dist/ not found. Run `npm run build` first.');
    process.exit(1);
  }
}

export function writeReport(name, content) {
  mkdirSync(REPORTS, { recursive: true });
  writeFileSync(join(REPORTS, name), content);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

/** Route for a dist html file: dist/foo/index.html -> /foo/, dist/404.html -> /404 */
export function fileToRoute(file) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel.replace(/\.html$/, '')}`;
}

/** All built pages: { file, route, html }. */
export function pages() {
  return walk(DIST)
    .filter((f) => f.endsWith('.html'))
    .map((file) => ({ file, route: fileToRoute(file), html: readFileSync(file, 'utf8') }))
    .sort((a, b) => a.route.localeCompare(b.route));
}

export function allFiles() {
  return walk(DIST).map((f) => '/' + relative(DIST, f).split(sep).join('/'));
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', middot: '·', copy: '©', deg: '°', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
export function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

export function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,;:!?)])/g, '$1').replace(/\( /g, '(').trim();
}

/** Visible body text: no head, scripts, styles, svg <title>/<defs>. */
export function visibleText(html, { mainOnly = false } = {}) {
  let body = html.replace(/^[\s\S]*?<body[^>]*>/i, '').replace(/<\/body>[\s\S]*$/i, '');
  if (mainOnly) {
    const m = body.match(/<main[^>]*>([\s\S]*)<\/main>/i);
    body = m ? m[1] : body;
  }
  body = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<template[\s\S]*?<\/template>/gi, ' ')
    .replace(/<defs[\s\S]*?<\/defs>/gi, ' ');
  return stripTags(body);
}

export function title(html) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  return m ? decode(m[1]).trim() : '';
}

export function metaContent(html, attr, name) {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, 'i');
  const tag = html.match(re)?.[0];
  if (!tag) return null;
  const c = tag.match(/content="([^"]*)"/i);
  return c ? decode(c[1]) : '';
}

export function canonical(html) {
  return html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1] ?? null;
}

export function isNoindex(html) {
  return /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html);
}

export function isRedirectStub(html) {
  return /<meta[^>]*http-equiv="refresh"/i.test(html);
}

export function jsonLdBlocks(html) {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
}

/** Every href on the page (a and area), with the element's attributes. */
export function hrefs(html) {
  const body = html.replace(/<head[\s\S]*?<\/head>/i, '');
  return [...body.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)].map((m) => decode(m[1]));
}

export function ids(html) {
  return new Set([...html.matchAll(/\sid="([^"]+)"/gi)].map((m) => decode(m[1])));
}

export function h1Count(html) {
  return (html.match(/<h1[\s>]/gi) ?? []).length;
}

/** Sitemap URLs from dist/sitemap-*.xml, as paths. */
export function sitemapPaths() {
  const files = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  const paths = [];
  for (const f of files) {
    const xml = readFileSync(join(DIST, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) paths.push(new URL(m[1]).pathname);
  }
  return paths;
}
