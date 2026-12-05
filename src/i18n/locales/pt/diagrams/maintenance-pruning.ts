import type { DiagramTexts } from '../../../types';

export default {
  'unwanted-branches': {
    title: 'Os seis galhos que quase sempre saem',
    desc: 'Árvore vista de frente, num vaso, com os galhos que ficam em traço cheio e seis tipos de galho a tirar em tracejado, cada um com um número.',
    legend: [
      'Galho que cruza a frente do tronco',
      'Broto que sobe ou desce reto de um galho horizontal',
      'Galho paralelo a outro, logo acima ou abaixo (fica um)',
      'Vários galhos saindo do mesmo ponto (fica um ou dois)',
      'Galho no lado de dentro de uma curva do tronco',
      'Broto ladrão na base ou no tronco',
    ],
  },
  'bud-cut-right': {
    title: 'Corte certo acima da gema',
    desc: 'Ramo cortado em diagonal pouco acima de uma gema voltada para fora; a parte tirada aparece apagada e uma seta mostra o broto novo crescendo para fora.',
    legend: [
      'Corte em diagonal, uns 3 mm acima da gema',
      'Gema voltada para fora: o broto novo cresce para lá',
    ],
  },
  'bud-cut-wrong': {
    title: 'Cortes errados acima da gema',
    desc: 'Dois ramos marcados com X: no primeiro, o corte passa pela gema; no segundo, sobra um toco comprido acima dela.',
    legend: ['Rente demais: o corte fere a gema', 'Longe demais: sobra um toco que seca'],
  },
} satisfies DiagramTexts;
