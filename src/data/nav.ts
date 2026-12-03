/**
 * Header and footer navigation. Every href passes through href() in
 * src/lib/links.ts at render time, so entries for pages that do not exist
 * yet are dropped (never rendered as broken links). Add pages here freely.
 */
import { ROUTES } from './site';

export interface NavItem {
  label: string;
  href: string;
}

/** Header primary nav (PLAN 7.2). Order is fixed. */
export const primaryNav: NavItem[] = [
  { label: 'Home Watch', href: ROUTES.pillar },
  { label: 'Service Areas', href: ROUTES.serviceAreas },
  { label: 'Who We Serve', href: ROUTES.whoWeServe },
  { label: 'Learn', href: ROUTES.learn },
  { label: 'Pricing', href: ROUTES.pricing },
];

export interface FooterColumn {
  heading: string;
  /** Column heading link (pillar hub). */
  href?: string;
  items: NavItem[];
}

/** Footer pillar columns. Service-area cities are added from the collection. */
export const footerColumns: FooterColumn[] = [
  {
    heading: 'Home Watch',
    href: ROUTES.pillar,
    items: [
      { label: 'What a visit includes', href: ROUTES.whatsIncluded },
      { label: 'How it works', href: ROUTES.howItWorks },
      { label: 'Plans and pricing', href: ROUTES.pricing },
      { label: 'Sample visit report', href: ROUTES.reports },
      { label: 'Add-on services', href: ROUTES.addOns },
      { label: 'Home watch vs house sitter', href: ROUTES.vsHouseSitter },
    ],
  },
  {
    heading: 'Who We Serve',
    href: ROUTES.whoWeServe,
    items: [
      { label: 'Second-home owners', href: '/who-we-serve/second-home-owners/' },
      { label: 'Snowbirds', href: '/who-we-serve/snowbirds/' },
      { label: 'Vacant homes for sale', href: '/who-we-serve/vacant-homes-for-sale/' },
      { label: 'Probate and estate homes', href: '/who-we-serve/probate-and-estate-homes/' },
      { label: 'Relocating away', href: '/who-we-serve/relocating-away/' },
      { label: 'Extended travel', href: '/who-we-serve/extended-travel/' },
      { label: 'For Realtors', href: ROUTES.forRealtors },
    ],
  },
  {
    heading: 'Learn',
    href: ROUTES.learn,
    items: [
      { label: 'What is home watch?', href: '/learn/what-is-home-watch/' },
      { label: 'What home watch costs', href: '/learn/home-watch-cost/' },
      { label: 'Vacant home insurance in Texas', href: '/learn/vacant-home-insurance-texas/' },
      { label: 'Leaving your house empty', href: '/learn/leaving-your-house-empty-checklist/' },
      { label: 'Get the checklist', href: ROUTES.checklist },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About', href: ROUTES.about },
      { label: 'Reviews', href: ROUTES.reviews },
      { label: 'FAQ', href: ROUTES.faq },
      { label: 'Contact', href: ROUTES.contact },
      { label: 'Partners', href: ROUTES.partners },
      { label: 'Join our team', href: ROUTES.joinOurTeam },
      { label: 'Book a consult', href: ROUTES.book },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy', href: ROUTES.privacy },
  { label: 'Terms', href: ROUTES.terms },
];
