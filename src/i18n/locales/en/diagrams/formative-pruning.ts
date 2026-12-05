import type { DiagramTexts } from '../../../types';

export default {
  'concave-cut': {
    title: 'Concave cut and flat cut when removing a branch',
    desc: 'A trunk seen in section, in four panels: at the top, right after the branch is removed, a hollowed cut and a flat cut; at the bottom, years later, a smooth trunk in the first case and a swelling, marked with an X, in the second.',
    legend: [
      'Concave cut: it sinks slightly into the trunk',
      'Years later: the bark closes over it and the trunk is smooth',
      'Flat cut: level with the bark',
      'Years later: the scar swells into a bump',
    ],
  },
  'new-leader': {
    title: 'Replacing the tip of a thick branch',
    desc: 'Two panels: on the left, a long thick branch with a thin side shoot halfway along and a cut line just beyond it; on the right, years later, the shortened branch, its shoulder removed at an angle and the thickened side shoot as the new tip.',
    legend: [
      'Branch too thick and too long: the tip goes',
      'Smaller side shoot that will become the new tip',
      'First cut: just beyond the shoot, leaving a short shoulder',
      'Once the new shoot is established, remove the shoulder at an angle',
    ],
  },
} satisfies DiagramTexts;
