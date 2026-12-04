import type { DiagramTexts } from '../../../types';

export default {
  'pot-section': {
    title: 'Vaso preparado, em corte',
    desc: 'Vaso raso cortado ao meio, com a tela sobre o furo de drenagem, o grampo em U dobrado por baixo, o arame de amarração passando sobre as raízes, o montinho de substrato sob o tronco e o mesmo substrato do fundo até a superfície.',
    legend: [
      'Tela sobre o furo de drenagem',
      'Grampo de arame em U, dobrado por baixo do vaso',
      'Arame de amarração: passa por baixo, sobe pelos furos pequenos e prende o torrão',
      'Montinho de substrato sob o tronco',
      'O mesmo substrato peneirado do fundo à superfície, sem camada de pedrisco',
      'Borda do vaso: a base do tronco fica um pouco acima dela',
    ],
  },
  'pot-plan': {
    title: 'Vaso visto de cima: onde vai o tronco',
    desc: 'Vaso retangular visto de cima, com dois furos de drenagem cobertos por tela, quatro furos pequenos com arames até o tronco, o tronco fora do centro e um pouco atrás da linha do meio, e marcas de lugares a evitar.',
    legend: [
      'Frente do vaso, de onde a árvore é vista',
      'Furos de drenagem, cobertos com tela presa por grampo',
      'Furos pequenos para o arame de amarração',
      'Tronco fora do centro e um pouco atrás da linha do meio (o lado tracejado oposto também serve)',
      'Evite o centro exato e a metade da frente (✗)',
    ],
  },
  'root-pruning': {
    title: 'Quanto podar de raiz',
    desc: 'Torrão fora do vaso, visto de lado, com a linha de corte que tira de um terço à metade pelos lados e por baixo, a raiz grossa que desce marcada para corte e o miolo junto ao tronco preservado.',
    legend: [
      'Torrão como saiu do vaso',
      'Linha de corte: tire de 1/3 a 1/2 pelos lados e por baixo',
      'Raiz grossa que desce: corte (✗)',
      'Raízes laterais finas: encurte, mas preserve',
      'Miolo junto ao tronco: no primeiro transplante, não mexa',
    ],
  },
  'height-right': {
    title: 'Altura certa do plantio',
    desc: 'Árvore num vaso raso com a base do tronco um pouco acima da borda e a superfície descendo suave até ficar logo abaixo dela.',
  },
  'height-low': {
    title: 'Árvore plantada funda demais',
    desc: 'Árvore num vaso raso com a base do tronco abaixo da borda, escondida no substrato.',
  },
} satisfies DiagramTexts;
