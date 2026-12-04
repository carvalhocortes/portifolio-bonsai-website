import type { DiagramTexts } from '../../../types';

export default {
  'cascade-geometry': {
    title: 'Semicascata e cascata: até onde o tronco desce',
    desc: 'À esquerda, uma semicascata num vaso de profundidade média: o tronco sai do vaso, desce de lado e a ponta fica abaixo da borda, mas acima da base do vaso. À direita, uma cascata num vaso fundo: o tronco desce a cerca de 45 graus, serpenteia e a ponta passa abaixo da base do vaso; um ápice curto e ereto fica acima do vaso.',
    legend: [
      'Borda do vaso: a semicascata desce abaixo dela',
      'Base do vaso: a ponta da semicascata não passa dela',
      'Ápice curto e ereto, acima do vaso, na cascata',
      'Descida inicial de cerca de 45°',
      'Ponta da cascata abaixo da base do vaso, voltada um pouco para cima',
      'Vaso fundo, de profundidade diferente do comprimento da cascata',
    ],
  },
  'style-lines': {
    title: 'A linha principal de cinco estilos',
    desc: 'Cinco silhuetas lado a lado: bunjin com tronco longo e nu e folhagem só no alto; raiz exposta com o tronco apoiado em raízes altas e nuas; varrido pelo vento com tronco inclinado e galhos curtos todos para o mesmo lado; tronco duplo com dois troncos da mesma base, o menor atrás; vassoura com tronco reto que se abre em leque num ponto só.',
    legend: [
      'Bunjin: tronco nu em boa parte da altura, folhagem só no terço de cima',
      'Raiz exposta: raízes nuas ocupando de um terço à metade da altura',
      'Varrido pelo vento: tudo, do tronco aos galhos, aponta para o mesmo lado',
      'Tronco duplo: troncos diferentes em altura e grossura, nascendo da base',
      'Vassoura: tronco reto que se divide em vários galhos no mesmo ponto',
    ],
  },
  'broom-chop': {
    title: 'Vassoura: corte do tronco e escolha dos líderes',
    desc: 'À esquerda, um tronco reto cortado em V, com a ponta do V fora do centro, e ráfia enrolada logo abaixo do corte. No meio, o mesmo tronco um ano depois, com quatro líderes abertos em leque, a cerca de 30 a 45 graus da vertical. À direita, anos depois, os líderes já ramificados formam uma copa em leque arredondada.',
    legend: [
      'Corte em V, um pouco fora do centro, no começo da primavera',
      'Ráfia em volta do topo por um ou dois anos, para não formar calombos',
      'Três a cinco líderes abertos a 30–45° da vertical',
      'Nos anos seguintes, cada líder é encurtado e ramifica em intervalos cada vez menores',
    ],
  },
} satisfies DiagramTexts;
