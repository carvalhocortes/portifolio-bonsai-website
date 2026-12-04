import type { DiagramTexts } from '../../../types';

export default {
  'stock-good': {
    title: 'Plantón de vivero que vale la pena comprar',
    desc: 'Plantón en una maceta de plástico de vivero con la copa apartada: raíces gruesas que salen hacia los lados, un tronco que se afina y tiene movimiento, ramas cortas que nacen bajas y una rama bien colocada para convertirse en el nuevo ápice.',
    legend: [
      'Raíces gruesas que salen hacia varios lados',
      'Tronco que se afina de la base hacia arriba, con movimiento',
      'Ramas cortas y bajas, ramificadas cerca del tronco',
      'Rama que puede convertirse en el nuevo ápice',
    ],
  },
  'stock-bad': {
    title: 'Plantón de vivero que no sirve para bonsái',
    desc: 'Plantón en una maceta de plástico de vivero con una raíz que da la vuelta al tronco, un tronco cilíndrico sin conicidad, un callo de injerto alto y ramas largas solo arriba, bajo una copa concentrada en lo alto.',
    legend: [
      'Raíz que da la vuelta al tronco',
      'Tronco del mismo grosor de arriba abajo',
      'Punto de injerto alto, con callo',
      'Ramas largas, solo arriba',
    ],
  },
  'first-cut': {
    title: 'Primer corte del tronco',
    desc: 'A la izquierda, un tronco alto visto de lado, con el frente a la derecha: una línea discontinua inclinada marca el corte justo encima de una rama que sale hacia el frente, bajando hacia atrás. A la derecha, el mismo tronco después del corte, con esa rama alambrada hacia arriba, continuando la línea del tronco.',
    legend: [
      'Corte inclinado, justo encima de la rama, con la cara hacia atrás',
      'Rama orientada hacia el frente, que se convierte en el nuevo ápice',
      'La cicatriz queda detrás, lejos de quien mira',
      'Nuevo ápice alambrado hacia arriba, siguiendo el tronco',
    ],
  },
} satisfies DiagramTexts;
