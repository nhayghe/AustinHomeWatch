/**
 * Published collection entries, sorted. This is the only module that filters
 * on `published`; everything else (links, grids, map, form city list, routes)
 * reads from here so an unpublished entry never leaks.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Location = CollectionEntry<'locations'>;
export type Audience = CollectionEntry<'audiences'>;
export type Guide = CollectionEntry<'guides'>;
export type RegionId = Location['data']['region'];

export const REGIONS: { id: RegionId; label: string }[] = [
  { id: 'austin', label: 'Austin' },
  { id: 'lake-travis', label: 'Lake Travis' },
  { id: 'north', label: 'North of Austin' },
  { id: 'hill-country-southwest', label: 'Hill Country and southwest' },
];

const byTierThenName = (a: Location, b: Location) =>
  a.data.tier - b.data.tier || a.data.name.localeCompare(b.data.name);

const guideNumber = (g: Guide) => Number(g.data.number.slice(1));

export const publishedLocations: Location[] = (await getCollection('locations', (e) => e.data.published)).sort(
  byTierThenName,
);

export const publishedAudiences: Audience[] = (await getCollection('audiences', (e) => e.data.published)).sort(
  (a, b) => a.data.name.localeCompare(b.data.name),
);

export const publishedGuides: Guide[] = (await getCollection('guides', (e) => e.data.published)).sort(
  (a, b) => guideNumber(a) - guideNumber(b),
);

export function getLocation(slug: string): Location | undefined {
  return publishedLocations.find((l) => l.data.slug === slug);
}
export function getAudience(slug: string): Audience | undefined {
  return publishedAudiences.find((a) => a.data.slug === slug);
}
export function getGuide(slug: string): Guide | undefined {
  return publishedGuides.find((g) => g.data.slug === slug);
}

/** Published locations grouped by region, in REGIONS order, empty regions dropped. */
export function locationsByRegion(list: Location[] = publishedLocations) {
  return REGIONS.map((region) => ({
    ...region,
    locations: list.filter((l) => l.data.region === region.id).sort((a, b) => a.data.name.localeCompare(b.data.name)),
  })).filter((g) => g.locations.length > 0);
}

export function regionLabel(id: RegionId): string {
  return REGIONS.find((r) => r.id === id)?.label ?? id;
}
