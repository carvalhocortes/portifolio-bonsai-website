import type { DiagramTexts } from '../../../types';

export default {
  'cascade-geometry': {
    title: 'Semicascada y cascada: hasta dónde baja el tronco',
    desc: 'A la izquierda, una semicascada en una maceta de profundidad media: el tronco sale de la maceta, baja de lado y la punta queda por debajo del borde, pero por encima de la base de la maceta. A la derecha, una cascada en una maceta honda: el tronco baja a unos 45 grados, serpentea y la punta pasa por debajo de la base de la maceta; un ápice corto y erguido queda por encima de la maceta.',
    legend: [
      'Borde de la maceta: la semicascada baja por debajo de él',
      'Base de la maceta: la punta de la semicascada no pasa de ella',
      'Ápice corto y erguido, por encima de la maceta, en la cascada',
      'Bajada inicial de unos 45°',
      'Punta de la cascada por debajo de la base de la maceta, girada un poco hacia arriba',
      'Maceta honda, de profundidad distinta del largo de la cascada',
    ],
  },
  'style-lines': {
    title: 'La línea principal de cinco estilos',
    desc: 'Cinco siluetas una al lado de otra: bunjin con tronco largo y desnudo y follaje solo arriba; raíz expuesta con el tronco apoyado en raíces altas y desnudas; barrido por el viento con tronco inclinado y ramas cortas todas hacia el mismo lado; tronco doble con dos troncos de la misma base, el menor detrás; escoba con tronco recto que se abre en abanico en un solo punto.',
    legend: [
      'Bunjin: tronco desnudo en buena parte de la altura, follaje solo en el tercio superior',
      'Raíz expuesta: raíces desnudas que ocupan de un tercio a la mitad de la altura',
      'Barrido por el viento: todo, del tronco a las ramas, apunta hacia el mismo lado',
      'Tronco doble: troncos distintos en altura y grosor, que nacen de la base',
      'Escoba: tronco recto que se divide en varias ramas en el mismo punto',
    ],
  },
  'broom-chop': {
    title: 'Escoba: corte del tronco y elección de las guías',
    desc: 'A la izquierda, un tronco recto cortado en V, con la punta de la V fuera del centro, y rafia enrollada justo debajo del corte. En el medio, el mismo tronco un año después, con cuatro guías abiertas en abanico, a unos 30 a 45 grados de la vertical. A la derecha, años después, las guías ya ramificadas forman una copa en abanico redondeada.',
    legend: [
      'Corte en V, un poco fuera del centro, a principios de la primavera',
      'Rafia alrededor de la punta durante uno o dos años, para que no se formen bultos',
      'De tres a cinco guías abiertas a 30–45° de la vertical',
      'En los años siguientes, cada guía se acorta y ramifica a intervalos cada vez más cortos',
    ],
  },
} satisfies DiagramTexts;
