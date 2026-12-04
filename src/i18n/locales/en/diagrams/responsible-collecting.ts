import type { DiagramTexts } from '../../../types';

export default {
  'root-ball': {
    title: 'Root ball size and root cutting in two visits',
    desc: 'On the left, a tree in cross-section with the root ball under the ground: the depth is at least three times the diameter of the trunk base and the width about four times, wider on the side with more roots. On the right, seen from above, the root-cutting circle split into two halves: one cut on the first visit, the other months later.',
    legend: [
      'Diameter of the trunk base (the reference measure)',
      'Depth: at least 3 times the base',
      'Width: about 4 times the base',
      'Side with more roots: make the root ball wider',
      'First visit: cut this half and leave the tree in place',
      'Second visit, months later: cut the other half and lift',
    ],
  },
} satisfies DiagramTexts;
