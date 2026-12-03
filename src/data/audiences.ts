/**
 * The six audiences (PLAN 5.3), in the order the home page and the
 * /who-we-serve/ hub list them. This is the fallback name and summary for an
 * audience whose collection entry is not published yet: AudienceTags with
 * `planned` shows all six and links an unbuilt one to its anchored section on
 * the hub (/who-we-serve/#<slug>) until its own page exists. A published
 * entry in src/content/audiences/ always wins for name and summary.
 */

export interface AudienceInfo {
  slug: string;
  name: string;
  summary: string;
}

export const AUDIENCES: AudienceInfo[] = [
  {
    slug: 'second-home-owners',
    name: 'Second-home owners',
    summary: 'A lake house or Hill Country place you use a few weeks a year, checked between your trips.',
  },
  {
    slug: 'snowbirds',
    name: 'Snowbirds',
    summary: 'Gone for the season. The house is checked on schedule until you are back.',
  },
  {
    slug: 'vacant-homes-for-sale',
    name: 'Vacant homes for sale',
    summary: 'Listed and empty. Leaks and storm damage caught before a buyer walks in.',
  },
  {
    slug: 'probate-and-estate-homes',
    name: 'Probate and estate homes',
    summary: 'A dated photo record for the estate file, for executors who live out of town.',
  },
  {
    slug: 'relocating-away',
    name: 'Relocating away',
    summary: 'You moved and the Austin house has not sold yet.',
  },
  {
    slug: 'extended-travel',
    name: 'Extended travel',
    summary: 'Away for a work assignment, a sabbatical or a long trip.',
  },
];

export const AUDIENCE_SLUGS = AUDIENCES.map((a) => a.slug);
