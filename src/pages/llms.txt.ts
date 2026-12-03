import type { APIRoute } from 'astro';
import { config } from '../config';
import { ADD_ON_FROM, INCLUDED_EVERY_PLAN, plans } from '../data/plans';
import { checklistGroups, checklistItemCount } from '../data/checklist';
import { COVERAGE_NOTE, NAP, NOT_WHAT_WE_DO, ROUTES, SITE, TERMS_AT_CONSULT, route } from '../data/site';
import { locationsByRegion, publishedAudiences, publishedGuides } from '../lib/content';
import { href } from '../lib/links';

/**
 * /llms.txt (llmstxt.org convention): a plain-markdown summary of the business
 * for AI assistants and answer engines. Generated from the same data the pages
 * use, so prices, published cities and page lists never drift from the site.
 * Facts only: nothing here that the site does not already say. Unpublished
 * (Tier 3) cities never appear because only published entries are read.
 */
const abs = (path: string) => new URL(path, SITE.url).toString();
/** A link line, or nothing when the page is not built. */
const link = (path: string, label: string, note?: string) =>
  href(path) ? [`- [${label}](${abs(path)})${note ? `: ${note}` : ''}`] : [];

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} is a home watch company in ${SITE.locality}, ${SITE.region}. Home watch is a scheduled visual inspection of an unoccupied home, with a timestamped, GPS-verified photo report sent to the owner after every visit.`,
    '',
    `- Business name: ${SITE.name} (short form: ${SITE.brand})`,
    `- Website: ${SITE.url}/`,
    `- Service area: ${NAP.area.replace(/^Serving /, '')}. A service-area business: visits happen at the owner's home, and there is no storefront.`,
    `- Founder: ${SITE.founder.name}`,
    ...(config.phoneDisplay ? [`- Phone: ${config.phoneDisplay}`] : []),
    ...(config.email ? [`- Email: ${config.email}`] : []),
    `- How to start: book a free home watch consult at ${abs(ROUTES.book)}`,
    '',
    '## What the service is',
    '',
    `A person walks the empty house inside and out against a published checklist of ${checklistItemCount} items (${checklistGroups.map((g) => g.title.toLowerCase()).join(', ')}), then sends a photo report with the time and a GPS check-in on it. When a visit finds a problem, the owner gets the photo and a plain note. If it needs a repair, a licensed vendor is lined up, the owner approves the visit, and the next report shows the fix.`,
    '',
    ...link(ROUTES.pillar, 'Home watch services', 'the service overview'),
    ...link(ROUTES.whatsIncluded, 'What a visit includes', `the full ${checklistItemCount}-item checklist`),
    ...link(ROUTES.howItWorks, 'How it works', 'from the free consult to the first report'),
    ...link(ROUTES.reports, 'Sample visit report', 'what the owner receives after every visit'),
    ...link(ROUTES.addOns, 'Add-on services', `from $${ADD_ON_FROM}: post-storm checks, pre-arrival prep and vendor meets`),
    ...link(ROUTES.vsHouseSitter, 'Home watch vs house sitter', 'how the two differ'),
    '',
    '## Plans and pricing',
    '',
    'Plans are billed monthly, in US dollars:',
    '',
    ...plans.map((p) => `- ${p.name}: $${p.price} a month, ${p.visits.toLowerCase()}. ${p.fit}`),
    '',
    `Every plan includes: ${INCLUDED_EVERY_PLAN.map((s) => s.charAt(0).toLowerCase() + s.slice(1)).join('; ')}. Add-ons start from $${ADD_ON_FROM}. ${TERMS_AT_CONSULT}`,
    '',
    ...link(ROUTES.pricing, 'Plans and pricing'),
    '',
    '## What it is not',
    '',
    ...NOT_WHAT_WE_DO.map((n) => `- Not ${n.label.charAt(0).toLowerCase() + n.label.slice(1)}. ${n.detail}`),
    '',
    '## Insurance and accreditation status',
    '',
    `${SITE.brand} does not currently carry its own business insurance or a bond, and it is not a member of or accredited by the National Home Watch Association. The site states this plainly in its FAQ. The service agreement is walked through at the consult, before any service starts or any payment is taken.`,
    '',
    ...link(ROUTES.faq, 'Frequently asked questions'),
    '',
    '## Service areas',
    '',
    `${COVERAGE_NOTE.body} Cities with a published page:`,
    '',
    ...locationsByRegion().flatMap((region) => [
      `### ${region.label}`,
      '',
      ...region.locations.map((l) => `- [Home watch in ${l.data.name}, TX](${abs(route.location(l.data.slug))})`),
      '',
    ]),
    ...link(ROUTES.serviceAreas, 'All service areas'),
    '',
    '## Who uses home watch',
    '',
    ...publishedAudiences.map((a) => `- [${a.data.name}](${abs(route.audience(a.data.slug))}): ${a.data.summary}`),
    ...link(ROUTES.forRealtors, 'For Realtors', 'home watch for vacant listings'),
    '',
    '## Guides',
    '',
    ...publishedGuides.map((g) => `- [${g.data.h1}](${abs(route.guide(g.data.slug))}): ${g.data.summary}`),
    '',
    '## Company and contact',
    '',
    ...link(ROUTES.about, `About ${SITE.name}`),
    ...link(ROUTES.book, 'Book a free home watch consult'),
    ...link(ROUTES.contact, 'Contact'),
    ...link(ROUTES.checklist, 'Free home watch checklist for Texas homes'),
    ...link(ROUTES.reviews, 'Reviews'),
    ...link(ROUTES.partners, 'Referral partners'),
    ...link(ROUTES.joinOurTeam, 'Join our team'),
    ...link(ROUTES.privacy, 'Privacy policy'),
    ...link(ROUTES.terms, 'Terms'),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
