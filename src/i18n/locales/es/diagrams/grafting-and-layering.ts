import type { DiagramTexts } from '../../../types';

export default {
  approach: {
    title: 'Injerto de aproximación, de lado y en corte',
    desc: 'La rama de un plantón en maceta corre por un surco poco profundo del tronco, en la misma dirección que el tronco, y va atada con cinta. En el corte, el cámbium de la rama toca el cámbium del tronco, sin holgura.',
    legend: [
      'Surco poco profundo en el tronco, hasta dejar el cámbium a la vista',
      'Rama del plantón donante, con la corteza raspada en el tramo del surco',
      'En corte: cámbium de la rama contra cámbium del tronco',
      'Tronco y rama creciendo en el mismo sentido',
      'Cinta de injertar bien apretada',
      'Corte de separación, solo cuando haya prendido',
    ],
  },
  'side-graft': {
    title: 'Injerto lateral en tres tiempos',
    desc: 'Primero, un corte inclinado en el tronco forma una lengüeta sujeta por abajo. Después, la púa recibe un corte en V asimétrico. Por último, entra entre el tronco y la lengüeta, con la cara larga contra el tronco, y se ata.',
    legend: [
      'Corte de unos 1,5 cm, inclinado hacia el centro',
      'Lengüeta de corteza y madera, sujeta por abajo',
      'Cara larga de la púa: contra el tronco',
      'Cara corta: del lado de la lengüeta',
      'Cinta bien apretada por encima de todo',
    ],
  },
  cleft: {
    title: 'Injerto de púa (de hendidura)',
    desc: 'De lado, el tronco cortado recto, con una hendidura en la parte de arriba y la púa afilada en cuña encajada en el borde. Desde arriba, la púa en la punta de la hendidura, con el cámbium contra el del tronco.',
    legend: [
      'Tronco cortado recto',
      'Hendidura en el medio del corte',
      'Púa afilada en cuña',
      'Corteza de la púa alineada con la del tronco',
      'Desde arriba: la púa queda en el borde, cámbium con cámbium',
    ],
  },
  thread: {
    title: 'Injerto por perforación',
    desc: 'Un brote largo del mismo árbol se pasa por un agujero que atraviesa el tronco y sale del otro lado, donde se quiere la rama nueva. En corte, el túnel poco profundo, con cuñas y sellado en las dos bocas.',
    legend: [
      'Brote largo del mismo árbol, sin hojas en el tramo que entra',
      'Túnel hecho con una broca un poco más ancha que el brote',
      'La salida define la posición y el ángulo de la rama nueva',
      'Cuña y pasta selladora en las dos bocas',
      'Corte en la entrada cuando la parte de fuera engorde más',
    ],
  },
  'root-graft': {
    title: 'Injerto de raíz para el nebari',
    desc: 'Un plantón sembrado junto al lado sin raíces atraviesa un agujero poco profundo e inclinado en la base del tronco. Cuando prende, se corta la copa del plantón y el tramo entre el tronco y el suelo se vuelve raíz visible.',
    legend: [
      'Plantón de unos dos años, con raíces en el sustrato',
      'Agujero poco profundo e inclinado en la base del tronco',
      'Copa del plantón: se quita solo después de al menos dos años',
      'Tramo entre el tronco y el suelo: se vuelve la raíz nueva',
      'Raíces que el tronco ya tenía: la nueva completa el abanico',
    ],
  },
  'double-cut': {
    title: 'Cambio de follaje en enebro',
    desc: 'Un enebro de follaje fino, en su propia maceta sujeta al tronco, cede una rama que entra en un corte profundo del tronco de follaje feo. En corte, la púa con dos cortes opuestos toca el cámbium en tres puntos.',
    legend: [
      'Enebro donante en su propia maceta, sujeta al tronco',
      'Corte profundo en el tronco que recibirá el follaje',
      'Púa con dos cortes opuestos, sin hojas en la base',
      'En corte: tres puntos de cámbium en contacto',
      'Dos meses después: corte hasta la mitad de la rama, debajo de la unión',
      'Separación del donante, meses después',
    ],
  },
} satisfies DiagramTexts;
