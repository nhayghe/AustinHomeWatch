/**
 * The published visit checklist (PLAN 1.2 and 5.1 A2). Single source for the
 * checklist page, the checklist summary, the sample report and the lead
 * magnet. Pages print `checklistItemCount`; never hardcode the number.
 *
 * `why` is a one-line, Texas-specific reason on the highest-risk items.
 * Facts only: no statistics that are not in research/MARKET-RESEARCH.md.
 * `conditional` marks items that apply only where the feature exists
 * (pool, well, septic, generator, irrigation).
 */

export interface ChecklistItem {
  id: string;
  label: string;
  why?: string;
  conditional?: boolean;
}

export interface ChecklistGroup {
  id: 'exterior' | 'interior' | 'systems' | 'water' | 'security' | 'pool-exterior-systems';
  title: string;
  /** One line describing the group. */
  summary: string;
  items: ChecklistItem[];
}

export const checklistGroups: ChecklistGroup[] = [
  {
    id: 'exterior',
    title: 'Exterior',
    summary: 'A full walk around the house and lot.',
    items: [
      { id: 'ext-perimeter', label: 'Walk the full perimeter of the house and lot' },
      {
        id: 'ext-roof',
        label: 'Roofline, shingles and flashing, checked from the ground',
        why: 'Spring hail and summer wind loosen shingles; a missing one lets rain into the attic of a house nobody is in.',
      },
      { id: 'ext-gutters', label: 'Gutters and downspouts attached and draining away from the house' },
      { id: 'ext-siding', label: 'Siding, trim, stone and stucco for cracks, gaps or impact marks' },
      {
        id: 'ext-foundation',
        label: 'Foundation edges for new cracks or soil pulling away',
        why: 'Central Texas clay shrinks in drought and swells after rain, and new foundation cracks show it first.',
      },
      { id: 'ext-drainage', label: 'Standing water or erosion near the foundation after rain' },
      { id: 'ext-trees', label: 'Trees and limbs over the roof, fences or power lines' },
      { id: 'ext-fences', label: 'Fences and gates closed, latched and standing' },
      {
        id: 'ext-pests',
        label: 'Outside pest signs: wasp nests, fire ant mounds at entries, rodent gaps',
      },
      { id: 'ext-lights', label: 'Exterior lights and timers working as set' },
    ],
  },
  {
    id: 'interior',
    title: 'Interior',
    summary: 'Every room, closet and bathroom, on every visit.',
    items: [
      { id: 'int-rooms', label: 'Walk every room, closet, bathroom and the garage' },
      {
        id: 'int-ceilings',
        label: 'Ceilings and walls for water stains, bubbling paint or new cracks',
        why: 'A ceiling stain under an attic AC or water heater is often the first sign of a slow leak.',
      },
      { id: 'int-floors', label: 'Floors for warping, stains or soft spots' },
      {
        id: 'int-odors',
        label: 'Musty, gas, sewer or other unusual odors',
        why: 'In a closed-up house in Texas humidity, a musty smell usually means moisture somewhere it should not be.',
      },
      { id: 'int-pests', label: 'Droppings, insects or nests indoors' },
      { id: 'int-windows', label: 'Window glass intact, no condensation between panes or on sills' },
      { id: 'int-fridge', label: 'Refrigerator and freezer running and cold' },
      { id: 'int-appliances', label: 'Stove, oven, dishwasher, washer and dryer off or as you left them' },
      { id: 'int-detectors', label: 'Smoke and CO detectors quiet, no low-battery chirps' },
      { id: 'int-as-left', label: 'Blinds, lamps and timers as you left them' },
    ],
  },
  {
    id: 'systems',
    title: 'Systems',
    summary: 'Heating, cooling, power and the things that run on it.',
    items: [
      {
        id: 'sys-hvac',
        label: 'AC or heat running and holding the set temperature, reading photographed',
        why: 'An AC that quits in August lets heat and humidity build in a closed house, which feeds mold and warps wood.',
      },
      { id: 'sys-thermostat', label: 'Thermostat settings, schedule and batteries' },
      {
        id: 'sys-condensate',
        label: 'AC condensate drain line and overflow pan clear',
        why: 'Texas humidity keeps the AC pulling water all summer; a clogged drain line overflows into ceilings and closets.',
      },
      { id: 'sys-condenser', label: 'Outdoor AC unit running and clear of debris' },
      { id: 'sys-filter', label: 'Air filter condition noted' },
      { id: 'sys-panel', label: 'Electrical panel: no tripped breakers' },
      {
        id: 'sys-gfci',
        label: 'GFCI outlets reset where tripped: kitchen, baths, garage, exterior',
        why: 'A tripped GFCI can quietly cut power to a garage fridge or freezer.',
      },
      { id: 'sys-garage-door', label: 'Garage door opener and safety sensors working' },
      { id: 'sys-network', label: 'Internet router, cameras and smart-home hub powered on' },
    ],
  },
  {
    id: 'water',
    title: 'Water',
    summary: 'Where most empty-house damage starts.',
    items: [
      {
        id: 'wat-heater',
        label: 'Water heater: no leaks, drain pan dry',
        why: 'Tank heaters in attics and closets often drip before they fail; a wet pan is the early warning.',
      },
      { id: 'wat-relief', label: 'Water heater relief valve line not dripping' },
      { id: 'wat-sinks', label: 'Under every sink: supply lines, shutoffs and drains dry' },
      { id: 'wat-toilets', label: 'Toilets flushed, not running, dry at the base' },
      {
        id: 'wat-traps',
        label: 'Water run briefly at every fixture to keep drain traps full',
        why: 'Drain traps dry out in an empty house, which lets sewer gas and insects in.',
      },
      {
        id: 'wat-icemaker',
        label: 'Ice maker and fridge water line dry, no drips behind the fridge',
        why: 'Plastic ice maker lines crack with age and can leak behind a fridge for weeks before anyone sees it.',
      },
      { id: 'wat-washer', label: 'Washing machine hoses dry and not bulging' },
      { id: 'wat-shutoff', label: 'Main water shutoff located and reachable' },
      {
        id: 'wat-hose-bibs',
        label: 'Outdoor faucets and backflow preventer covered in freeze season',
        why: 'Exposed outdoor faucets and backflow preventers are the first to split in a hard freeze, as many Texans saw in February 2021.',
      },
      {
        id: 'wat-exposed-pipes',
        label: 'Pipes in attics, garages and exterior walls checked after a freeze',
        why: 'Older homes and pier-and-beam houses often run pipes through unheated space, where a hard freeze splits them.',
      },
      {
        id: 'wat-irrigation',
        label: 'Irrigation running on schedule only, no broken heads or soggy spots',
        why: 'A broken sprinkler head can run on every cycle for weeks with nobody home to see it.',
        conditional: true,
      },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    summary: 'Signs that someone has been there, or that nobody has.',
    items: [
      { id: 'sec-doors', label: 'Every exterior door locked, deadbolts set' },
      { id: 'sec-windows', label: 'Windows locked, no broken glass or pry marks' },
      { id: 'sec-garage', label: 'Garage doors down and secured' },
      {
        id: 'sec-mail',
        label: 'Mail, packages, flyers and door hangers collected',
        why: 'A pile of flyers on the porch is one of the clearest signs that nobody is home.',
      },
      { id: 'sec-entry', label: 'Signs of entry, tampering or someone staying in the house' },
      { id: 'sec-alarm', label: 'Alarm panel status noted, set as you instruct' },
      { id: 'sec-vehicles', label: 'Vehicles left on site present, no visible damage' },
    ],
  },
  {
    id: 'pool-exterior-systems',
    title: 'Pool and exterior systems',
    summary: 'Checked where your property has them.',
    items: [
      { id: 'pool-equipment', label: 'Pool pump and filter running, no leaks at the equipment pad', conditional: true },
      {
        id: 'pool-level',
        label: 'Pool water level in the normal range',
        why: 'Summer evaporation drops Texas pool levels quickly, and a pump that runs dry can burn out.',
        conditional: true,
      },
      { id: 'pool-water', label: 'Pool water clarity and debris noted for your pool service', conditional: true },
      { id: 'pool-barrier', label: 'Pool gate, fence and spa cover closed and secure', conditional: true },
      {
        id: 'ext-septic',
        label: 'Septic area: no odor or soggy ground',
        why: 'Much of the Hill Country is on septic; wet ground or odor over the drain field needs a vendor look.',
        conditional: true,
      },
      { id: 'ext-well', label: 'Well pump and pressure tank: no leaks, pressure holding', conditional: true },
      { id: 'ext-generator', label: 'Standby generator: no fault lights, exercise schedule running', conditional: true },
      { id: 'ext-propane', label: 'Propane tank gauge level noted', conditional: true },
    ],
  },
];

export const checklistItems: ChecklistItem[] = checklistGroups.flatMap((g) => g.items);

/** Total number of checklist items. Pages print this; never hardcode it. */
export const checklistItemCount: number = checklistItems.length;

/** Items with a Texas-specific reason: the highest-risk checks. */
export const highRiskItems: ChecklistItem[] = checklistItems.filter((i) => i.why);

export function getChecklistGroup(id: ChecklistGroup['id']): ChecklistGroup {
  const group = checklistGroups.find((g) => g.id === id);
  if (!group) throw new Error(`Unknown checklist group: ${id}`);
  return group;
}

export function getChecklistItem(id: string): ChecklistItem {
  const item = checklistItems.find((i) => i.id === id);
  if (!item) throw new Error(`Unknown checklist item: ${id}`);
  return item;
}
