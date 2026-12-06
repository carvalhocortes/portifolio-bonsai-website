import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'The waterlogged band at the bottom of the pot',
    desc: 'Two pairs of pots after watering. On the left, the same fine grain in a deep pot and in a shallow pot: the waterlogged band at the bottom is the same height in both; the deep pot keeps plenty of airy soil above it, the shallow one almost none. On the right, two identical shallow pots, one with fine grain and one with coarse grain: with the coarse grain the band is much lower and there is airy room left for the roots.',
    labels: {
      sameGrain: 'Same fine grain',
      samePot: 'Same shallow pot',
      deep: 'deep pot',
      shallow: 'shallow pot',
      fine: 'fine grain',
      coarse: 'coarse grain',
      wet: 'waterlogged',
      air: 'airy',
    },
  },
  'gravel-layer': {
    title: 'A gravel layer at the bottom of a shallow pot',
    desc: 'Two identical shallow pots with the same soil. In the first, with no layer, the waterlogged band sits at the bottom and airy soil is left above it. In the second, with a gravel layer at the bottom, the band is the same height but sits on top of the gravel, and the airy space shrinks.',
    labels: {
      without: 'no layer',
      with: 'gravel at the bottom',
      gravel: 'gravel',
      wet: 'waterlogged',
      air: 'airy',
    },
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
