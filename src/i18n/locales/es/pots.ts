import type { LocaleDefinition } from '../../types';

/** Textos de la guía de macetas (claves de src/lib/pots.ts). Datos y fuentes en src/data/pots.yaml. */
const pots: LocaleDefinition['pots'] = {
  shapes: {
    rectangular: {
      name: 'Rectangular de esquinas vivas',
      short: 'rectangular',
      description:
        'Paredes rectas, esquinas en ángulo y patas firmes: es la maceta más seria y pesada. Sirve al árbol recto, fuerte y de aspecto viejo, sobre todo al pino, y lleva la mirada al tronco y a la madera muerta.',
    },
    'soft-rectangular': {
      name: 'Rectangular de esquinas suaves',
      short: 'rectangular de esquinas suaves',
      description:
        'Rectángulo con las esquinas redondeadas, entrantes o achaflanadas, muchas veces con patas de nube. Mantiene la firmeza del rectangular sin la rigidez: buena para el vertical informal de tronco grueso, para caducos y de flor.',
    },
    oval: {
      name: 'Ovalada',
      short: 'ovalada',
      description:
        'La maceta más versátil. El borde curvo acompaña un tronco con movimiento y una copa redondeada; baja, sugiere campo abierto y va con bosques y con la escoba. En la duda, empieza por ella.',
    },
    round: {
      name: 'Redonda',
      short: 'redonda',
      description:
        'Sin frente ni lado, la redonda ancla árboles muy activos y es la maceta clásica del bunjin. Honda, recibe la semicascada; baja y ancha, árboles esbeltos y plantas de flor que se miran desde todos lados.',
    },
    drum: {
      name: 'Tambor',
      short: 'tambor',
      description:
        'Redonda de cuerpo abombado, con una hilera de clavos arriba y otra abajo, como un tambor japonés. Es rústica y masculina; va bien con el bunjin y con troncos que hablan de resistencia.',
    },
    square: {
      name: 'Cuadrada',
      short: 'cuadrada',
      description:
        'Simétrica y estable, de profundidad media a honda. Sostiene árboles que salen de la maceta, como la semicascada, y sugiere relieve de ladera. El frente puede ser una cara plana o una arista.',
    },
    hexagonal: {
      name: 'Hexagonal u octogonal',
      short: 'hexagonal',
      description:
        'Caras planas que suavizan la cuadrada. Baja, recibe árboles informales; honda, es de las más usadas en la cascada. En la baja, el frente es un lado; en la honda, una arista, con una pata hacia quien mira.',
    },
    lotus: {
      name: 'Loto o flor',
      short: 'loto',
      description:
        'Borde recortado en pétalos y paredes curvas. Es una maceta delicada, para árboles de curvas suaves, flores y copa redondeada; bajo una conífera recta y austera, queda fuera de lugar.',
    },
    cascade: {
      name: 'Alta de cascada',
      short: 'alta de cascada',
      description:
        'Más alta que ancha, cuadrada, redonda o hexagonal, hace de acantilado del que cuelga el árbol. La profundidad ronda la mitad de la caída, nunca igual a la altura del árbol.',
    },
    crescent: {
      name: 'Media luna',
      short: 'media luna',
      description:
        'Maceta baja en forma de creciente, a veces de superficie granulada. Sugiere costa y orilla de río y acompaña árboles inclinados y barridos por el viento, que piden espacio vacío a un lado.',
    },
    nanban: {
      name: 'Nanban (rústica)',
      short: 'rústica',
      description:
        'Maceta de forma irregular, áspera, marrón oscuro o rojo negruzco, inspirada en platos populares del sur de Asia. Va con el bunjin y con árboles de aspecto salvaje. La parte más baja del borde va al frente.',
    },
    tray: {
      name: 'Bandeja o laja',
      short: 'bandeja baja',
      description:
        'Muy baja y larga, de cerámica o de piedra. Da suelo a bosques y balsas y sugiere llanura. El suiban, sin agujero, es la bandeja de las plantaciones en roca y del suiseki.',
    },
  },
  finishes: {
    unglazed: 'sin esmaltar',
    matte: 'esmalte mate o sin esmaltar',
    glazed: 'esmaltada',
    either: 'esmaltada o sin esmaltar',
  },
  colors: {
    'dark-brown': 'marrón oscuro',
    brown: 'marrón',
    'red-brown': 'rojo ladrillo',
    terracotta: 'terracota',
    gray: 'gris',
    cream: 'crema',
    white: 'blanco',
    yellow: 'amarillo pálido',
    green: 'verde',
    celadon: 'celadón (verde grisáceo)',
    blue: 'azul',
    'dark-blue': 'azul oscuro',
    purple: 'morado',
  },
  groups: {
    conifer: 'Coníferas',
    deciduous: 'Caducos de follaje',
    flowering: 'Flor o fruto',
    evergreen: 'Perennes de hoja ancha',
  },
  joinOr: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} o ${items[items.length - 1]}`,
  joinAnd: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`,
};

export default pots;
