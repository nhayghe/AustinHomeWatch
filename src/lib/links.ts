/**
 * Link registry. Every internal link on the site passes through href() so a
 * link to a page that does not exist yet is dropped instead of shipped broken.
 *
 * Routes that exist =
 *   static pages found in src/pages (import.meta.glob, dynamic [param] files
 *   and _partials excluded)
 *   + published collection entries (src/lib/content.ts)
 *   + redirect aliases whose target exists.
 */
import { publishedAudiences, publishedGuides, publishedLocations } from './content';
import { route, ROUTES } from '../data/site';

// Keys only; the lazy importers are never called.
const pageFiles = Object.keys(import.meta.glob('/src/pages/**/*.{astro,md,mdx}'));

function fileToRoute(file: string): string | null {
  const rel = file.replace(/^\/src\/pages/, '').replace(/\.(astro|md|mdx)$/, '');
  if (rel.includes('[') || rel.split('/').some((seg) => seg.startsWith('_'))) return null;
  if (/^\/(404|500)$/.test(rel)) return null;
  const path = rel.replace(/\/index$/, '') || '/';
  return path === '/' ? '/' : `${path}/`;
}

const staticRoutes = pageFiles.map(fileToRoute).filter((r): r is string => r !== null);

const collectionRoutes = [
  ...publishedLocations.map((e) => route.location(e.data.slug)),
  ...publishedAudiences.map((e) => route.audience(e.data.slug)),
  ...publishedGuides.map((e) => route.guide(e.data.slug)),
];

const routes = new Set<string>([...staticRoutes, ...collectionRoutes]);

/** Short aliases that redirect to a canonical page (astro.config redirects). */
const ALIASES: Record<string, string> = { '/pricing/': ROUTES.pricing };

/** All routes that exist in this build, sorted. */
export const knownRoutes: string[] = [...routes].sort();

function normalizePath(path: string): string {
  if (!path.startsWith('/')) path = `/${path}`;
  const last = path.split('/').pop() ?? '';
  if (!path.endsWith('/') && !last.includes('.')) path = `${path}/`;
  return path;
}

/** True when the internal path (no hash or query) exists in this build. */
export function hasRoute(path: string): boolean {
  return routes.has(normalizePath(path));
}

/**
 * Resolve a link target.
 * - Internal path ("/home-watch/pricing/", "/faq/#keys", "/book-a-consult/?plan=weekly"):
 *   returns the normalized path when the page exists, otherwise null.
 * - Aliases resolve to their canonical target ("/pricing/" -> "/home-watch/pricing/").
 * - "#anchor", http(s):, mailto:, tel: are returned unchanged.
 * Components must drop (or render as plain text) anything that returns null.
 */
export function href(target: string | null | undefined): string | null {
  if (!target) return null;
  if (/^(https?:|mailto:|tel:|#)/.test(target)) return target;
  const match = target.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const base = normalizePath(match?.[1] || '/');
  const suffix = `${match?.[2] ?? ''}${match?.[3] ?? ''}`;
  // Files under public/downloads/ (the checklist PDF) are served as-is; they
  // are not routes, so pass them through. check:links verifies they exist in dist/.
  if (base.startsWith('/downloads/')) return `${base}${suffix}`;
  const canonical = ALIASES[base] ?? base;
  return routes.has(canonical) ? `${canonical}${suffix}` : null;
}

export interface Link {
  href: string;
  label: string;
  /** Optional one-line description for lists. */
  description?: string;
}

/** A Link when the target exists, otherwise null. */
export function link(target: string, label: string, description?: string): Link | null {
  const resolved = href(target);
  return resolved ? { href: resolved, label, ...(description ? { description } : {}) } : null;
}

/** Resolve a list of links, dropping targets that do not exist and duplicates. */
export function links(items: Array<{ href: string; label: string; description?: string }>): Link[] {
  const seen = new Set<string>();
  const out: Link[] = [];
  for (const item of items) {
    const l = link(item.href, item.label, item.description);
    if (l && !seen.has(l.href)) {
      seen.add(l.href);
      out.push(l);
    }
  }
  return out;
}

/** Links to published locations by slug, labelled with the city name. */
export function locationLinks(slugs: string[]): Link[] {
  return slugs
    .map((s) => publishedLocations.find((l) => l.data.slug === s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
    .map((l) => ({ href: route.location(l.data.slug), label: l.data.name }));
}

/** Links to published audiences by slug, labelled with the audience name. */
export function audienceLinks(slugs: string[]): Link[] {
  return slugs
    .map((s) => publishedAudiences.find((a) => a.data.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ href: route.audience(a.data.slug), label: a.data.name, description: a.data.summary }));
}

/** Links to published guides by slug, labelled with the guide H1. */
export function guideLinks(slugs: string[]): Link[] {
  return slugs
    .map((s) => publishedGuides.find((g) => g.data.slug === s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => ({ href: route.guide(g.data.slug), label: g.data.h1, description: g.data.summary }));
}
