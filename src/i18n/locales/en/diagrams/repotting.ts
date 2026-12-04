import type { DiagramTexts } from '../../../types';

export default {
  'pot-section': {
    title: 'A prepared pot, in cross-section',
    desc: 'A shallow pot cut in half, with mesh over the drainage hole, a U-shaped wire staple bent under the pot, the tie-down wire running over the roots, a small mound of soil under the trunk and the same soil from the bottom to the surface.',
    legend: [
      'Mesh over the drainage hole',
      'U-shaped wire staple, bent under the pot',
      'Tie-down wire: runs under the pot, comes up through the small holes and holds the root ball',
      'Small mound of soil under the trunk',
      'The same sieved soil from bottom to surface, with no gravel layer',
      'Rim of the pot: the base of the trunk sits slightly above it',
    ],
  },
  'pot-plan': {
    title: 'The pot from above: where the trunk goes',
    desc: 'A rectangular pot seen from above, with two drainage holes covered by mesh, four small holes with wires running to the trunk, the trunk off center and slightly behind the midline, and marks on the spots to avoid.',
    legend: [
      'Front of the pot, where the tree is viewed from',
      'Drainage holes, covered with mesh held by a staple',
      'Small holes for the tie-down wire',
      'Trunk off center and slightly behind the midline (the opposite dashed spot also works)',
      'Avoid the exact center and the front half (✗)',
    ],
  },
  'root-pruning': {
    title: 'How much root to prune',
    desc: 'The root ball out of the pot, seen from the side, with the cutting line that removes a third to a half from the sides and bottom, the thick downward root marked for cutting and the core next to the trunk left alone.',
    legend: [
      'Root ball as it came out of the pot',
      'Cutting line: remove 1/3 to 1/2 from the sides and bottom',
      'Thick root growing down: cut it (✗)',
      'Fine lateral roots: shorten, but keep',
      'Core next to the trunk: leave it alone at the first repotting',
    ],
  },
  'height-right': {
    title: 'The right planting height',
    desc: 'A tree in a shallow pot with the base of the trunk slightly above the rim and the surface sloping gently down to just below it.',
  },
  'height-low': {
    title: 'A tree planted too deep',
    desc: 'A tree in a shallow pot with the base of the trunk below the rim, buried in the soil.',
  },
} satisfies DiagramTexts;
