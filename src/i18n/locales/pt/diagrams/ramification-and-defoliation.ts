import type { DiagramTexts } from '../../../types';

export default {
  'grow-cut-cycle': {
    title: 'Ciclo de crescer e cortar',
    desc: 'Quatro quadros lado a lado: um ramo com seis folhas; o mesmo ramo cortado acima da segunda folha; dois ramos novos saindo das gemas que ficaram; e cada um deles cortado, já com galhinhos novos.',
    legend: [
      'Deixe o ramo crescer até cinco ou seis folhas',
      'Corte de volta, deixando uma ou duas',
      'Das gemas que ficaram saem ramos novos',
      'Corte cada um do mesmo jeito: a cada volta, mais um nível de galhos',
    ],
  },
  defoliation: {
    title: 'Desfolha total e parcial',
    desc: 'Três quadros: um galho sem nenhuma folha, só com os pecíolos; o mesmo galho com as folhas pequenas no lugar e as grandes tiradas; e o detalhe de um pecíolo cortado no meio, com a gema da axila intacta.',
    legend: [
      'Total: todas as folhas saem, os pecíolos ficam',
      'Parcial: saem só as folhas grandes, ou só as do galho forte',
      'Corte no meio do pecíolo, longe da gema da axila',
    ],
  },
  'vigor-zones': {
    title: 'Zonas de vigor da árvore',
    desc: 'Árvore num vaso dividida em três faixas por linhas tracejadas, com a copa mais densa no alto e uma seta ao lado subindo da base ao ápice.',
    legend: [
      'Ápice e pontas de cima: brotam primeiro e mais forte; corte e desfolhe mais aqui',
      'Meio da copa: corte normal',
      'Galhos de baixo e de dentro: mais fracos; deixe crescer até se recuperarem',
      'A força da árvore sobe para o ápice',
    ],
  },
} satisfies DiagramTexts;
