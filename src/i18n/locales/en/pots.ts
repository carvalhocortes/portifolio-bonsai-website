import type { LocaleDefinition } from '../../types';

/** Pot guide texts (keys from src/lib/pots.ts). Facts and sources live in src/data/pots.yaml. */
const pots: LocaleDefinition['pots'] = {
  shapes: {
    rectangular: {
      name: 'Sharp-cornered rectangle',
      short: 'rectangular',
      description:
        'Straight walls, square corners and solid feet: the most serious and heavy pot. It suits a straight, strong, old-looking tree, above all pines, and draws the eye to the trunk and the deadwood.',
    },
    'soft-rectangular': {
      name: 'Soft-cornered rectangle',
      short: 'soft-cornered rectangle',
      description:
        'A rectangle with rounded, recessed or cut corners, often on cloud feet. It keeps the firmness of the rectangle without the stiffness: good for a thick-trunked informal upright, for deciduous and flowering trees.',
    },
    oval: {
      name: 'Oval',
      short: 'oval',
      description:
        'The most versatile pot. Its curved rim follows a moving trunk and a rounded crown; shallow, it suggests open land and suits forests and broom style. When in doubt, start here.',
    },
    round: {
      name: 'Round',
      short: 'round',
      description:
        'With no front or side, a round pot anchors very active trees and is the classic literati pot. Deep, it takes semi-cascades; shallow and wide, slender trees and flowering plants seen from every side.',
    },
    drum: {
      name: 'Drum',
      short: 'drum',
      description:
        'A round pot with a bulging body and a row of studs at top and bottom, like a Japanese drum. Rustic and masculine; it goes well with literati and with trunks that speak of endurance.',
    },
    square: {
      name: 'Square',
      short: 'square',
      description:
        'Symmetrical and stable, medium to deep. It holds trees that leave the pot, such as semi-cascades, and suggests hillside ground. The front can be a flat face or a corner.',
    },
    hexagonal: {
      name: 'Hexagonal or octagonal',
      short: 'hexagonal',
      description:
        'Flat faces that soften the square. Shallow, it takes informal trees; deep, it is one of the most used cascade pots. On a shallow one the front is a side; on a deep one, a corner, with a foot toward the viewer.',
    },
    lotus: {
      name: 'Lotus or flower',
      short: 'lotus',
      description:
        'A rim cut into petals and curved walls. A delicate pot for trees with soft curves, flowers and a rounded crown; under a straight, austere conifer it looks out of place.',
    },
    cascade: {
      name: 'Tall cascade',
      short: 'tall cascade',
      description:
        'Taller than wide, square, round or hexagonal, it plays the cliff the tree hangs from. Its depth is about half the fall, never equal to the height of the tree.',
    },
    crescent: {
      name: 'Crescent',
      short: 'crescent',
      description:
        'A shallow crescent-shaped pot, sometimes with a grainy surface. It suggests a shore or riverbank and suits slanting and windswept trees, which need empty space on one side.',
    },
    nanban: {
      name: 'Nanban (rustic)',
      short: 'rustic',
      description:
        'An irregular, rough pot in dark brown or blackish red, inspired by folk dishes from southern Asia. It suits literati and wild-looking trees. The lowest part of the rim goes to the front.',
    },
    tray: {
      name: 'Tray or slab',
      short: 'shallow tray',
      description:
        'Very shallow and long, in ceramic or stone. It gives forests and rafts their ground and suggests a plain. The suiban, without a drainage hole, is the tray for rock plantings and suiseki.',
    },
  },
  finishes: {
    unglazed: 'unglazed',
    matte: 'matte glaze or unglazed',
    glazed: 'glazed',
    either: 'glazed or unglazed',
  },
  colors: {
    'dark-brown': 'dark brown',
    brown: 'brown',
    'red-brown': 'brick red',
    terracotta: 'terracotta',
    gray: 'gray',
    cream: 'cream',
    white: 'white',
    yellow: 'pale yellow',
    green: 'green',
    celadon: 'celadon (gray-green)',
    blue: 'blue',
    'dark-blue': 'dark blue',
    purple: 'purple',
  },
  groups: {
    conifer: 'Conifers',
    deciduous: 'Deciduous foliage trees',
    flowering: 'Flowers or fruit',
    evergreen: 'Broadleaf evergreens',
  },
  joinOr: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`,
  joinAnd: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`,
};

export default pots;
