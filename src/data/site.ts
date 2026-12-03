/**
 * Site-wide constants: names, routes, fixed CTA labels, shared plain-language
 * lines. Import these; never retype a CTA label, a route, or the NAP string.
 */

export const SITE = {
  url: 'https://austinmanaged.com',
  domain: 'austinmanaged.com',
  /** Full business name. Use in NAP, schema, legal text. */
  name: 'Austin Managed Home Watch',
  /** Brand name. Use in titles ("... | Austin Managed") and the wordmark. */
  brand: 'Austin Managed',
  locality: 'Austin',
  region: 'Texas',
  regionCode: 'TX',
  founder: { name: 'Nick Hayghe', role: 'founder' },
  /** Byline used on guides. */
  byline: 'Nick Hayghe, founder',
  defaultOgImage: '/og-default.png',
  /** Square 512px brand mark for schema `logo` (scripts/build-og.mjs). */
  logo: '/logo.png',
  defaultDescription:
    'Austin Managed Home Watch checks your empty Austin-area home on a set schedule and sends a timestamped, GPS-verified photo report. Book a free consult.',
} as const;

/** Fixed CTA labels (CONVENTIONS section 2). Never write other CTA wording. */
export const CTA = {
  primary: 'Book a Free Home Watch Consult',
  primaryShort: 'Book a Free Consult',
  secondary: 'See Plans and Pricing',
  checklist: 'Get the Checklist',
} as const;

/** Every planned route. Links still go through href() in src/lib/links.ts. */
export const ROUTES = {
  home: '/',
  pillar: '/home-watch/',
  whatsIncluded: '/home-watch/whats-included/',
  howItWorks: '/home-watch/how-it-works/',
  pricing: '/home-watch/pricing/',
  reports: '/home-watch/reports/',
  addOns: '/home-watch/add-on-services/',
  vsHouseSitter: '/home-watch/vs-house-sitter/',
  serviceAreas: '/service-areas/',
  whoWeServe: '/who-we-serve/',
  learn: '/learn/',
  about: '/about/',
  reviews: '/reviews/',
  faq: '/faq/',
  contact: '/contact/',
  forRealtors: '/for-realtors/',
  partners: '/partners/',
  joinOurTeam: '/join-our-team/',
  book: '/book-a-consult/',
  checklist: '/get-the-checklist/',
  privacy: '/privacy/',
  terms: '/terms/',
  thankYouConsult: '/thank-you/consult/',
  thankYouChecklist: '/thank-you/checklist/',
  thankYouPartner: '/thank-you/partner/',
  thankYouApplication: '/thank-you/application/',
} as const;

export const route = {
  location: (slug: string) => `/service-areas/${slug}/`,
  audience: (slug: string) => `/who-we-serve/${slug}/`,
  guide: (slug: string) => `/learn/${slug}/`,
};

/**
 * NAP: one canonical string everywhere (PLAN section 8). The phone is added
 * by the Footer only when BUSINESS_PHONE is set.
 */
export const NAP = {
  name: SITE.name,
  area: 'Serving the Austin metro, Lake Travis and the near Hill Country',
  web: SITE.domain,
} as const;

/** First-use explainer for "home watch" (CONVENTIONS section 2). */
export const HOME_WATCH_DEFINITION = 'a scheduled visual inspection of your unoccupied home';

/** The plain "what we do not do" list (PLAN 1.2). */
export const NOT_WHAT_WE_DO = [
  { label: 'Property management', detail: 'No leasing, rent collection or tenants.' },
  { label: 'House sitting', detail: 'Nobody stays in your home.' },
  { label: 'Pet sitting', detail: 'We do not feed, walk or care for animals.' },
  { label: 'Security or alarm response', detail: 'We are not a patrol or a monitoring service.' },
  { label: 'Cleaning or landscaping', detail: 'We note what needs doing and can coordinate it.' },
  {
    label: 'Licensed trade work',
    detail: 'Plumbing, electrical and HVAC repairs go to licensed vendors. We coordinate the visit.',
  },
] as const;

/** One-sentence version for the footer. */
export const NOT_WHAT_WE_DO_LINE =
  'Austin Managed Home Watch is not property management, house sitting, pet sitting, security or alarm response, cleaning or landscaping. Repairs go to licensed vendors, and we coordinate them.';

/** Address-level coverage note (CONVENTIONS section 1). */
export const COVERAGE_NOTE = {
  heading: 'We confirm your address before you pay anything',
  body: 'Coverage is confirmed address by address. At the free consult we check that a vetted local partner can reach your home on your schedule, before any payment.',
} as const;

/** Undecided terms (CONVENTIONS section 1): the only allowed wording. */
export const TERMS_AT_CONSULT = 'Service terms are confirmed in writing at the consult, before service starts.';
