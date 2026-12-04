import type { DiagramTexts } from '../../../types';

export default {
  'trunk-chop-series': {
    title: 'Taper through successive cuts',
    desc: 'Three stages of the same trunk. In year 0, a tall, thin trunk with the cut marked about a third of the way up, above a pair of buds. In year 2, the base has thickened, the new leader has grown tall and free and a new, shorter cut is marked on it. In year 4, the trunk has ever shorter and thinner sections and branches growing from the buds that were kept.',
    legend: [
      'Year 0: angled cut about a third of the way up, just above a pair of buds',
      'The lower bud becomes the first branch',
      'Year 2: the new leader grew freely and thickened; cut again, leaving a shorter section',
      'Year 4: each section is shorter and thinner than the one below',
    ],
  },
  'sacrifice-branch': {
    title: 'Three uses of a sacrifice branch',
    desc: 'Three trees side by side. In the first, a low branch grows free and long to thicken the base. In the second, a tree already styled lets only one branch at the apex grow freely. In the third, a branch just above a scar grows freely to help it close.',
    legend: [
      'Free low branch: thickens the base and the lower stretch of the trunk',
      'Tree already styled: only one branch at the apex grows freely and is cut back every winter',
      'Branch just above a scar: more sap there helps it close',
    ],
  },
  'nebari-top-good': {
    title: 'Nebari seen from above: roots spreading like a fan',
    desc: 'Trunk seen from above, with thick roots leaving in every direction, straight and not crossing, like the spokes of an irregular wheel.',
    legend: ['Trunk', 'Thick roots in every direction, tapering away from the trunk'],
  },
  'nebari-top-bad': {
    title: 'Nebari seen from above: roots on one side only',
    desc: 'Trunk seen from above, with the thick roots all on one side, one root circling the trunk and another crossing over the rest.',
    legend: ['Thick roots on one side only', 'Root circling the trunk or crossing the others'],
  },
} satisfies DiagramTexts;
