/**
 * "Leaving Your Texas Home Empty: 14-Day Countdown" (PLAN 7.4). The one-page
 * insert in the lead-magnet PDF (scripts/build-checklist-pdf.mjs) and the
 * source for guide G4, so the two never drift. Plain advice only: no
 * statistics, no thermostat numbers, no insurance promises ("ask your agent").
 * No imports here, so the PDF script can load this file directly in Node.
 */

export interface CountdownStep {
  /** Stable id, usable as an anchor in G4. */
  id: string;
  /** When, counted back from the day you leave. */
  when: string;
  /** Short heading for the step. */
  title: string;
  tasks: string[];
}

export const COUNTDOWN_TITLE = 'Leaving Your Texas Home Empty: 14-Day Countdown';
export const COUNTDOWN_INTRO =
  'What to do in the two weeks before a house sits empty, in the order it makes sense to do it. Every house is different: skip what does not apply.';

export const countdown: CountdownStep[] = [
  {
    id: 'day-14',
    when: '14 days out',
    title: 'Make the calls that take time',
    tasks: [
      'Call your insurance agent. Ask how long the house can sit empty before vacancy terms apply, and whether they want documented checks while you are gone.',
      'Decide who checks the house, and how often. Line up home watch or a trusted person now.',
      'Book any service that is due: an AC check before summer, a heating check before winter, pest control.',
    ],
  },
  {
    id: 'day-10',
    when: '10 days out',
    title: 'Stop the small leaks now',
    tasks: [
      'Look at the water heater pan, under every sink, behind the fridge and at the washer hoses. Fix any drip before you go.',
      'Find the main water shutoff and label it.',
      'Hold or forward your mail, and pause deliveries and subscriptions.',
    ],
  },
  {
    id: 'day-7',
    when: '7 days out',
    title: 'Write it down for whoever checks',
    tasks: [
      'Make one contact sheet: you, a local backup, your plumber, HVAC company, alarm company and pool service.',
      'Share alarm instructions and how to get in with the person checking the house.',
      'Set the yard and irrigation schedule for the time you are away, or turn irrigation off.',
    ],
  },
  {
    id: 'day-3',
    when: '3 days out',
    title: 'Empty what spoils',
    tasks: [
      'Clear perishables from the fridge and pantry. Take out every trash can.',
      'Set lamp timers and check the exterior lights.',
      'Photograph each room as you leave it. Those photos are your baseline.',
    ],
  },
  {
    id: 'day-1',
    when: 'The day before',
    title: 'Decide about water and power',
    tasks: [
      'Decide whether to shut off the main water. If you leave it on, close the washer and ice maker supply valves.',
      'Set the water heater to vacation mode if it has one.',
      'Unplug small appliances and electronics you will not need.',
    ],
  },
  {
    id: 'day-0',
    when: 'Leaving day',
    title: 'Lock up and set the air',
    tasks: [
      'Leave the AC or heat on and holding a steady temperature. Off is how humidity, mold and frozen pipes start.',
      'Lock every door and window, close the garage, set the alarm.',
      'Photograph the thermostat on your way out.',
    ],
  },
];

/** Seasonal notes shown under the countdown. */
export const countdownSeasonal = [
  {
    season: 'Freeze season',
    note: 'Cover outdoor faucets and the backflow preventer, and make sure the heat stays on. Pipes in attics, garages and exterior walls freeze first.',
  },
  {
    season: 'Summer',
    note: 'Keep the AC running. A closed house without cooling holds heat and humidity, and the condensate drain needs to keep flowing.',
  },
];
