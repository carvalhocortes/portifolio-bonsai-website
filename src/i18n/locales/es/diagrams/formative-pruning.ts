import type { DiagramTexts } from '../../../types';

export default {
  'concave-cut': {
    title: 'Corte cóncavo y corte plano al quitar una rama',
    desc: 'Tronco visto en sección, en cuatro cuadros: arriba, justo después de quitar la rama, un corte hundido y un corte plano; abajo, años después, el tronco liso en el primer caso y un bulto, marcado con una X, en el segundo.',
    legend: [
      'Corte cóncavo: se hunde un poco en el tronco',
      'Años después: la corteza cierra por encima y el tronco queda liso',
      'Corte plano: queda al nivel de la corteza',
      'Años después: la cicatriz se hincha y forma un bulto',
    ],
  },
  'new-leader': {
    title: 'Cambiar la punta de una rama gruesa',
    desc: 'Dos cuadros: a la izquierda, una rama gruesa y larga con una rama lateral fina en el medio y una línea de corte justo después de ella; a la derecha, años después, la rama acortada, con el hombro quitado en diagonal y la rama lateral, ya gruesa, como nueva punta.',
    legend: [
      'Rama demasiado gruesa y larga: la punta se quita',
      'Rama lateral más pequeña, que será la nueva punta',
      'Primer corte: justo después de la rama, dejando un hombro corto',
      'Cuando la rama nueva se afiance, quita el hombro en diagonal',
    ],
  },
} satisfies DiagramTexts;
