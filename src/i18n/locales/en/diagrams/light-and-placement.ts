import type { DiagramTexts } from '../../../types';

export default {
  orientation: {
    title: 'Balcony orientation in the Southern Hemisphere',
    desc: 'A building seen from above with a balcony on each side. The sun rises in the east, passes through the north and sets in the west, leaving the south side with almost no direct sun.',
    labels: { north: 'N', south: 'S', east: 'E', west: 'W' },
    legend: [
      'North: sun for most of the day, all year round; suits almost every species',
      'East: morning sun, gentler; good for partial-shade species',
      'West: strong afternoon sun; protect the pot from the heat',
      'South: little direct sun, almost none in winter; shade species only',
      'Path of the sun in the Southern Hemisphere, from east to west through the north',
    ],
  },
  balcony: {
    title: 'Where to put the bonsai on a balcony',
    desc: 'Cross-section of a balcony, with the slab above casting shade at the back. The sun’s rays come in at an angle and only reach the edge, where the bonsai stands on a bench; another bonsai, against the back wall, is in the shade and gets reflected heat.',
    legend: [
      'At the edge, on the bench: sun and rain',
      'Against the back wall: shade and reflected heat; avoid',
      'Slatted bench, with the pot off the floor',
      'Sun coming in at an angle',
      'Edge of the shade cast by the slab above',
    ],
  },
} satisfies DiagramTexts;
