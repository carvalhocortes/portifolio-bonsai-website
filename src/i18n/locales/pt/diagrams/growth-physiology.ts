import type { DiagramTexts } from '../../../types';

export default {
  'hormone-balance': {
    title: 'Auxina e citocinina entre a copa e a raiz',
    desc: 'Árvore com copa, tronco e raízes sob o substrato. Uma seta desce da ponta de um broto até as raízes e outra sobe da ponta de uma raiz até a copa.',
    legend: [
      'Ponta do broto: produz auxina',
      'A auxina desce e ajuda a formar raízes novas',
      'Ponta da raiz: produz citocinina',
      'A citocinina sobe e faz as gemas da copa brotarem',
    ],
  },
  'bud-arrangement': {
    title: 'Onde cortar em folhas opostas e alternas',
    desc: 'Dois ramos. À esquerda, folhas em pares, com uma linha de corte logo acima de um par e dois ramos novos abrindo em forquilha. À direita, folhas uma de cada lado, com a linha de corte acima de uma gema virada para fora e um ramo novo crescendo para esse lado.',
    legend: [
      'Folhas opostas: um par em cada nó',
      'Corte logo acima do par',
      'Nascem dois ramos, em forquilha; tire um se quiser só um galho',
      'Folhas alternas: uma em cada nó, trocando de lado',
      'Corte logo acima da gema virada para fora',
      'O ramo novo segue a direção da gema',
    ],
  },
} satisfies DiagramTexts;
