import type { DiagramTexts } from '../../../types';

export default {
  'four-types': {
    title: 'Los cuatro tipos de madera muerta',
    desc: 'Cuatro troncos lado a lado. La corteza viva aparece rellena; la madera muerta, en contorno claro con vetas: un ápice y una rama secos (jin), una franja sin corteza en el tronco que termina antes del suelo (shari), un tronco rajado y excavado (sabamiki) y un hueco redondeado (uro).',
    legend: [
      'Jin: rama o ápice seco, sin corteza',
      'Shari: franja del tronco sin corteza, que termina por encima del sustrato',
      'Sabamiki: tronco rajado y excavado por dentro',
      'Uro: hueco redondeado donde cayó una rama y la madera se pudrió',
    ],
  },
  'live-vein': {
    title: 'Vena viva: cada rama unida a las raíces',
    desc: 'Tronco de enebro casi todo de madera muerta, con tres franjas de corteza viva. Cada una sale de la base de una rama o del ápice y baja hasta las raíces; la del ápice gira alrededor del tronco y pasa por detrás.',
    legend: [
      'Vena de la rama baja: baja hasta las raíces del mismo lado',
      'Vena del ápice: gira alrededor del tronco; el tramo discontinuo pasa por detrás',
      'Vena de la rama alta',
      'Ancho de la vena: al menos el de la base de la rama que alimenta',
      'Franja de corteza viva en la base: el shari termina antes del sustrato',
    ],
  },
  'shari-widening': {
    title: 'Ensanchar el shari a lo largo de los años',
    desc: 'El mismo tronco en corte, tres veces: primero con una franja estrecha de madera expuesta, luego con la franja más ancha y por último el shari maduro, todavía con corteza viva en más de la mitad de la vuelta y bordes engrosados.',
    legend: [
      'Primera apertura: franja estrecha',
      'Uno o dos años después, con el árbol fuerte: la franja se ensancha un poco',
      'Shari maduro: la corteza viva todavía cubre más de la mitad de la vuelta del tronco',
      'Borde de la vena viva (callo), que engrosa y avanza sobre la madera',
    ],
  },
  'jin-tip-first': {
    title: 'Jin afinado desde la punta',
    desc: 'Jin que sale del tronco grueso en la base y se afina poco a poco hasta una punta irregular, de fibras desgarradas.',
  },
  'jin-pencil': {
    title: 'Jin afinado por la base',
    desc: 'Jin con la base rebajada hasta quedar tan fina como la punta, que termina lisa y cónica, como un lápiz afilado.',
  },
} satisfies DiagramTexts;
