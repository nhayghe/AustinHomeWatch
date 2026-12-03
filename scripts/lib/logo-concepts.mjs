/**
 * The explored logo concepts (LOGO-BRIEF.md step 1), each a hand-coded mark on
 * a 64x64 grid. A concept is a function of three colors: fg (the mark), bg
 * (the ground it sits on, used for knockouts) and accent (the brass ring;
 * pass fg for a one-color version). Used only by scripts/build-logo-sheet.mjs.
 * The shipped mark lives in src/lib/logo.mjs.
 */
export const concepts = [
  {
    id: 'gable-tag',
    name: 'Gable Tag',
    idea: 'A key tag cut in the shape of a house: the punched eyelet is the keyhole.',
    draw: (fg, bg, accent) => `
      <path d="M23 5h18l17 17v37H6V22z" fill="${fg}"/>
      <circle cx="32" cy="29" r="10" fill="none" stroke="${accent}" stroke-width="2.5"/>
      <path d="M32 22.5a6.5 6.5 0 0 1 3.6 11.9L37.5 48h-11l1.9-13.6A6.5 6.5 0 0 1 32 22.5z" fill="${bg}"/>`,
  },
  {
    id: 'roofline-key',
    name: 'Roofline Key',
    idea: 'A door key whose bow is a small gabled house.',
    draw: (fg, bg, accent) => `
      <path d="M17 15 31 29v4h29v7h-3v8h-6v-5h-3v7h-6v-10H31v7H3V29z" fill="${fg}"/>
      <circle cx="17" cy="35" r="5" fill="${bg}"/>
      <circle cx="17" cy="35" r="5" fill="none" stroke="${accent}" stroke-width="2"/>`,
  },
  {
    id: 'am-key-tag',
    name: 'AM Key Tag',
    idea: "The site's own hanging tag, eyelet and all, carrying an AM monogram.",
    draw: (fg, bg, accent, glyphs) => `
      <path d="M17 4h30l9 9v47H8V13z" fill="${fg}"/>
      <circle cx="32" cy="16" r="4" fill="${bg}"/>
      <circle cx="32" cy="16" r="5.5" fill="none" stroke="${accent}" stroke-width="2.5"/>
      <path d="${glyphs.am}" fill="${bg}"/>`,
  },
  {
    id: 'morning-watch',
    name: 'Morning Watch',
    idea: 'A watchful arc over a gable; the round attic window doubles as the pupil.',
    draw: (fg, bg, accent) => `
      <path d="M7.5 24A26 26 0 0 1 56.500 24" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 19 56 41h-6v18H14V41H8z" fill="${fg}"/>
      <circle cx="32" cy="41" r="6" fill="${bg}"/>
      <circle cx="32" cy="41" r="2.4" fill="${fg}"/>`,
  },
  {
    id: 'keyhole-a',
    name: 'Keyhole A',
    idea: 'A slab-serif A for Austin, standing like a gable; its counter and leg gap are one keyhole.',
    draw: (fg, bg) => `
      <path d="M25 5h14l17 46h5v8H3v-8h5z" fill="${fg}"/>
      <path d="M32 26a7 7 0 0 1 4 12.750L39 59H25l3-20.250A7 7 0 0 1 32 26z" fill="${bg}"/>`,
  },
  {
    id: 'cabinet-hook',
    name: 'Cabinet Hook',
    idea: 'One key hanging from the brass rail of the key cabinet.',
    draw: (fg, bg, accent) => `
      <path d="M8 6h48" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 6v9" stroke="${accent}" stroke-width="3"/>
      <circle cx="32" cy="25" r="8.500" fill="none" stroke="${fg}" stroke-width="6"/>
      <path d="M29 35h6v25h-6zM35 44h9v5h-9zM35 53h6v5h-6z" fill="${fg}"/>`,
  },
];
