import type { DiagramTexts } from '../../../types';

export default {
  decision: {
    title: 'Cómo elegir la primera especie',
    desc: 'Árbol de decisión. La primera pregunta es si el lugar al aire libre recibe cuatro horas o más de sol directo; si no, la salida es el ficus y replantear el lugar. Si sí, la segunda pregunta es la zona climática, que lleva a cuatro listas de especies.',
    legend: [
      '¿El lugar, al aire libre, recibe 4 horas o más de sol directo?',
      'No: ficus, cerca de una ventana luminosa y sacándolo al sol de vez en cuando; y replantea el lugar',
      'Sí: ¿cuál es tu zona?',
      'Cálida todo el año (ecuatorial, litoral): ficus, carmona, serissa, buganvilla, pitanga, jaboticaba',
      'Semiárido: buganvilla y ficus; nativas a media sombra',
      'Sierras (altitud): casi todas, incluidos el olmo chino y el enebro',
      'Sur (subtropical): olmo chino y enebro; tropicales con abrigo en el frío',
    ],
  },
} satisfies DiagramTexts;
