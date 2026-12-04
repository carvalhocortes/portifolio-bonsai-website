import type { DiagramTexts } from '../../../types';

export default {
  'root-ball': {
    title: 'Tamaño del cepellón y corte de raíces en dos visitas',
    desc: 'A la izquierda, un árbol en corte con el cepellón bajo el suelo: la profundidad es al menos tres veces el diámetro de la base del tronco y el ancho unas cuatro veces, más ancho del lado con más raíces. A la derecha, visto desde arriba, el círculo de corte de las raíces dividido en dos mitades: una cortada en la primera visita y la otra meses después.',
    legend: [
      'Diámetro de la base del tronco (la medida de referencia)',
      'Profundidad: al menos 3 veces la base',
      'Ancho: unas 4 veces la base',
      'Lado con más raíces: deja el cepellón más ancho',
      'Primera visita: corta esta mitad y deja el árbol en su lugar',
      'Segunda visita, meses después: corta la otra mitad y extrae',
    ],
  },
} satisfies DiagramTexts;
