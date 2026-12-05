import type { DiagramTexts } from '../../../types';

export default {
  'apex-change': {
    title: 'Cambio de ápice: antes y después',
    desc: 'A la izquierda, un árbol demasiado alto para su tronco, con el ápice viejo en lo alto de un tramo recto y una rama lateral más baja. A la derecha, el mismo árbol después: el tramo recto de arriba se descortezó y se convirtió en jin, y la rama lateral se alambró hacia arriba y pasó a ser el nuevo ápice, más bajo.',
    legend: [
      'Antes: ápice viejo en lo alto de un tramo recto y sin conicidad',
      'Rama lateral más baja, elegida como nuevo ápice',
      'Después: la cima vieja, descortezada, se convierte en jin',
      'Nuevo ápice alambrado hacia arriba, más bajo que la punta del jin',
    ],
  },
  'bending-tools': {
    title: 'Rafia, alambre y tensor en una curva fuerte',
    desc: 'A la izquierda, una rama vista en corte: la madera en el centro, una capa de rafia alrededor, hilos de alambre a lo largo sobre ella y otra capa de rafia por fuera. A la derecha, un tronco con una rama gruesa que un tensor sujeto a un punto bajo del tronco tira hacia abajo, con protecciones en los dos puntos de apoyo; una línea discontinua muestra la posición final de la rama.',
    legend: [
      'Primera capa de rafia, como una segunda corteza',
      'Madera de la rama',
      'Hilos de alambre sobre la rafia, cubiertos por otra capa',
      'Tensor apretado poco a poco, anclado en el propio tronco',
      'Protección de goma donde el alambre del tensor toca la corteza',
    ],
  },
} satisfies DiagramTexts;
