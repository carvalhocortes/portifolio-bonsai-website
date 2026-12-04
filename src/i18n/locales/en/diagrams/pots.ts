import type { DiagramTexts } from '../../../types';

export default {
  proportions: {
    title: 'Proportion between tree and pot',
    desc: 'A tree in a shallow pot with four measurements: the height of the tree, the pot length at about two thirds of it, the trunk diameter just above the roots and the pot depth close to that diameter.',
    legend: [
      'Height of the tree, from the soil surface to the apex',
      'Pot length: about 2/3 of the height (or of the canopy width, if that is greater)',
      'Trunk diameter just above the roots',
      'Pot depth: close to that diameter',
    ],
  },
  'shape-by-style': {
    title: 'Pot shape by style',
    desc: 'Five schematic trees, each in its pot seen from the side: formal upright in a shallow rectangle, informal upright in an oval, cascade in a deep pot, bunjin in a small round pot and forest in a long, shallow tray.',
    legend: [
      'Formal upright: shallow rectangle with square corners',
      'Informal upright and slanting: oval or rectangle with rounded corners',
      'Cascade: deep pot, square, round or hexagonal',
      'Bunjin: small, plain pot, round and shallow',
      'Forest: long, very shallow tray',
    ],
  },
} satisfies DiagramTexts;
