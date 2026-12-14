import type { DiagramTexts } from '../../../types';

export default {
  'hormone-balance': {
    title: 'Auxina y citoquinina entre la copa y la raíz',
    desc: 'Árbol con copa, tronco y raíces bajo el sustrato. Una flecha baja desde la punta de un brote hasta las raíces y otra sube desde la punta de una raíz hasta la copa.',
    legend: [
      'Punta del brote: produce auxina',
      'La auxina baja y ayuda a formar raíces nuevas',
      'Punta de la raíz: produce citoquinina',
      'La citoquinina sube y hace brotar las yemas de la copa',
    ],
  },
  'bud-arrangement': {
    title: 'Dónde cortar en hojas opuestas y alternas',
    desc: 'Dos ramas. A la izquierda, hojas en pares, con una línea de corte justo encima de un par y dos ramas nuevas abriéndose en horquilla. A la derecha, hojas una a cada lado por turno, con la línea de corte encima de una yema orientada hacia fuera y una rama nueva creciendo hacia ese lado.',
    legend: [
      'Hojas opuestas: un par en cada nudo',
      'Corta justo encima del par',
      'Nacen dos ramas, en horquilla; quita una si quieres una sola rama',
      'Hojas alternas: una en cada nudo, cambiando de lado',
      'Corta justo encima de la yema orientada hacia fuera',
      'La rama nueva sigue la dirección de la yema',
    ],
  },
} satisfies DiagramTexts;
