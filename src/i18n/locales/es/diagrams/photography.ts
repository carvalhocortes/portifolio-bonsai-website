import type { DiagramTexts } from '../../../types';

export default {
  'camera-height': {
    title: 'Altura de la cámara para fotografiar un bonsái',
    desc: 'Vista de lado: un bonsái en una maceta sobre una mesa y, a la izquierda, un móvil en un trípode. Una línea discontinua sale del móvil en horizontal y llega al árbol a un tercio de la altura entre el borde de la maceta y el ápice. A la derecha, bien detrás del árbol, un panel liso oscuro, a la sombra.',
    legend: [
      'Punto a un tercio de la altura, entre el borde de la maceta y el ápice',
      'Móvil firme y con el objetivo recto, ni hacia arriba ni hacia abajo',
      'Distancia entre el árbol y el fondo: cuanto mayor, más se borra el fondo',
      'Fondo liso, de un solo color, a la sombra',
    ],
  },
} satisfies DiagramTexts;
