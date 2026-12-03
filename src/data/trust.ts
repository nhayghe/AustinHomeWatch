/**
 * Trust stack (PLAN 7.2). Only `confirmed: true` items render. Unconfirmed
 * slots exist so the owner can flip them once a fact is true IN WRITING.
 * Never add a substitute claim for an unconfirmed slot.
 *
 * Austin Managed is NOT insured, NOT bonded, NOT NHWA accredited
 * (CONVENTIONS section 1). Do not flip `insured-partners` until the owner
 * confirms coverage exists, and then reword it to exactly what is true.
 */

export type TrustIcon = 'camera' | 'pin' | 'home' | 'doc';

export interface TrustItem {
  id: string;
  label: string;
  icon: TrustIcon;
  confirmed: boolean;
}

export const trustItems: TrustItem[] = [
  { id: 'photo-report', label: 'Photo report after every visit', icon: 'camera', confirmed: true },
  { id: 'gps-timestamp', label: 'GPS and timestamp on every report', icon: 'pin', confirmed: true },
  // PENDING owner confirmation (PLAN 11). Renders nothing while false.
  { id: 'insured-partners', label: '', icon: 'doc', confirmed: false },
  // PENDING owner decision on contract terms (PLAN 11). Renders nothing while false.
  { id: 'contract-terms', label: '', icon: 'doc', confirmed: false },
  { id: 'local', label: 'Local Austin company', icon: 'home', confirmed: true },
];

export const confirmedTrustItems = trustItems.filter((t) => t.confirmed && t.label.trim() !== '');
