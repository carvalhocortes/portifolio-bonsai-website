import type { DiagramTexts } from '../../../types';

export default {
  'annual-cycle': {
    title: 'The satsuki year in Brazil',
    desc: 'A twelve-month strip, September to August, with six periods marked: budding and feeding, flowering, after-flower care, a feeding pause, autumn feeding and bud thinning in winter.',
    labels: {
      m1: 'Sep',
      m2: 'Oct',
      m3: 'Nov',
      m4: 'Dec',
      m5: 'Jan',
      m6: 'Feb',
      m7: 'Mar',
      m8: 'Apr',
      m9: 'May',
      m10: 'Jun',
      m11: 'Jul',
      m12: 'Aug',
    },
    legend: [
      'Budding: feed until a month before flowering',
      'Flowering: no feeding, keep water off the flowers',
      'After flowering: remove flowers, prune, wire, repot',
      "Feeding pause: next year's buds are forming",
      'Autumn feeding, until the end of April',
      'Bud thinning; no trunk wiring in the cold',
    ],
  },
  'basal-vigor': {
    title: 'Vigour at the top and vigour at the base',
    desc: 'On the left, an ordinary tree with the thickest arrow at the top. On the right, a satsuki with thick arrows at the base and shoots growing from the foot of the trunk.',
    legend: [
      'In most trees, vigour goes to the top',
      'In satsuki, the top is the weak part',
      'Shoots from the base and lower trunk: remove them early',
      'Prune harder below and lighter above',
    ],
  },
  'two-shoots': {
    title: 'Two shoots, two leaves',
    desc: 'On the left, a branch tip with five new shoots. On the right, the same tip with only two shoots of similar strength, each cut just above its second leaf.',
    legend: [
      'After flowering, each tip pushes several shoots',
      'Keep two of similar strength, forming a fork',
      'Cut each one just above its second leaf',
      'The other shoots come off flush',
    ],
  },
  'bud-thinning': {
    title: 'Thinning the buds',
    desc: 'A branch seen from the front with five tips, each with one bud pointing outwards, lined up horizontally. Buds pointing up, down and inwards are dashed, to be removed.',
    legend: [
      'Bud pointing up: remove',
      'Bud pointing down: remove',
      'Bud inside the crown: remove',
      'One bud per tip stays, pointing outwards and slightly up',
      'Buds lined up in a horizontal tier',
    ],
  },
  'cut-flush': {
    title: 'Flush cut with a convex cutter',
    desc: 'A trunk in section with the scar of a branch cut flush, following the curve of the trunk and covered by a thin callus.',
  },
  'cut-concave': {
    title: 'Hollow left by a concave cutter',
    desc: 'A trunk in section with a hollow in the wood where the branch was; on an azalea it does not close.',
  },
} satisfies DiagramTexts;
