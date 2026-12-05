import type { DiagramTexts } from '../../../types';

export default {
  proportions: {
    title: 'Proporción entre árbol y maceta',
    desc: 'Árbol en una maceta baja con cuatro medidas: la altura del árbol, el largo de la maceta cerca de dos tercios de ella, el diámetro del tronco justo encima de las raíces y la profundidad de la maceta cerca de ese diámetro.',
    legend: [
      'Altura del árbol, de la superficie del sustrato al ápice',
      'Largo de la maceta: cerca de 2/3 de la altura (o del ancho de la copa, si es mayor)',
      'Diámetro del tronco justo encima de las raíces',
      'Profundidad de la maceta: cerca de ese diámetro',
    ],
  },
  'shape-by-style': {
    title: 'Forma de la maceta según el estilo',
    desc: 'Cinco árboles esquemáticos, cada uno en su maceta vista de lado: erguido formal en rectangular baja, erguido informal en ovalada, cascada en maceta honda, bunjin en maceta redonda pequeña y bosque en bandeja larga y baja.',
    legend: [
      'Erguido formal: rectangular baja, de esquinas rectas',
      'Erguido informal e inclinado: ovalada o rectangular de esquinas redondeadas',
      'Cascada: maceta honda, cuadrada, redonda o hexagonal',
      'Bunjin: maceta pequeña y sencilla, redonda y baja',
      'Bosque: bandeja larga y muy baja',
    ],
  },
} satisfies DiagramTexts;
