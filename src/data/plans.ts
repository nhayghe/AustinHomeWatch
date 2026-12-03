/**
 * The three plans and the add-on anchor. Decided facts (CONVENTIONS section 1):
 * $150 / $250 / $350 a month, add-ons "from $95". Never retype a price in a
 * page: import from here. No other prices, discounts, fees or trials exist.
 */

export interface Plan {
  /** Stable id, used for data-plan analytics and ?plan= on consult links. */
  id: 'monthly' | 'twice-monthly' | 'weekly';
  /** Short plan name shown on the tag. */
  name: string;
  /** Monthly price in USD. */
  price: number;
  /** Visit cadence, human readable. */
  visits: string;
  /** One line on who the plan suits. */
  fit: string;
  /** What is included. Facts only. */
  includes: string[];
  /** The one flagged plan. */
  popular: boolean;
}

/** Included on every plan. */
export const INCLUDED_EVERY_PLAN = [
  'The full checklist, inside and out',
  'Timestamped, GPS-verified photo report after every visit',
  'Vendor coordination when something needs a repair',
  'One monthly bill',
] as const;

export const plans: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 150,
    visits: '1 visit a month',
    fit: 'For a home that sits empty between your own regular trips back.',
    includes: [...INCLUDED_EVERY_PLAN],
    popular: false,
  },
  {
    id: 'twice-monthly',
    name: 'Twice a month',
    price: 250,
    visits: '2 visits a month',
    fit: 'For second homes and long trips, with visits about two weeks apart.',
    includes: [...INCLUDED_EVERY_PLAN],
    popular: true,
  },
  {
    id: 'weekly',
    name: 'Weekly',
    price: 350,
    visits: 'Weekly visits',
    fit: 'For homes empty for months, or when your policy asks for checks every 7 to 14 days.',
    includes: [...INCLUDED_EVERY_PLAN],
    popular: false,
  },
];

export const ADD_ON_FROM = 95;
export const ADD_ON_NOTE = `Add-ons from $${ADD_ON_FROM}: post-storm checks, pre-arrival prep and vendor meets.`;
export const POPULAR_LABEL = 'Most popular';

export const priceLabel = (plan: Plan) => `$${plan.price}`;
export const lowestPrice = Math.min(...plans.map((p) => p.price));
export const highestPrice = Math.max(...plans.map((p) => p.price));
/** "$150–$350 a month" (en dash is allowed in numeric ranges). */
export const priceRangeLabel = `$${lowestPrice}–$${highestPrice} a month`;
