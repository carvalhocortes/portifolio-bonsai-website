import type { DiagramTexts } from '../../../types';

export default {
  'trunk-chop-series': {
    title: 'Conicidad por cortes sucesivos',
    desc: 'Tres etapas del mismo tronco. En el año 0, un tronco alto y fino con el corte marcado a cerca de un tercio de la altura, encima de un par de yemas. En el año 2, la base ha engordado, la nueva guía ha crecido alta y libre y tiene marcado un nuevo corte, más corto. En el año 4, el tronco tiene tramos cada vez más cortos y finos y ramas que salen de las yemas conservadas.',
    legend: [
      'Año 0: corte inclinado a cerca de un tercio de la altura, justo encima de un par de yemas',
      'La yema de abajo se convierte en la primera rama',
      'Año 2: la nueva guía creció libre y engordó; corta de nuevo, dejando un tramo más corto',
      'Año 4: cada tramo es más corto y más fino que el de abajo',
    ],
  },
  'sacrifice-branch': {
    title: 'Tres usos de la rama de sacrificio',
    desc: 'Tres árboles uno al lado del otro. En el primero, una rama baja crece libre y larga para engordar la base. En el segundo, un árbol ya diseñado deja crecer libre solo una rama del ápice. En el tercero, una rama justo encima de una cicatriz crece libre para ayudar a cerrarla.',
    legend: [
      'Rama baja libre: engorda la base y el tramo inferior del tronco',
      'Árbol ya diseñado: solo una rama del ápice crece libre y se corta cada invierno',
      'Rama justo encima de una cicatriz: más savia ahí ayuda a cerrarla',
    ],
  },
  'nebari-top-good': {
    title: 'Nebari visto desde arriba: raíces en abanico',
    desc: 'Tronco visto desde arriba, con raíces gruesas que salen en todas las direcciones, rectas y sin cruzarse, como los radios de una rueda irregular.',
    legend: ['Tronco', 'Raíces gruesas hacia todos los lados, afinándose a partir del tronco'],
  },
  'nebari-top-bad': {
    title: 'Nebari visto desde arriba: raíces de un solo lado',
    desc: 'Tronco visto desde arriba, con las raíces gruesas todas de un lado, una raíz que da la vuelta al tronco y otra que cruza por encima de las demás.',
    legend: ['Raíces gruesas de un solo lado', 'Raíz que da la vuelta al tronco o cruza las demás'],
  },
} satisfies DiagramTexts;
