import type { DiagramTexts } from '../../../types';

export default {
  'cutting-geometry': {
    title: 'How the cutting goes into the pot',
    desc: 'Cross-section of a cutting in its pot: the base was cut just below a node, almost half its length is buried, it leans, and only the part above the soil has leaves.',
    legend: [
      'Cut just below a node',
      'Buried part: one third to one half of the length',
      'Cutting set at an angle, not upright',
      'Leaves only above the soil; the lower ones come off',
      'Free-draining mix, firmed around the cutting',
    ],
  },
  taproot: {
    title: 'First root pruning of a seedling',
    desc: 'On the left, the seedling with its long taproot and the cutting line just below the side roots; on the right, the same seedling in a shallow pot with its roots spread like spokes.',
    legend: [
      'Taproot: grows straight and deep',
      'Cut just below the side roots',
      'Fine roots near the stem base: keep them',
      'Roots spread like spokes in a shallow pot',
      'Small pebble where the taproot was (optional)',
    ],
  },
} satisfies DiagramTexts;
