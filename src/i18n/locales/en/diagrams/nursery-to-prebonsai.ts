import type { DiagramTexts } from '../../../types';

export default {
  'stock-good': {
    title: 'Nursery stock worth buying',
    desc: 'Plant in a plastic nursery pot with the canopy parted: thick roots spreading to the sides, a trunk that tapers and has movement, short branches starting low and a well-placed branch to become the new apex.',
    legend: [
      'Thick roots spreading in several directions',
      'Trunk that tapers from the base up, with movement',
      'Short, low branches, ramified close to the trunk',
      'Branch that can become the new apex',
    ],
  },
  'stock-bad': {
    title: 'Nursery stock that will not make a bonsai',
    desc: 'Plant in a plastic nursery pot with a root circling the trunk, a cylindrical trunk with no taper, a high graft callus and long branches only near the top, under a canopy concentrated at the top.',
    legend: [
      'Root circling the trunk',
      'Trunk the same thickness from top to bottom',
      'High graft union, with a callus',
      'Long branches, only near the top',
    ],
  },
  'first-cut': {
    title: 'First cut on the trunk',
    desc: 'On the left, a tall trunk seen from the side, with the front to the right: an angled dashed line marks the cut just above a branch facing the front, sloping down toward the back. On the right, the same trunk after the cut, with that branch wired upward, continuing the line of the trunk.',
    legend: [
      'Angled cut, just above the branch, with its face toward the back',
      'Branch facing the front, which becomes the new apex',
      'The scar stays at the back, away from the viewer',
      'New apex wired upward, following the trunk',
    ],
  },
} satisfies DiagramTexts;
