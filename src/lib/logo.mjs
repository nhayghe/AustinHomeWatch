/**
 * The Austin Managed Home Watch mark ("Gable Tag"): a key tag cut in the
 * shape of a house, whose punched eyelet is a keyhole. Single source of
 * truth for the geometry. Read by src/components/Logo.astro (inline SVG in
 * the header and footer) and by scripts/build-logo.mjs and
 * scripts/build-og.mjs (every file under public/).
 *
 * Grid: 64 x 64. The tag spans x 6-58, y 5-59. The keyhole is a true
 * knockout (fill-rule evenodd), so the mark needs no background color.
 *
 * Rules
 * - Clear space: 12 units (the keyhole head diameter, about 1/5 of the mark)
 *   on every side.
 * - Ring: 2.5 units wide, 2.5 units off the keyhole head, open at the bottom
 *   so it never touches the slot.
 * - Under 24px use the small cut: no ring, larger keyhole.
 * - Ring color follows the tag, not the page: brass-400 on a green tag,
 *   brass-600 on a stock tag. One-color versions drop the ring.
 */

export const MARK_VIEWBOX = '0 0 64 64';

const TAG = 'M23 5h18l17 17v37H6V22z';

/** Tag with the keyhole knocked out. Fill with fill-rule="evenodd". */
export const MARK_BODY = `${TAG}M32 22.5a6.5 6.5 0 0 1 3.6 11.9L37.500 48h-11l1.900-13.600A6.500 6.500 0 0 1 32 22.500z`;

/** The brass eyelet ring: a stroke, 2.5 wide, butt caps, no fill. */
export const MARK_RING = 'M25.500 36.930A10.250 10.250 0 1 1 38.500 36.930';
export const MARK_RING_WIDTH = 2.5;

/** Small cut for 16-24px: bigger keyhole, no ring. */
export const MARK_BODY_SMALL = `${TAG}M32 19.500a8.500 8.500 0 0 1 4.700 15.580L39.500 52h-15l2.800-16.920A8.500 8.500 0 0 1 32 19.500z`;

export const LOGO_COLORS = {
  green: '#1b3f36', // cabinet-800
  stock: '#fbf8f2', // stock-50
  ink: '#1a2420', // ink-900
  inkSoft: '#485650', // ink-600
  greenSoft: '#bcd3c7', // cabinet-200
  brassOnGreen: '#b9975b', // brass-400
  brassOnStock: '#8e7240', // brass-600
};

/**
 * Inner SVG markup for the mark on the 64 grid.
 * @param {{ fg: string, ring?: string | null, small?: boolean }} opts
 *   fg: tag color. ring: ring color, or null for a one-color mark.
 */
export function markInner({ fg, ring = null, small = false }) {
  if (small) return `<path fill="${fg}" fill-rule="evenodd" d="${MARK_BODY_SMALL}"/>`;
  return (
    `<path fill="${fg}" fill-rule="evenodd" d="${MARK_BODY}"/>` +
    (ring ? `<path fill="none" stroke="${ring}" stroke-width="${MARK_RING_WIDTH}" d="${MARK_RING}"/>` : '')
  );
}
