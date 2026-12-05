import type { DiagramTexts } from '../../../types';

export default {
  'wiring-order': {
    title: 'Wiring order',
    desc: 'Potted tree with four numbers: the trunk, the main branches, the secondary branches and the tips with the apex, in the order they are wired.',
    legend: [
      'Trunk, with the thickest wire',
      'Main branches, from the bottom up',
      'Secondary branches',
      'Tips and apex, with the thinnest wire',
    ],
  },
  'trunk-anchor': {
    title: 'Anchoring the trunk wire',
    desc: 'Potted trunk seen from the front. The end of the wire goes into the soil behind the trunk, at an angle, and the wire rises in even coils.',
    legend: [
      'End of the wire buried 4 to 5 cm in the soil, behind the trunk and at an angle',
      'First coil right at the base of the trunk',
      'Coils rising at about 45° to the axis of the trunk',
    ],
  },
  'coil-angle': {
    title: 'Coils at about 45°',
    desc: 'Straight branch with wire wrapped in even coils at about 45 degrees to the axis, with the same space between them.',
    legend: ['Axis of the branch', 'Coil at about 45° to the axis', 'Equal space between coils'],
  },
  'coils-bad': {
    title: 'Wrong coils',
    desc: 'Three branches wired wrongly: on the first, two wires cross; on the second, the coils are packed together; on the third, they are loose and too wide.',
    legend: [
      'Crossed wires: they squeeze the bark like a tourniquet as the branch thickens',
      'Packed coils: they hold little and mark the bark',
      'Loose, wide coils: the branch does not stay in place',
    ],
  },
  'two-branches': {
    title: 'Two branches with one wire',
    desc: 'Trunk with a low branch on the left and a higher one on the right, held by the same wire, which takes a turn and a half around the trunk between them.',
    legend: [
      'Lower branch',
      'Turn and a half of wire around the trunk',
      'Higher branch, on the other side',
    ],
  },
  'opposite-branches': {
    title: 'Opposite branches on one wire',
    desc: 'Trunk with two branches at the same height, one on each side, held by the same wire, which only crosses the front of the trunk. One arrow shows a branch going down and the other the opposite branch going up.',
    legend: [
      'The wire only crosses the front of the trunk, without a full turn',
      'Lowering one branch lifts the other',
    ],
  },
  'first-coil-over': {
    title: 'First coil over the top to lower the branch',
    desc: 'Two panels. In the first, the wire rises along the trunk and passes over the branch before the first coil; in the second, it starts under the branch and is marked as wrong.',
    legend: [
      'Wire passing over the branch: it tightens as the branch goes down',
      'Wire starting underneath: it loosens where it leaves the trunk',
    ],
  },
  'outside-of-bend': {
    title: 'Coil over the outside of the bend',
    desc: 'Wired branch bent downward near the trunk. A coil passes over the outside of the curve and an arrow shows the thumb supporting the inside.',
    legend: [
      'Outside of the curve, where the wood stretches and cracks',
      'Coil passing over that point',
      'Thumbs supporting the inside of the curve',
    ],
  },
  'branch-shape': {
    title: 'Shape of a wired branch',
    desc: 'Branch seen from the front, with the first bend close to the trunk, sloping gently down and with the tip raised. In a smaller panel, the same branch seen from above, with the foliage in a triangle.',
    legend: [
      'First bend close to the trunk',
      'Branch sloping gently down',
      'Tip slightly raised',
      'Seen from above: triangular pad, about half as wide as it is long',
    ],
  },
  'branch-rainbow': {
    title: 'Rainbow branch',
    desc: 'Branch that leaves the trunk rising in a round curve and only then drops, like an arch.',
    legend: [
      'Arch: the branch rises before it drops',
      'Round curve where it leaves the trunk, no bend',
    ],
  },
} satisfies DiagramTexts;
