import type { DiagramTexts } from '../../../types';

export default {
  'reduction-cut': {
    title: 'Reducción del tronco de un ficus hasta una rama lateral',
    desc: 'Dos cuadros. A la izquierda, un tronco grueso cortado recto justo encima de una rama lateral que sube y se convierte en el nuevo ápice, con el borde del corte cubierto de pasta. A la derecha, un año después, la rama ya más gruesa y el borde del corte rebajado en rampa hacia ella.',
    legend: [
      'Corte recto, justo encima de la rama que será el ápice',
      'El nuevo ápice debe tener al menos la mitad del grosor del tronco en el corte',
      'Pasta solo en el borde del corte, donde está la corteza viva',
      'Un año después, con el ápice fuerte, rebaja el hombro del corte en rampa',
    ],
  },
} satisfies DiagramTexts;
