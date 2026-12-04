import type { DiagramTexts } from '../../../types';

export default {
  'bud-position': {
    title: 'Where the flower forms',
    desc: 'Four frames of branches. In the first, flowers at the tips of new shoots. In the second, flowers along a shoot from the previous year. In the third, flowers at the tips of short twigs on an old branch. In the fourth, flowers set directly on a thick trunk.',
    legend: [
      'At the tip of the new shoot, in the same year: bougainvillea, calliandra, satsuki',
      "In the leaf axils of the previous year's shoot: holly, elaeagnus",
      'On short twigs (spurs) on older wood: apple, quince, pyracantha, pomegranate',
      'On the trunk and thick branches: jaboticaba',
    ],
  },
  'fruit-load-good': {
    title: 'One fruit per branch',
    desc: 'A straight branch with leaves and a single hanging fruit.',
  },
  'fruit-load-bad': {
    title: 'Overloaded branch',
    desc: "A branch bent down by a cluster of seven fruits; a dashed line shows the branch's original position.",
  },
} satisfies DiagramTexts;
