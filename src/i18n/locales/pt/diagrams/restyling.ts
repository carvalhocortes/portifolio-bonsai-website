import type { DiagramTexts } from '../../../types';

export default {
  'apex-change': {
    title: 'Troca de ápice: antes e depois',
    desc: 'À esquerda, uma árvore alta demais para o tronco, com o ápice velho no alto de um trecho reto e um galho lateral mais baixo. À direita, a mesma árvore depois: o trecho reto de cima foi descascado e virou jin, e o galho lateral foi aramado para cima e virou o novo ápice, mais baixo.',
    legend: [
      'Antes: ápice velho no alto de um trecho reto e sem conicidade',
      'Galho lateral mais baixo, escolhido para novo ápice',
      'Depois: o topo velho, descascado, vira jin',
      'Novo ápice aramado para cima, mais baixo que a ponta do jin',
    ],
  },
  'bending-tools': {
    title: 'Ráfia, arame e tensor numa dobra forte',
    desc: 'À esquerda, um galho visto em corte: a madeira no meio, uma camada de ráfia em volta, fios de arame no sentido do comprimento sobre ela e outra camada de ráfia por fora. À direita, um tronco com um galho grosso sendo puxado para baixo por um tensor preso a um ponto baixo do tronco, com proteções nos dois pontos de apoio; uma linha tracejada mostra a posição final do galho.',
    legend: [
      'Primeira camada de ráfia, como uma segunda casca',
      'Madeira do galho',
      'Fios de arame por cima da ráfia, cobertos por outra camada',
      'Tensor apertado aos poucos, ancorado no próprio tronco',
      'Proteção de borracha onde o arame do tensor encosta na casca',
    ],
  },
} satisfies DiagramTexts;
