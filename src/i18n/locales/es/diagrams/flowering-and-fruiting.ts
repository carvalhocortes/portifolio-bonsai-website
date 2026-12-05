import type { DiagramTexts } from '../../../types';

export default {
  'bud-position': {
    title: 'Dónde nace la flor',
    desc: 'Cuatro cuadros de ramas. En el primero, flores en la punta de brotes nuevos. En el segundo, flores a lo largo de una rama del año anterior. En el tercero, flores en la punta de ramitas cortas sobre una rama vieja. En el cuarto, flores pegadas al tronco grueso.',
    legend: [
      'En la punta del brote nuevo, el mismo año: buganvilla, caliandra, satsuki',
      'En las axilas de la rama del año anterior: acebo, eleagno',
      'En ramitas cortas (dardos) sobre madera vieja: manzano, membrillero, piracanta, granado',
      'En el tronco y las ramas gruesas: jaboticaba',
    ],
  },
  'fruit-load-good': {
    title: 'Un fruto por rama',
    desc: 'Rama recta con hojas y un único fruto colgando.',
  },
  'fruit-load-bad': {
    title: 'Rama sobrecargada',
    desc: 'Rama doblada hacia abajo por un racimo de siete frutos; una línea discontinua muestra la posición original de la rama.',
  },
} satisfies DiagramTexts;
