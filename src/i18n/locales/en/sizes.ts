import type { LocaleDefinition } from '../../types';

/** Textos de cada classe de tamanho (chaves de src/lib/sizes.ts).
 * Grafia japonesa, imagem e referências ficam em src/data/sizes.yaml. */
const sizes: LocaleDefinition['sizes'] = {
  keshitsubu: {
    name: 'Poppy seed',
    height: 'up to about 5 cm (2 in)',
    handling: 'on a fingertip',
    alt: 'The tip of an index finger holding a thimble-sized pot with a tree only a few centimetres tall.',
    description:
      "The name means poppy seed. DeGroot sets the limit at about 5 cm, in a thimble-sized pot; Coussins sets it at 2.5 cm. Naka advises sowing the seed straight into the tiny pot. It is more a collector's curiosity than a display bonsai, because with so little soil the tree dries out in a few hours.",
  },
  mame: {
    name: 'Bean',
    height: 'up to about 10 cm (4 in)',
    handling: 'three or four in one hand',
    alt: 'An open hand holding three tiny bonsai in small glazed pots, a juniper, a flowering serissa and an elm.',
    description:
      'Mame means bean. Naka says three or four should fit in one hand; DeGroot says two or three. Albek places mame between 7 and 10 cm and calls anything smaller mini. It is the hardest size to keep alive through a hot summer and to refine, because a trunk as thick as a finger has room for only a few branches.',
  },
  shohin: {
    name: 'Small',
    height: '10 to 20 cm, 4 to 8 in (some allow up to 25 cm)',
    handling: 'fits in the palm of a hand',
    alt: 'A hand holding a dwarf pomegranate on its palm, in a cream oval pot, with orange flowers and a small fruit.',
    description:
      'Shohin means small thing. For DeGroot it goes up to about 20 cm, with a palm-sized pot; Albek accepts 10 to 25 cm, and Callaham records satsuki azaleas up to 30 cm. Naka calls this range komono, 12 to 18 cm, and finds it hard to fit all the details of a tree into it; elm and cotoneaster, with their fine ramification, do well. This is the size of shohin display stands.',
  },
  'katade-mochi': {
    name: 'One-hand',
    height: '20 to 40 cm, 8 to 16 in',
    handling: 'lifted with one hand',
    alt: 'A person in an apron lifting a Chinese elm in a clay rectangular pot with one hand, by the rim of the pot.',
    description:
      'Katade-mochi is the bonsai you lift with one hand. Naka gives 20 to 40 cm, depending on the style, and says it is the size growers like best; DeGroot puts the limit at 30 cm. Kifu, a name used at shows, falls in this range, 25 to 35 cm for Albek. It is a good size to start with, because the pot holds more water than a shohin pot and the tree still fits on a balcony.',
  },
  chumono: {
    name: 'Medium',
    height: '40 to 90 cm, 16 to 36 in',
    handling: 'one person carries it with both hands',
    alt: 'A person in an apron carrying a fig bonsai in a cream oval pot in front of the body, both hands under the pot.',
    description:
      'Chumono, or chuhin, is the medium size that one person carries with both hands. Naka gives 45 to 90 cm and says it is the most effective for display while still easy to handle. Albek calls a tree of 30 to 60 cm chuhin, and DeGroot also stops at 60 cm. Many collected and show trees are this size.',
  },
  omono: {
    name: 'Large',
    height: '60 to 130 cm, 2 to 4 ft',
    handling: 'two or more people',
    alt: 'Two people in aprons lifting a large Japanese black pine together by its brown rectangular pot.',
    description:
      'Omono, or dai, is the large bonsai. DeGroot places it between 60 and 120 cm; Naka goes up to about 130 cm without the pot and explains that the Japanese size these trees by how many people it takes to lift them, two to four. It needs a sturdy bench, room, and help at every repotting.',
  },
  'hachi-uye': {
    name: 'Patio',
    height: 'over about 130 cm (4 ft)',
    handling: 'stays put, on a patio',
    alt: 'A huge jaboticaba in a low oval pot on a stone patio, as tall as the person in an apron standing beside it.',
    description:
      'Above about 130 cm, Naka speaks of hachi-uye, a potted tree displayed on a patio or in a large hall. Callaham records the term for trees over four feet, which he no longer counts as bonsai. A trained tree growing in the garden ground is no longer bonsai, however small; the Japanese call it niwaki.',
  },
};

export default sizes;
