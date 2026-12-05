import type { DiagramTexts } from '../../../types';

export default {
  'stock-good': {
    title: 'Muda de viveiro que vale a compra',
    desc: 'Muda num vaso plástico de viveiro com a copa afastada: raízes grossas saindo para os lados, tronco que afina e tem movimento, galhos curtos nascendo baixo e um galho bem colocado para virar o novo ápice.',
    legend: [
      'Raízes grossas saindo para vários lados',
      'Tronco que afina da base para cima, com movimento',
      'Galhos curtos e baixos, ramificados perto do tronco',
      'Galho que pode virar o novo ápice',
    ],
  },
  'stock-bad': {
    title: 'Muda de viveiro que não serve para bonsai',
    desc: 'Muda num vaso plástico de viveiro com raiz dando volta no tronco, tronco cilíndrico sem conicidade, calo de enxerto alto e galhos longos só no alto, sob uma copa concentrada no topo.',
    legend: [
      'Raiz que dá volta no tronco',
      'Tronco da mesma grossura de cima a baixo',
      'Ponto de enxerto alto, com calo',
      'Galhos longos, só no alto',
    ],
  },
  'first-cut': {
    title: 'Primeiro corte do tronco',
    desc: 'À esquerda, um tronco alto visto de lado, com a frente à direita: uma linha tracejada inclinada marca o corte logo acima de um galho que sai para a frente, descendo para trás. À direita, o mesmo tronco depois do corte, com esse galho aramado para cima continuando a linha do tronco.',
    legend: [
      'Corte inclinado, logo acima do galho, com a face para trás',
      'Galho voltado para a frente, que vira o novo ápice',
      'A cicatriz fica atrás, longe de quem olha',
      'Novo ápice aramado para cima, seguindo o tronco',
    ],
  },
} satisfies DiagramTexts;
