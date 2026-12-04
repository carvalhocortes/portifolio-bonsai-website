import type { DiagramTexts } from '../../../types';

export default {
  'shoot-by-season': {
    title: 'A black pine branch tip through the year',
    desc: 'Four drawings of the same branch tip: the spring candles, with the central one removed and the strong one shortened; the summer shoot with the cut line close to the old needles; the new buds a month later, of which two side buds stay; and the shoot in autumn, with the old needles marked for removal.',
    legend: [
      'November (metsumi): remove the central candle and shorten the strongest; weak ones stay',
      'December to February (mekiri): cut the current shoot close to the old needles, leaving 1 to 2 mm',
      'About a month later (mekaki): of the buds that appear at the cut, keep two side buds',
      'Autumn and winter: pull the old needles and leave on the new shoot only the pairs that zone needs',
    ],
  },
  'vigor-zones': {
    title: 'Vigour zones of a black pine',
    desc: 'A black pine divided into three height bands by dashed lines: top and tips, middle, and base with the interior.',
    legend: [
      'Top and tips, the strong zone: mekiri last, about 10 days later; 2 pairs stay when thinning',
      'Middle: 4 pairs stay when thinning',
      'Base and interior, the weak zone: mekiri first; 6 pairs stay when thinning',
    ],
  },
  calendar: {
    title: 'Calendar of a refined black pine',
    desc: 'A grid from September to August, split into the four southern-hemisphere seasons, with one bar per task marking the months when it is done.',
    labels: {
      spring: 'Spring',
      summer: 'Summer',
      autumn: 'Autumn',
      winter: 'Winter',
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
      'Metsumi: shorten the strong candles (November)',
      'Mekiri: cut the current shoot (large tree in December, small tree in February)',
      'Mekaki and thinning by zone: select the new buds and leave 6, 4 or 2 pairs of needles (March)',
      'Pull the old needles, from the bottom up (April and May)',
      'Wire and prune thick branches (winter)',
      'Repotting (August, end of winter)',
      'Heavy feeding of a refined tree, after the new needles open (January to May)',
    ],
  },
} satisfies DiagramTexts;
