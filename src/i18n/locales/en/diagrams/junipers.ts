import type { DiagramTexts } from '../../../types';

export default {
  pinch: {
    title: 'Pinching with the fingers',
    desc: 'A spray of scale-leaf juniper with the outline of the foliage pad dashed. Only the new shoot that has grown past the outline is pulled between the fingertips; the other tips stay whole.',
  },
  shear: {
    title: 'Shearing to the outline',
    desc: 'The same spray cut in a straight line with scissors: the blade goes through every tip and each cut end turns brown.',
  },
  cleaning: {
    title: 'Cleaning a juniper branch',
    desc: 'A juniper branch seen from the side. Marked for removal are a shoot growing downward, a shoot growing straight up and a tuft of foliage stuck to the thick wood near the trunk; the tip ends in two side shoots.',
    legend: [
      'Shoot growing downward: remove it',
      'Shoot growing straight up: remove it, or wire it to the side if you need it',
      'Foliage stuck to the thick wood near the trunk: remove it',
      'V-shaped tip: two side shoots that open the pad',
    ],
  },
} satisfies DiagramTexts;
