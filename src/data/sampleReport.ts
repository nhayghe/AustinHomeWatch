/**
 * The fictional sample visit report. Clearly labelled as a sample with a
 * made-up address. Item results come from the real checklist
 * (src/data/checklist.ts), so the report always matches the published list.
 * Coordinates are rounded and labelled as a sample.
 */
import { checklistGroups, type ChecklistGroup, type ChecklistItem } from './checklist';

export const SAMPLE_LABEL = 'Sample report. Fictional address.';

/** Features this fictional house does not have: those items read "Not at this house". */
const notPresent = new Set(['ext-septic', 'ext-well', 'ext-generator', 'ext-propane']);

export const sampleFlag = {
  itemId: 'sys-condensate',
  title: 'AC condensate drain line slow to clear',
  note: 'Water standing in the secondary pan under the attic air handler. The primary drain line is draining slowly. No staining on the ceiling below.',
  photo: 2,
  actions: [
    { time: '10:24 AM', text: 'Owner notified by text, photo 2 attached' },
    { time: '10:31 AM', text: 'Licensed HVAC vendor visit coordinated for Thursday morning, owner approved' },
    { time: '10:33 AM', text: 'Pan photographed again before leaving; nothing overflowing' },
  ],
};

export type ItemResult = 'clear' | 'flagged' | 'na';

export interface SampleGroup {
  group: ChecklistGroup;
  items: (ChecklistItem & { result: ItemResult })[];
  checked: number;
  clear: number;
  flagged: number;
}

export const sampleGroups: SampleGroup[] = checklistGroups.map((group) => {
  const items = group.items.map((item) => ({
    ...item,
    result: (item.id === sampleFlag.itemId ? 'flagged' : notPresent.has(item.id) ? 'na' : 'clear') as ItemResult,
  }));
  const checked = items.filter((i) => i.result !== 'na').length;
  const flagged = items.filter((i) => i.result === 'flagged').length;
  return { group, items, checked, clear: checked - flagged, flagged };
});

const totals = sampleGroups.reduce(
  (acc, g) => ({ checked: acc.checked + g.checked, clear: acc.clear + g.clear, flagged: acc.flagged + g.flagged }),
  { checked: 0, clear: 0, flagged: 0 },
);

export const sampleReport = {
  address: '118 Example Cove',
  city: 'Lakeway, TX',
  plan: 'Twice a month',
  date: 'Tuesday, August 11, 2026',
  dateShort: 'Tue, Aug 11, 2026',
  dateISO: '2026-08-11',
  arrived: '10:02 AM',
  arrivedISO: '2026-08-11T10:02',
  left: '10:41 AM',
  leftISO: '2026-08-11T10:41',
  minutes: 39,
  sent: '10:44 AM',
  gps: { lat: '30.36° N', lon: '97.98° W', note: 'Sample, rounded' },
  insideTemp: '78°F',
  thermostat: 'Cool, set 78°F',
  outside: 'Clear, 97°F',
  totals,
  photos: [
    { n: 1, time: '10:06 AM', illus: 'thermostat', caption: 'Thermostat set 78°F, reading 78°F', alt: 'Line drawing of a wall thermostat showing 78 degrees, set to cool at 78' },
    { n: 2, time: '10:19 AM', illus: 'condensate', caption: 'Water standing in the pan under the air handler', alt: 'Line drawing of an attic air handler with water standing in the pan beneath it, circled', flagged: true },
    { n: 3, time: '10:27 AM', illus: 'water-heater', caption: 'Water heater and drain pan dry', alt: 'Line drawing of a tank water heater in a closet with a dry drain pan underneath' },
    { n: 4, time: '10:36 AM', illus: 'pool', caption: 'Pool pump and filter running, pad dry', alt: 'Line drawing of a pool filter and pump on a concrete pad beside a fence' },
  ] as const,
} as const;
