import type { DiagramTexts } from '../../../types';

export default {
  proportions: {
    title: 'Proporção entre árvore e vaso',
    desc: 'Árvore num vaso raso com quatro medidas: a altura da árvore, o comprimento do vaso perto de dois terços dela, o diâmetro do tronco logo acima das raízes e a profundidade do vaso perto desse diâmetro.',
    legend: [
      'Altura da árvore, da superfície do substrato ao ápice',
      'Comprimento do vaso: cerca de 2/3 da altura (ou da largura da copa, se ela for maior)',
      'Diâmetro do tronco logo acima das raízes',
      'Profundidade do vaso: perto desse diâmetro',
    ],
  },
  'shape-by-style': {
    title: 'Forma do vaso por estilo',
    desc: 'Cinco árvores esquemáticas, cada uma no seu vaso visto de lado: ereto formal em retangular raso, ereto informal em oval, cascata em vaso fundo, bunjin em vaso redondo pequeno e floresta em bandeja longa e rasa.',
    legend: [
      'Ereto formal: retangular raso, de cantos retos',
      'Ereto informal e inclinado: oval ou retangular de cantos arredondados',
      'Cascata: vaso fundo, quadrado, redondo ou sextavado',
      'Bunjin: vaso pequeno e simples, redondo e raso',
      'Floresta: bandeja longa e bem rasa',
    ],
  },
} satisfies DiagramTexts;
