import type { DiagramTexts } from '../../../types';

export default {
  'ring-position': {
    title: 'Dónde va el anillo y qué ancho tiene',
    desc: 'Tronco con el anillo del acodo: el borde de arriba del anillo coincide con la futura base del tronco, es irregular, y la franja sin corteza mide cerca de una vez y media el diámetro del tronco.',
    legend: [
      'Futura base del tronco: el anillo empieza justo debajo',
      'Borde de arriba irregular: de él salen las raíces',
      'Ancho de la franja: cerca de 1,5 veces el diámetro',
      'Madera desnuda, sin corteza y sin cámbium',
      'Diámetro del tronco en el punto del acodo',
    ],
  },
  'ring-vs-tourniquet': {
    title: 'Anillo o torniquete',
    desc: 'A la izquierda, el anillo: una franja de corteza retirada, con las raíces saliendo del borde de arriba. A la derecha, el torniquete: un alambre muy apretado, con un callo justo encima, de donde salen las raíces.',
    legend: [
      'Anillo: corteza y cámbium retirados hasta la madera',
      'Las raíces salen del borde de arriba del anillo',
      'Torniquete: alambre grueso muy apretado, sin cortar la corteza',
      'Callo justo encima del alambre, de donde salen las raíces',
      'Corte para separar: justo debajo de las raíces con anillo; en la línea del alambre con torniquete',
    ],
  },
  'split-pot': {
    title: 'Acodo con maceta partida',
    desc: 'Corte de un acodo hecho con una maceta de plástico partida por la mitad y cerrada alrededor del tronco, llena de esfagno, con el anillo en la mitad de abajo y la maceta sujeta al tronco.',
    legend: [
      'Maceta de plástico partida y cerrada alrededor del tronco',
      'Esfagno húmedo llenando la maceta',
      'Anillo en la mitad de abajo: las raíces suben por el esfagno',
      'Agujeros en el fondo para que escurra el agua',
      'Cordel o alambre que sujeta la maceta al tronco',
    ],
  },
} satisfies DiagramTexts;
