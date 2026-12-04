import type { DiagramTexts } from '../../../types';

export default {
  proportion: {
    title: 'Ratio between trunk girth and height',
    desc: 'Three trees side by side. The first, massive, is about six times as tall as the girth of the trunk measured just above the flare of the base. The second, taller and slender, is about ten to twelve times. The third is a bunjin with a long, thin trunk, far beyond that ratio.',
    legend: [
      'Trunk girth, measured just above the flare of the base',
      'About 1:6: a massive tree, old and strong',
      'About 1:10 to 1:12: an elegant tree, closer to real trees',
      'Bunjin: beyond 1:18, only in this style',
    ],
  },
  'mass-void': {
    title: 'Masses and empty spaces',
    desc: 'A tree with a winding trunk seen from the front, with larger foliage masses at the bottom and smaller ones at the top. A large empty space sits on the side toward which the tree opens and a smaller empty space on the other side. A faint dashed line outlines the silhouette.',
    legend: [
      'Main empty space, on the side toward which the tree opens',
      'Smaller secondary empty space, which balances without repeating',
      'Silhouette: the outline of the crown, with no symmetry',
      'Rounded apex, made of small, close masses',
    ],
  },
  'trunk-line-good': {
    title: 'A trunk line with rhythm',
    desc: 'A trunk with a broad base, a marked curve at the bottom, an almost straight stretch in the middle and ever smaller curves up to the apex, tapering from the base upward.',
    legend: [
      'Firm, broad base',
      'Strongest curve at the bottom, followed by a straight stretch',
      'Smaller, shorter curves near the apex',
    ],
  },
  'trunk-line-bad': {
    title: 'A trunk line without rhythm',
    desc: 'A trunk in a regular S, with curves of the same size from bottom to top and the same girth along its whole height.',
    legend: ['Equal curves, like a spring or a repeated S', 'Same girth from base to apex'],
  },
} satisfies DiagramTexts;
