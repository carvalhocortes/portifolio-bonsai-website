import type { DiagramTexts } from '../../../types';

export default {
  'trunk-chop-series': {
    title: 'Conicidade por cortes sucessivos',
    desc: 'Três estágios do mesmo tronco. No ano 0, um tronco alto e fino com o corte marcado a cerca de um terço da altura, acima de um par de brotos. No ano 2, a base engrossou, o novo líder cresceu alto e solto e um novo corte, mais curto, está marcado nele. No ano 4, o tronco tem trechos cada vez mais curtos e finos e galhos saindo dos brotos guardados.',
    legend: [
      'Ano 0: corte inclinado a cerca de um terço da altura, logo acima de um par de brotos',
      'O broto de baixo vira o primeiro galho',
      'Ano 2: o novo líder cresceu solto e engrossou; corte de novo, deixando um trecho mais curto',
      'Ano 4: cada trecho é mais curto e mais fino que o de baixo',
    ],
  },
  'sacrifice-branch': {
    title: 'Três usos do galho de sacrifício',
    desc: 'Três árvores lado a lado. Na primeira, um galho baixo cresce solto e longo para engrossar a base. Na segunda, uma árvore já desenhada deixa só um galho do ápice crescer livre. Na terceira, um galho logo acima de uma cicatriz cresce solto para ajudá-la a fechar.',
    legend: [
      'Galho baixo solto: engrossa a base e o trecho de baixo do tronco',
      'Árvore já desenhada: só um galho do ápice cresce livre e é cortado a cada inverno',
      'Galho logo acima de uma cicatriz: mais seiva ali ajuda a fechá-la',
    ],
  },
  'nebari-top-good': {
    title: 'Nebari visto de cima: raízes em leque',
    desc: 'Tronco visto de cima, com raízes grossas saindo em todas as direções, retas e sem cruzar, como os raios de uma roda irregular.',
    legend: ['Tronco', 'Raízes grossas para todos os lados, afinando a partir do tronco'],
  },
  'nebari-top-bad': {
    title: 'Nebari visto de cima: raízes de um lado só',
    desc: 'Tronco visto de cima, com as raízes grossas todas de um lado, uma raiz que dá volta no tronco e outra que cruza por cima das demais.',
    legend: ['Raízes grossas só de um lado', 'Raiz que dá volta no tronco ou cruza as outras'],
  },
} satisfies DiagramTexts;
