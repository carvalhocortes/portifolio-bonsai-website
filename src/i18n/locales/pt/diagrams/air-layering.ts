import type { DiagramTexts } from '../../../types';

export default {
  'ring-position': {
    title: 'Onde fica o anel e qual a largura',
    desc: 'Tronco com o anel do alporque: a borda de cima do anel coincide com a futura base do tronco, é irregular, e a faixa sem casca tem cerca de uma vez e meia o diâmetro do tronco.',
    legend: [
      'Futura base do tronco: o anel começa logo abaixo',
      'Borda de cima irregular: é dela que saem as raízes',
      'Largura da faixa: cerca de 1,5 vez o diâmetro',
      'Madeira nua, sem casca e sem câmbio',
      'Diâmetro do tronco no ponto do alporque',
    ],
  },
  'ring-vs-tourniquet': {
    title: 'Anel ou torniquete',
    desc: 'À esquerda, o anel: uma faixa de casca retirada, com as raízes saindo da borda de cima. À direita, o torniquete: um arame bem apertado, com um calo logo acima, de onde saem as raízes.',
    legend: [
      'Anel: casca e câmbio retirados até a madeira',
      'As raízes saem da borda de cima do anel',
      'Torniquete: arame grosso bem apertado, sem cortar a casca',
      'Calo logo acima do arame, de onde saem as raízes',
      'Corte para separar: logo abaixo das raízes no anel; na linha do arame no torniquete',
    ],
  },
  'split-pot': {
    title: 'Alporque com vaso cortado ao meio',
    desc: 'Corte de um alporque feito com um vaso plástico cortado ao meio e montado em volta do tronco, cheio de esfagno, com o anel na metade de baixo e o vaso preso ao tronco.',
    legend: [
      'Vaso plástico cortado ao meio, montado em volta do tronco',
      'Esfagno úmido enchendo o vaso',
      'Anel na metade de baixo: as raízes sobem pelo esfagno',
      'Furos no fundo para a água escorrer',
      'Cordão ou arame prendendo o vaso ao tronco',
    ],
  },
} satisfies DiagramTexts;
