import type { DiagramTexts } from '../../../types';

export default {
  'substrate-dry': {
    title: 'Soil almost dry: time to water',
    desc: 'Cross-section of a pot with pale, speckled soil, a wooden stick pulled out of the soil with a clean tip and a short arrow showing a light pot.',
    legend: ['Pale surface', 'Stick comes out dry and clean', 'Pot feels light'],
  },
  'substrate-wet': {
    title: 'Soil still moist: wait',
    desc: 'The same pot in cross-section with dark, hatched soil, drops coming out of the drainage hole, the stick with a dark, damp tip and a long arrow showing a heavy pot.',
    legend: ['Dark surface', 'Stick comes out dark and damp', 'Pot feels heavy'],
  },
} satisfies DiagramTexts;
