import type { DiagramTexts } from '../../../types';

export default {
  'pot-section': {
    title: 'Maceta preparada, en corte',
    desc: 'Maceta baja cortada por la mitad, con la malla sobre el agujero de drenaje, la grapa de alambre en U doblada por debajo, el alambre de sujeción pasando sobre las raíces, el montículo de sustrato bajo el tronco y el mismo sustrato del fondo a la superficie.',
    legend: [
      'Malla sobre el agujero de drenaje',
      'Grapa de alambre en U, doblada por debajo de la maceta',
      'Alambre de sujeción: pasa por debajo, sube por los agujeros pequeños y sujeta el cepellón',
      'Montículo de sustrato bajo el tronco',
      'El mismo sustrato tamizado del fondo a la superficie, sin capa de grava',
      'Borde de la maceta: la base del tronco queda un poco por encima',
    ],
  },
  'pot-plan': {
    title: 'La maceta vista desde arriba: dónde va el tronco',
    desc: 'Maceta rectangular vista desde arriba, con dos agujeros de drenaje cubiertos con malla, cuatro agujeros pequeños con alambres hasta el tronco, el tronco fuera del centro y un poco detrás de la línea media, y marcas en los lugares que conviene evitar.',
    legend: [
      'Frente de la maceta, desde donde se mira el árbol',
      'Agujeros de drenaje, cubiertos con malla sujeta por una grapa',
      'Agujeros pequeños para el alambre de sujeción',
      'Tronco fuera del centro y un poco detrás de la línea media (el lado punteado opuesto también sirve)',
      'Evita el centro exacto y la mitad delantera (✗)',
    ],
  },
  'root-pruning': {
    title: 'Cuánta raíz podar',
    desc: 'Cepellón fuera de la maceta, visto de lado, con la línea de corte que quita de un tercio a la mitad por los lados y por debajo, la raíz gruesa que baja marcada para cortar y el centro junto al tronco sin tocar.',
    legend: [
      'Cepellón tal como salió de la maceta',
      'Línea de corte: quita de 1/3 a 1/2 por los lados y por debajo',
      'Raíz gruesa que baja: córtala (✗)',
      'Raíces laterales finas: acórtalas, pero consérvalas',
      'Centro junto al tronco: en el primer trasplante, no lo toques',
    ],
  },
  'height-right': {
    title: 'Altura correcta de plantación',
    desc: 'Árbol en una maceta baja con la base del tronco un poco por encima del borde y la superficie bajando suave hasta quedar justo por debajo de él.',
  },
  'height-low': {
    title: 'Árbol plantado demasiado hondo',
    desc: 'Árbol en una maceta baja con la base del tronco por debajo del borde, enterrada en el sustrato.',
  },
} satisfies DiagramTexts;
