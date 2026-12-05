import type { DiagramTexts } from '../../../types';

export default {
  'grow-cut-cycle': {
    title: 'The grow-and-clip cycle',
    desc: 'Four panels side by side: a shoot with six leaves; the same shoot cut above the second leaf; two new shoots growing from the buds that were left; and each of them cut back, already with new twigs.',
    legend: [
      'Let the shoot grow to five or six leaves',
      'Cut it back, leaving one or two',
      'New shoots grow from the buds that were left',
      'Cut each one the same way: every round adds another level of branching',
    ],
  },
  defoliation: {
    title: 'Full and partial defoliation',
    desc: 'Three panels: a branch with no leaves at all, only the leaf stalks; the same branch with the small leaves kept and the large ones removed; and a close-up of a leaf stalk cut through the middle, with the axillary bud untouched.',
    legend: [
      'Full: every leaf goes, the stalks stay',
      'Partial: only the large leaves go, or only those on the strong branch',
      'Cut through the middle of the stalk, away from the axillary bud',
    ],
  },
  'vigor-zones': {
    title: 'Vigor zones of a tree',
    desc: 'A potted tree divided into three bands by dashed lines, with the canopy densest at the top and an arrow beside it rising from the base to the apex.',
    legend: [
      'Apex and upper tips: they bud first and strongest; prune and defoliate harder here',
      'Middle of the canopy: normal pruning',
      'Low and inner branches: weaker; let them grow until they recover',
      'The tree’s strength rises toward the apex',
    ],
  },
} satisfies DiagramTexts;
