import type { DiagramTexts } from '../../../types';

export default {
  'forest-plan': {
    title: 'Bosque visto desde arriba',
    desc: 'Maceta ovalada vista desde arriba con siete troncos de distinto grosor. El más grueso está a un tercio del ancho y más adelante; los demás forman triángulos desiguales, con más espacio libre delante.',
    legend: [
      'Árbol principal: el más grueso, a un tercio del ancho y más adelante',
      'Segundo árbol, cerca del principal',
      'Árboles delgados al fondo y a los lados',
      'Grupos de tres que forman triángulos de lados distintos',
      'Más espacio vacío delante y del lado de los árboles menores',
      'Línea a un tercio del ancho de la maceta',
      'Lado desde el que se mira (frente)',
    ],
  },
  'forest-front': {
    title: 'Bosque visto de frente',
    desc: 'El mismo bosque visto de frente: el árbol más alto y grueso a un tercio, los demás más bajos y delgados hacia el fondo y los lados, dentro de un triángulo desigual, sin ningún tronco escondido.',
    legend: [
      'Árbol principal, el más alto y grueso',
      'Segundo árbol, un poco inclinado hacia afuera',
      'Árboles menores hacia el fondo y los extremos',
      'Silueta del conjunto: triángulo de lados distintos',
      'Todos los troncos se ven; ninguno queda detrás de otro',
    ],
  },
  'rock-anchors': {
    title: 'Plantación sobre roca en corte',
    desc: 'Laja de piedra cortada por la mitad, con una concavidad arriba. Anclajes de alambre pegados a la piedra, muro de arcilla en el borde, sustrato dentro, raíces sujetas por alambres cruzados y musgo cubriéndolo todo.',
    legend: [
      'Piedra dura y oscura, con una concavidad arriba',
      'Anclaje de alambre pegado a la piedra',
      'Muro de arcilla en rollitos, que sostiene el sustrato',
      'Sustrato sobre la piedra',
      'Alambres de anclajes distintos cruzados sobre las raíces',
      'Musgo cubriendo el sustrato',
    ],
  },
  'root-over-rock': {
    title: 'Raíz sobre roca en tres etapas',
    desc: 'Tres cuadros lado a lado: plantón con las raíces sobre la piedra, vendadas y enterradas en arena en una maceta honda; las mismas raíces engrosadas un año o más después; el árbol en la maceta de bonsái con las raíces a la vista abrazando la piedra.',
    legend: [
      'Raíces abiertas sobre la piedra, vendadas con cinta y enterradas en arena gruesa hasta la base del tronco',
      'Un año o más después: arena lavada, cinta cortada, raíces engrosadas y sujetas a la piedra',
      'En la maceta de bonsái: raíces a la vista sobre la piedra, entrando en el sustrato',
    ],
  },
  'spacing-good': {
    title: 'Bosque bien distribuido',
    desc: 'Troncos de alturas y grosores distintos, con espacios desiguales entre ellos.',
  },
  'spacing-bad': {
    title: 'Bosque en fila',
    desc: 'Troncos iguales, de la misma altura, en fila y con espacios iguales, y un tronco escondido detrás de otro.',
  },
} satisfies DiagramTexts;
