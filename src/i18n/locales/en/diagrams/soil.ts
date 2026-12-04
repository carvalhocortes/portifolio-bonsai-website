import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'The waterlogged band at the bottom of the pot',
    desc: 'Three pots with the same soil after watering: a deep one, a shallow one and a shallow one with a gravel layer. The waterlogged band is the same height in all three; in the deep pot it takes up little, in the shallow pot a large part and, with the layer, it moves up on top of it.',
    legend: [
      'Waterlogged band after watering: its height depends on the soil, not on the pot',
      'Deep pot: the band takes up little of the volume',
      'Shallow pot: the same band takes over much of the root space',
      'Shallow pot with a gravel layer: the band rises above the layer, as in an even shallower pot',
    ],
  },
  'grain-sizes': {
    title: 'Soil grain size',
    desc: 'A ruler from 0 to 8 millimeters with sample grains: dust below 1 mm, fine grains from 1 to 2 mm, the recommended range from 2 to 5 mm highlighted, and coarse grains above 5 mm.',
    labels: { mm1: '1 mm', mm2: '2 mm', mm5: '5 mm' },
    legend: [
      'Dust (under 1 mm): sieve it out and throw it away',
      'Fine (1 to 2 mm): a small share at most, in small pots',
      'Body of the mix (2 to 5 mm): at least 80% of the soil',
      'Coarse (over 5 mm): growing pots and trees in development',
    ],
  },
} satisfies DiagramTexts;
