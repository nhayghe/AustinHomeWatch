/**
 * JSON-LD builders. Pages never hand-write JSON-LD: pass the output of these
 * to BaseLayout's `jsonLd` prop (an array). Faq.astro emits its own FAQPage
 * block from the same items it renders.
 *
 * Hard rules (CONVENTIONS section 1): the business is a service-area business
 * with NO street address, NO telephone unless BUSINESS_PHONE is set, NO
 * aggregateRating or review, NO insurance, award or accreditation properties.
 */
import { config } from '../config';
import { SITE } from '../data/site';
import { plans, type Plan } from '../data/plans';
import { publishedLocations } from './content';
import { toPlainText } from './markdown';

type Json = Record<string, unknown>;

export const BUSINESS_ID = `${SITE.url}/#business`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const FOUNDER_ID = `${SITE.url}/#founder`;

export const absoluteUrl = (path: string) => new URL(path, SITE.url).toString();

const texas = { '@type': 'State', name: 'Texas' };

/** A City node for areaServed. */
export function city(name: string): Json {
  return { '@type': 'City', name, containedInPlace: texas };
}

/** Published cities, or the metro when none are published yet. */
function serviceArea(): Json[] {
  const cities = publishedLocations.map((l) => city(l.data.name));
  return cities.length ? cities : [city('Austin')];
}

function founder(): Json {
  return { '@type': 'Person', '@id': FOUNDER_ID, name: SITE.founder.name, jobTitle: 'Founder' };
}

/** Minimal provider reference used inside Service and Article. */
function providerRef(): Json {
  return { '@type': 'LocalBusiness', '@id': BUSINESS_ID, name: SITE.name, url: `${SITE.url}/` };
}

/** Homepage business node: service-area business, no address. */
export function localBusiness(opts: { description?: string } = {}): Json {
  const node: Json = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: SITE.name,
    alternateName: SITE.brand,
    url: `${SITE.url}/`,
    description: opts.description ?? SITE.defaultDescription,
    image: absoluteUrl(SITE.defaultOgImage),
    areaServed: serviceArea(),
    founder: founder(),
    priceRange: `$${Math.min(...plans.map((p) => p.price))}-$${Math.max(...plans.map((p) => p.price))} per month`,
  };
  if (config.phoneE164) node.telephone = config.phoneE164;
  if (config.email) node.email = config.email;
  return node;
}

export function webSite(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

/** Offers from src/data/plans.ts (real prices only). */
export function planOffers(list: Plan[] = plans): Json[] {
  return list.map((p) => ({
    '@type': 'Offer',
    name: `${p.name} home watch plan, ${p.visits}`,
    price: p.price.toFixed(2),
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: p.price.toFixed(2),
      priceCurrency: 'USD',
      unitCode: 'MON',
      unitText: 'month',
    },
    availability: 'https://schema.org/InStock',
  }));
}

export interface ServiceOptions {
  name: string;
  description: string;
  /** Page path, e.g. "/home-watch/". */
  path: string;
  /** City name(s); defaults to every published city. */
  areaServed?: string | string[];
  serviceType?: string;
  /** true = the three plans as Offers. */
  offers?: boolean;
}

export function service(opts: ServiceOptions): Json {
  const area = opts.areaServed
    ? (Array.isArray(opts.areaServed) ? opts.areaServed : [opts.areaServed]).map(city)
    : serviceArea();
  const node: Json = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    serviceType: opts.serviceType ?? 'Home watch',
    provider: providerRef(),
    areaServed: area,
  };
  if (opts.offers) node.offers = planOffers();
  return node;
}

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQPage from the same items Faq.astro renders. Answers become plain text. */
export function faqPage(items: FaqItem[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: toPlainText(item.q),
      acceptedAnswer: { '@type': 'Answer', text: toPlainText(item.a) },
    })),
  };
}

export interface Crumb {
  label: string;
  /** Path; omitted on the current page. */
  href?: string;
}

/** BreadcrumbList. `crumbs` excludes Home (added here). Absolute URLs only. */
export function breadcrumbList(crumbs: Crumb[], currentPath: string): Json {
  const all = [{ label: 'Home', href: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href ?? currentPath),
    })),
  };
}

export interface ArticleOptions {
  headline: string;
  description: string;
  path: string;
  datePublished: Date;
  dateModified?: Date;
}

export function article(opts: ArticleOptions): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: absoluteUrl(opts.path),
    image: absoluteUrl(SITE.defaultOgImage),
    datePublished: opts.datePublished.toISOString().slice(0, 10),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString().slice(0, 10),
    author: founder(),
    publisher: providerRef(),
    inLanguage: 'en-US',
  };
}
