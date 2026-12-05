import type { DiagramTexts } from '../../../types';

export default {
  'four-types': {
    title: 'Os quatro tipos de madeira morta',
    desc: 'Quatro troncos lado a lado. Casca viva aparece preenchida; madeira morta, em contorno claro com veios: um ápice e um galho secos (jin), uma faixa sem casca no tronco que termina antes do solo (shari), um tronco rachado e escavado (sabamiki) e um oco arredondado (uro).',
    legend: [
      'Jin: galho ou ápice seco, sem casca',
      'Shari: faixa do tronco sem casca, que termina acima do substrato',
      'Sabamiki: tronco rachado e escavado por dentro',
      'Uro: oco arredondado onde um galho caiu e a madeira apodreceu',
    ],
  },
  'live-vein': {
    title: 'Veio vivo: cada galho ligado às raízes',
    desc: 'Tronco de junípero quase todo em madeira morta, com três faixas de casca viva. Cada uma sai da base de um galho ou do ápice e desce até as raízes; a do ápice gira em volta do tronco e passa por trás dele.',
    legend: [
      'Veio do galho baixo: desce até as raízes do mesmo lado',
      'Veio do ápice: gira em volta do tronco; o trecho tracejado passa por trás',
      'Veio do galho alto',
      'Largura do veio: pelo menos a da base do galho que ele alimenta',
      'Faixa de casca viva na base: o shari termina antes do substrato',
    ],
  },
  'shari-widening': {
    title: 'Alargar o shari ao longo dos anos',
    desc: 'O mesmo tronco em corte, três vezes: primeiro com uma faixa estreita de madeira exposta, depois com a faixa mais larga e por fim com o shari maduro, ainda com casca viva em mais da metade da volta e bordas engrossadas.',
    legend: [
      'Primeira abertura: faixa estreita',
      'Um ou dois anos depois, com a árvore forte: a faixa se alarga um pouco',
      'Shari maduro: a casca viva ainda cobre mais da metade da volta do tronco',
      'Borda do veio vivo (calo), que engrossa e avança sobre a madeira',
    ],
  },
  'jin-tip-first': {
    title: 'Jin afinado a partir da ponta',
    desc: 'Jin que sai do tronco grosso na base e afina aos poucos até uma ponta irregular, de fibras rasgadas.',
  },
  'jin-pencil': {
    title: 'Jin afinado pela base',
    desc: 'Jin com a base desbastada até ficar tão fina quanto a ponta, que termina lisa e cônica, como um lápis apontado.',
  },
} satisfies DiagramTexts;
