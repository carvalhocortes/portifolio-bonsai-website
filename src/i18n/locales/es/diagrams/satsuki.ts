import type { DiagramTexts } from '../../../types';

export default {
  'annual-cycle': {
    title: 'El año de la satsuki en Brasil',
    desc: 'Franja de doce meses, de septiembre a agosto, con seis períodos marcados: brotación y abono, floración, cuidados tras la flor, pausa de abono, abono de otoño y aclareo de yemas en invierno.',
    labels: {
      m1: 'sep',
      m2: 'oct',
      m3: 'nov',
      m4: 'dic',
      m5: 'ene',
      m6: 'feb',
      m7: 'mar',
      m8: 'abr',
      m9: 'may',
      m10: 'jun',
      m11: 'jul',
      m12: 'ago',
    },
    legend: [
      'Brotación: abono hasta un mes antes de la flor',
      'Floración: sin abono, sin mojar las flores',
      'Tras la flor: quitar flores, podar, alambrar, trasplantar',
      'Pausa de abono: se forman las yemas del año siguiente',
      'Abono de otoño, hasta el final de abril',
      'Aclareo de yemas; sin alambrar el tronco con frío',
    ],
  },
  'basal-vigor': {
    title: 'Vigor arriba y vigor en la base',
    desc: 'A la izquierda, un árbol común con la flecha más gruesa arriba. A la derecha, la satsuki con flechas gruesas en la base y brotes saliendo del pie del tronco.',
    legend: [
      'En la mayoría de los árboles, el vigor va a la copa',
      'En la satsuki, la copa es la parte débil',
      'Brotes de la base y del tronco bajo: quítalos pronto',
      'Poda más fuerte abajo y más suave arriba',
    ],
  },
  'two-shoots': {
    title: 'Dos brotes, dos hojas',
    desc: 'A la izquierda, la punta de una rama con cinco brotes nuevos. A la derecha, la misma punta con solo dos brotes de fuerza parecida, cada uno cortado justo encima de la segunda hoja.',
    legend: [
      'Tras la flor, cada punta echa varios brotes',
      'Deja dos de fuerza parecida, formando una horquilla',
      'Corta cada uno justo encima de la segunda hoja',
      'Los demás brotes salen a ras',
    ],
  },
  'bud-thinning': {
    title: 'Aclareo de yemas',
    desc: 'Rama vista de frente con cinco puntas, cada una con una yema hacia afuera, alineadas en horizontal. Las yemas hacia arriba, hacia abajo y hacia dentro aparecen discontinuas, para quitar.',
    legend: [
      'Yema hacia arriba: quítala',
      'Yema hacia abajo: quítala',
      'Yema dentro de la copa: quítala',
      'Queda una yema por punta, hacia afuera y un poco hacia arriba',
      'Yemas alineadas en un piso horizontal',
    ],
  },
  'cut-flush': {
    title: 'Corte a ras con alicate convexo',
    desc: 'Tronco en corte con la cicatriz de una rama cortada a ras, siguiendo la curva del tronco y cubierta por un callo fino.',
  },
  'cut-concave': {
    title: 'Hueco de alicate cóncavo',
    desc: 'Tronco en corte con un hueco en la madera donde estaba la rama; en la azalea no se cierra.',
  },
} satisfies DiagramTexts;
