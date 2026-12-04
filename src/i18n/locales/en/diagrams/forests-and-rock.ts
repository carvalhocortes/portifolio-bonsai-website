import type { DiagramTexts } from '../../../types';

export default {
  'forest-plan': {
    title: 'Forest seen from above',
    desc: 'An oval pot seen from above with seven trunks of different thicknesses. The thickest stands a third of the way across and towards the front; the others form unequal triangles, with more open space at the front.',
    legend: [
      'Main tree: the thickest, a third of the way across and further forward',
      'Second tree, close to the main one',
      'Thin trees at the back and sides',
      'Groups of three forming triangles with unequal sides',
      'More empty space at the front and on the side of the smaller trees',
      'Line at one third of the pot width',
      'Viewing side (front)',
    ],
  },
  'forest-front': {
    title: 'Forest seen from the front',
    desc: 'The same forest seen from the front: the tallest, thickest tree a third of the way across, the others shorter and thinner towards the back and sides, inside an unequal triangle, with no hidden trunk.',
    legend: [
      'Main tree, the tallest and thickest',
      'Second tree, leaning slightly outwards',
      'Smaller trees towards the back and the ends',
      'Outline of the group: a triangle with unequal sides',
      'Every trunk shows; none stands behind another',
    ],
  },
  'rock-anchors': {
    title: 'Rock planting in cross-section',
    desc: 'A stone slab cut in half, with a hollow on top. Wire anchors glued to the stone, a clay wall around the edge, soil inside, roots held by crossed wires and moss covering everything.',
    legend: [
      'Hard, dark stone with a hollow on top',
      'Wire anchor glued to the stone',
      'Wall of rolled clay that holds the soil',
      'Soil on the stone',
      'Wires from different anchors crossed over the roots',
      'Moss covering the soil',
    ],
  },
  'root-over-rock': {
    title: 'Root over rock in three stages',
    desc: 'Three frames side by side: a seedling with its roots over the stone, bound and buried in sand in a deep pot; the same roots thickened a year or more later; the tree in a bonsai pot with its roots exposed, clasping the stone.',
    legend: [
      'Roots spread over the stone, bound with tape and buried in coarse sand up to the trunk base',
      'A year or more later: sand washed off, tape cut, roots thickened and gripping the stone',
      'In the bonsai pot: roots exposed over the stone, reaching into the soil',
    ],
  },
  'spacing-good': {
    title: 'Well-spaced forest',
    desc: 'Trunks of different heights and thicknesses, with unequal spaces between them.',
  },
  'spacing-bad': {
    title: 'Forest in a row',
    desc: 'Identical trunks of the same height, in a row with equal spaces, and one trunk hidden behind another.',
  },
} satisfies DiagramTexts;
