/**
 * Real client reviews only, added by the owner with the client's permission.
 * Empty today. NEVER add placeholder, sample, or paraphrased reviews.
 * ReviewsWall renders nothing while this is empty (or an honest empty state
 * when `showEmptyState` is set). No review or rating schema is emitted.
 */

export interface Review {
  /** As the reviewer chose to be named, e.g. "Linda R." */
  author: string;
  /** City or area, optional. */
  area?: string;
  /** ISO date the review was left. */
  date: string;
  /** Exact review text. No edits beyond trimming. */
  text: string;
  /** Where it was left, e.g. "Google". */
  source: string;
  /** Link to the original review, if public. */
  url?: string;
}

export const reviews: Review[] = [];
