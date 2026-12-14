import type { DiagramTexts } from '../../../types';

export default {
  'hormone-balance': {
    title: 'Auxin and cytokinin between canopy and roots',
    desc: 'A tree with canopy, trunk and roots below the soil. One arrow runs down from a shoot tip to the roots and another runs up from a root tip to the canopy.',
    legend: [
      'Shoot tip: produces auxin',
      'Auxin travels down and helps new roots form',
      'Root tip: produces cytokinin',
      'Cytokinin travels up and makes the buds in the canopy break',
    ],
  },
  'bud-arrangement': {
    title: 'Where to cut on opposite and alternate leaves',
    desc: 'Two shoots. On the left, leaves in pairs, with a cut line just above one pair and two new shoots opening into a fork. On the right, leaves one on each side in turn, with the cut line above an outward-facing bud and a new shoot growing that way.',
    legend: [
      'Opposite leaves: one pair at each node',
      'Cut just above the pair',
      'Two shoots grow, forming a fork; remove one if you want a single branch',
      'Alternate leaves: one at each node, switching sides',
      'Cut just above the outward-facing bud',
      'The new shoot follows the direction of the bud',
    ],
  },
} satisfies DiagramTexts;
