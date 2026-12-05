import type { DiagramTexts } from '../../../types';

export default {
  'unwanted-branches': {
    title: 'The six branches that almost always go',
    desc: 'A potted tree seen from the front, with the branches that stay drawn solid and six kinds of branch to remove drawn dashed, each with a number.',
    legend: [
      'Branch crossing the front of the trunk',
      'Shoot growing straight up or down from a horizontal branch',
      'Branch parallel to another just above or below it (keep one)',
      'Several branches from the same point (keep one or two)',
      'Branch on the inside of a trunk curve',
      'Sucker at the base or on the trunk',
    ],
  },
  'bud-cut-right': {
    title: 'The right cut above a bud',
    desc: 'A shoot cut at an angle just above an outward-facing bud; the removed part is faded and an arrow shows the new shoot growing outward.',
    legend: [
      'Angled cut about 3 mm above the bud',
      'Outward-facing bud: the new shoot grows that way',
    ],
  },
  'bud-cut-wrong': {
    title: 'Wrong cuts above a bud',
    desc: 'Two shoots marked with an X: in the first the cut goes through the bud; in the second a long stub is left above it.',
    legend: ['Too close: the cut damages the bud', 'Too far: a stub is left that dies back'],
  },
} satisfies DiagramTexts;
