import type { DiagramTexts } from '../../../types';

export default {
  'cutting-geometry': {
    title: 'Cómo entra el esqueje en la maceta',
    desc: 'Esqueje en corte dentro de la maceta: la base se cortó justo por debajo de un nudo, casi la mitad del largo está enterrada, va inclinado y solo la parte de fuera tiene hojas.',
    legend: [
      'Corte justo por debajo de un nudo',
      'Parte enterrada: de un tercio a la mitad del largo',
      'Esqueje inclinado, no de pie',
      'Hojas solo en la parte de fuera; las de abajo se quitan',
      'Sustrato que drene bien, firme alrededor del esqueje',
    ],
  },
  taproot: {
    title: 'Primera poda de raíz del plantón de semilla',
    desc: 'A la izquierda, el plantón con la raíz pivotante larga y la línea de corte justo por debajo de las raíces laterales; a la derecha, el mismo plantón en una maceta baja, con las raíces abiertas en abanico.',
    legend: [
      'Raíz pivotante: baja recta y profunda',
      'Corte justo por debajo de las raíces laterales',
      'Raíces finas cerca del cuello: se quedan',
      'Raíces abiertas como radios, en una maceta baja',
      'Piedrecita en lugar de la pivotante (opcional)',
    ],
  },
} satisfies DiagramTexts;
