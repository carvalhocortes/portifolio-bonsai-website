import type { DiagramTexts } from '../../../types';

export default {
  'solid-placement': {
    title: 'Onde pôr o adubo sólido',
    desc: 'À esquerda, vaso visto de cima com o tronco no meio e quatro porções de adubo junto aos cantos, fora de um círculo livre em volta do tronco. À direita, o mesmo vaso em corte, com a porção apoiada sobre o substrato e a água da rega passando por ela.',
    legend: [
      'Tronco',
      'Porção de adubo sólido junto ao canto do vaso',
      'Área livre em volta do tronco',
      'Em corte: o adubo fica sobre o substrato, não enterrado',
      'A água da rega passa pelo adubo e leva os nutrientes aos poucos',
    ],
  },
  calendar: {
    title: 'Calendário de adubação no hemisfério sul',
    desc: 'Linha do tempo de setembro a agosto dividida em primavera, verão, outono e inverno, com uma faixa para a zona subtropical e outra para planalto, litoral e equatorial. Nas duas, traço cheio de setembro a fevereiro e tracejado de março a maio; no inverno, a subtropical fica sem traço e as outras seguem tracejadas.',
    labels: {
      sep: 'S',
      oct: 'O',
      nov: 'N',
      dec: 'D',
      jan: 'J',
      feb: 'F',
      mar: 'M',
      apr: 'A',
      may: 'M',
      jun: 'J',
      jul: 'J',
      aug: 'A',
    },
    legend: [
      'Primavera (set–nov): comece quando surgirem as folhas novas',
      'Verão (dez–fev)',
      'Outono (mar–mai)',
      'Inverno (jun–ago)',
      'Zona subtropical, com geada',
      'Planalto, litoral e equatorial',
      'Traço cheio: NPK equilibrado, metade da dose, a cada 15 dias',
      'Tracejado: dose menor, pouco nitrogênio, mais fósforo e potássio',
      'Sem traço: não adube',
    ],
  },
} satisfies DiagramTexts;
