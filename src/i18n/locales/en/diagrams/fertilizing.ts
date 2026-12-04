import type { DiagramTexts } from '../../../types';

export default {
  'solid-placement': {
    title: 'Where to put solid fertilizer',
    desc: 'On the left, a pot seen from above with the trunk in the middle and four portions of fertilizer near the corners, outside a clear circle around the trunk. On the right, the same pot in cross-section, with the portion resting on the soil and irrigation water passing through it.',
    legend: [
      'Trunk',
      'Portion of solid fertilizer near the corner of the pot',
      'Clear area around the trunk',
      'In cross-section: the fertilizer sits on the soil, not buried',
      'Irrigation water passes through the fertilizer and carries the nutrients little by little',
    ],
  },
  calendar: {
    title: 'Fertilizing calendar in the Southern Hemisphere',
    desc: 'Timeline from September to August divided into spring, summer, autumn and winter, with one row for the subtropical zone and another for highlands, coast and equatorial. In both, a solid line from September to February and a dashed line from March to May; in winter the subtropical row has no line and the others stay dashed.',
    labels: {
      sep: 'S',
      oct: 'O',
      nov: 'N',
      dec: 'D',
      jan: 'J',
      feb: 'F',
      mar: 'M',
      apr: 'A',
      may: 'M',
      jun: 'J',
      jul: 'J',
      aug: 'A',
    },
    legend: [
      'Spring (Sep–Nov): start when the new leaves appear',
      'Summer (Dec–Feb)',
      'Autumn (Mar–May)',
      'Winter (Jun–Aug)',
      'Subtropical zone, with frost',
      'Highlands, coast and equatorial',
      'Solid line: balanced NPK, half strength, every 15 days',
      'Dashed line: lower dose, little nitrogen, more phosphorus and potassium',
      'No line: do not fertilize',
    ],
  },
} satisfies DiagramTexts;
