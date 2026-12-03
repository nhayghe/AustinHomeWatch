/**
 * Geography for the service-area schematic. City coordinates live in each
 * location's data file (lat, lon); this file holds only the water line and
 * the fixed map frame, so the map does not shift as cities are published.
 */

/** Map frame in degrees. Fixed so publishing a city never re-projects the map. */
export const MAP_BOUNDS = { latMin: 30.06, latMax: 30.72, lonMin: -98.36, lonMax: -97.5 };

/** Colorado River / Lake Travis / Lake Austin, west to east: [lat, lon]. */
export const RIVER: [number, number][] = [
  [30.57, -98.27], // Marble Falls
  [30.47, -98.12], // Spicewood
  [30.45, -98.02],
  [30.46, -97.95], // Lago Vista / Jonestown
  [30.392, -97.907], // Mansfield Dam
  [30.33, -97.83], // Lake Austin
  [30.26, -97.74], // downtown Austin
  [30.22, -97.6], // east
];

/** Index range of RIVER drawn as the wide lake (Spicewood to Mansfield Dam). */
export const LAKE_TRAVIS_RANGE: [number, number] = [1, 4];

/** Water labels: [lat, lon, text]. Placed before city labels to avoid overlap. */
export const WATER_LABELS: [number, number, string][] = [
  [30.41, -98.08, 'Lake Travis'],
  [30.2, -97.66, 'Colorado River'],
];
