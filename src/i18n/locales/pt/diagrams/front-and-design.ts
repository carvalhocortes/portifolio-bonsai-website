import type { DiagramTexts } from '../../../types';

export default {
  'branches-plan': {
    title: 'Os três primeiros galhos vistos de cima',
    desc: 'Vaso oval visto de cima, com o tronco no meio. O primeiro galho sai para a esquerda e o segundo para a direita, ambos avançando um pouco para a frente, com cerca de 120 graus entre eles. O galho de trás sai para trás e um pouco para a esquerda. Uma seta embaixo indica de onde se olha a árvore.',
    legend: [
      'Primeiro galho: para um lado, avançando um pouco para a frente',
      'Segundo galho: para o lado oposto, um pouco acima e menor',
      'Galho de trás: para trás e um pouco para o lado, nunca escondido atrás do tronco',
      'Cerca de 120° entre o primeiro e o segundo galho',
      'Frente: de onde se olha a árvore',
    ],
  },
  'branches-front': {
    title: 'Os galhos vistos de frente',
    desc: 'Árvore de tronco cônico vista de frente. O primeiro galho sai para a esquerda na linha de um terço da altura; o segundo, para a direita e um pouco acima; o galho de trás aparece atrás do tronco, um pouco para a esquerda; um galho curto vem para a frente acima da altura dos olhos; o ápice fecha a copa.',
    legend: [
      'Primeiro galho, o mais longo e o mais grosso',
      'Segundo galho, do lado oposto e um pouco acima',
      'Galho de trás, visível entre os dois primeiros',
      'Galho da frente, só acima da altura dos olhos',
      'Ápice, continuando a linha do tronco',
      'Cerca de um terço da altura da árvore',
    ],
  },
  'apex-lean': {
    title: 'Ápice inclinado para a frente',
    desc: 'Árvore vista de lado, com a frente à direita. O tronco sai da base e se inclina para quem olha, de modo que o ápice fica sobre a vertical da borda da frente do vaso. Uma linha tracejada mais apagada marca a vertical da base, para comparar.',
    legend: [
      'Ápice sobre a vertical da borda da frente do vaso',
      'Borda da frente do vaso',
      'Vertical da base: o ápice não fica aqui',
      'Quem olha a árvore de frente',
    ],
  },
} satisfies DiagramTexts;
