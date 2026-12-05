import type { DiagramTexts } from '../../../types';

export default {
  'branches-plan': {
    title: 'The first three branches seen from above',
    desc: 'Oval pot seen from above, with the trunk in the middle. The first branch leaves to the left and the second to the right, both coming slightly forward, with about 120 degrees between them. The back branch leaves toward the back and slightly to the left. An arrow at the bottom shows where the tree is viewed from.',
    legend: [
      'First branch: to one side, coming slightly forward',
      'Second branch: to the opposite side, a little higher and smaller',
      'Back branch: to the back and slightly to the side, never hidden behind the trunk',
      'About 120° between the first and the second branch',
      'Front: where the tree is viewed from',
    ],
  },
  'branches-front': {
    title: 'The branches seen from the front',
    desc: 'Tree with a tapering trunk seen from the front. The first branch leaves to the left at the one-third line; the second, to the right and a little higher; the back branch shows behind the trunk, slightly to the left; a short branch comes forward above eye level; the apex closes the canopy.',
    legend: [
      'First branch, the longest and the thickest',
      'Second branch, on the opposite side and a little higher',
      'Back branch, visible between the first two',
      'Front branch, only above eye level',
      'Apex, continuing the line of the trunk',
      'About a third of the height of the tree',
    ],
  },
  'apex-lean': {
    title: 'Apex leaning forward',
    desc: "Tree seen from the side, with the front to the right. The trunk rises from the base and leans toward the viewer, so the apex sits over the vertical of the pot's front edge. A fainter dashed line marks the vertical of the base, for comparison.",
    legend: [
      "Apex over the vertical of the pot's front edge",
      'Front edge of the pot',
      'Vertical of the base: the apex does not sit here',
      'The viewer looking at the tree from the front',
    ],
  },
} satisfies DiagramTexts;
