import type { DiagramTexts } from '../../../types';

export default {
  'branches-plan': {
    title: 'Las tres primeras ramas vistas desde arriba',
    desc: 'Maceta ovalada vista desde arriba, con el tronco en el medio. La primera rama sale hacia la izquierda y la segunda hacia la derecha, ambas avanzando un poco hacia delante, con unos 120 grados entre ellas. La rama trasera sale hacia atrás y un poco hacia la izquierda. Una flecha abajo indica desde dónde se mira el árbol.',
    legend: [
      'Primera rama: hacia un lado, avanzando un poco hacia delante',
      'Segunda rama: hacia el lado opuesto, un poco más arriba y más pequeña',
      'Rama trasera: hacia atrás y un poco hacia el lado, nunca escondida detrás del tronco',
      'Unos 120° entre la primera y la segunda rama',
      'Frente: desde donde se mira el árbol',
    ],
  },
  'branches-front': {
    title: 'Las ramas vistas de frente',
    desc: 'Árbol de tronco cónico visto de frente. La primera rama sale hacia la izquierda en la línea de un tercio de la altura; la segunda, hacia la derecha y un poco más arriba; la rama trasera asoma detrás del tronco, un poco hacia la izquierda; una rama corta viene hacia delante por encima de la altura de los ojos; el ápice cierra la copa.',
    legend: [
      'Primera rama, la más larga y la más gruesa',
      'Segunda rama, en el lado opuesto y un poco más arriba',
      'Rama trasera, visible entre las dos primeras',
      'Rama delantera, solo por encima de la altura de los ojos',
      'Ápice, que continúa la línea del tronco',
      'Cerca de un tercio de la altura del árbol',
    ],
  },
  'apex-lean': {
    title: 'Ápice inclinado hacia delante',
    desc: 'Árbol visto de lado, con el frente a la derecha. El tronco sale de la base y se inclina hacia quien mira, de modo que el ápice queda sobre la vertical del borde frontal de la maceta. Una línea discontinua más tenue marca la vertical de la base, para comparar.',
    legend: [
      'Ápice sobre la vertical del borde frontal de la maceta',
      'Borde frontal de la maceta',
      'Vertical de la base: el ápice no queda aquí',
      'Quien mira el árbol de frente',
    ],
  },
} satisfies DiagramTexts;
