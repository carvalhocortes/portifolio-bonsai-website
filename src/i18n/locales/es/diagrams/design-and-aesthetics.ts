import type { DiagramTexts } from '../../../types';

export default {
  proportion: {
    title: 'Proporción entre el grosor y la altura del tronco',
    desc: 'Tres árboles uno al lado del otro. El primero, macizo, tiene una altura de unas seis veces el grosor del tronco medido justo encima del ensanchamiento de la base. El segundo, más alto y esbelto, tiene unas diez a doce veces. El tercero es un bunjin de tronco largo y fino, mucho más allá de esa relación.',
    legend: [
      'Grosor del tronco, medido justo encima del ensanchamiento de la base',
      'Cerca de 1:6: árbol macizo, viejo y fuerte',
      'Cerca de 1:10 a 1:12: árbol elegante, más cerca de los árboles reales',
      'Bunjin: más allá de 1:18, solo en este estilo',
    ],
  },
  'mass-void': {
    title: 'Masas y vacíos',
    desc: 'Árbol de tronco sinuoso visto de frente, con masas de follaje mayores abajo y menores arriba. Un vacío grande queda del lado hacia el que se abre el árbol y un vacío menor queda del otro lado. Una línea discontinua tenue contornea la silueta.',
    legend: [
      'Vacío principal, del lado hacia el que se abre el árbol',
      'Vacío secundario, menor, que equilibra sin repetir',
      'Silueta: el contorno de la copa, sin simetría',
      'Ápice redondeado, hecho de masas pequeñas y juntas',
    ],
  },
  'trunk-line-good': {
    title: 'Línea de tronco con ritmo',
    desc: 'Tronco con base ancha, una curva marcada abajo, un tramo casi recto en el medio y curvas cada vez menores hasta el ápice, afinándose de la base hacia arriba.',
    legend: [
      'Base firme y ancha',
      'Curva más fuerte abajo, seguida de un tramo recto',
      'Curvas menores y más cortas cerca del ápice',
    ],
  },
  'trunk-line-bad': {
    title: 'Línea de tronco sin ritmo',
    desc: 'Tronco en S regular, con curvas del mismo tamaño de abajo arriba y el mismo grosor en toda la altura.',
    legend: ['Curvas iguales, como un muelle o una S repetida', 'Mismo grosor de la base al ápice'],
  },
} satisfies DiagramTexts;
