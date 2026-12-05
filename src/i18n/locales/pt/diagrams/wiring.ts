import type { DiagramTexts } from '../../../types';

export default {
  'wiring-order': {
    title: 'Ordem da aramação',
    desc: 'Árvore em vaso com quatro números: o tronco, os galhos principais, os galhos secundários e as pontas com o ápice, na ordem em que se arama.',
    legend: [
      'Tronco, com o fio mais grosso',
      'Galhos principais, de baixo para cima',
      'Galhos secundários',
      'Pontas e ápice, com o fio mais fino',
    ],
  },
  'trunk-anchor': {
    title: 'Ancoragem do arame do tronco',
    desc: 'Tronco em vaso visto de frente. A ponta do arame entra no substrato por trás do tronco, na diagonal, e o fio sobe em espiras regulares.',
    legend: [
      'Ponta do arame enterrada 4 a 5 cm no substrato, por trás do tronco e na diagonal',
      'Primeira espira rente à base do tronco',
      'Espiras subindo a cerca de 45° do eixo do tronco',
    ],
  },
  'coil-angle': {
    title: 'Espiras a cerca de 45°',
    desc: 'Galho reto com arame enrolado em espiras regulares a cerca de 45 graus do eixo, com o mesmo espaço entre elas.',
    legend: ['Eixo do galho', 'Espira a cerca de 45° do eixo', 'Espaço igual entre as espiras'],
  },
  'coils-bad': {
    title: 'Espiras erradas',
    desc: 'Três galhos com arame errado: no primeiro, dois fios se cruzam; no segundo, as espiras estão coladas; no terceiro, estão frouxas e abertas demais.',
    legend: [
      'Fios cruzados: apertam a casca como um torniquete quando o galho engrossa',
      'Espiras coladas: seguram pouco e marcam a casca',
      'Espiras frouxas e abertas: o galho não fica no lugar',
    ],
  },
  'two-branches': {
    title: 'Dois galhos com um fio',
    desc: 'Tronco com um galho baixo à esquerda e outro mais alto à direita, presos pelo mesmo arame, que dá volta e meia no tronco entre os dois.',
    legend: [
      'Galho mais baixo',
      'Volta e meia do fio em torno do tronco',
      'Galho mais alto, do outro lado',
    ],
  },
  'opposite-branches': {
    title: 'Galhos opostos no mesmo fio',
    desc: 'Tronco com dois galhos na mesma altura, um de cada lado, presos pelo mesmo arame que só cruza a frente do tronco. Uma seta mostra um galho descendo e a outra, o galho oposto subindo.',
    legend: [
      'O fio só cruza a frente do tronco, sem volta completa',
      'Ao baixar um galho, o fio levanta o outro',
    ],
  },
  'first-coil-over': {
    title: 'A primeira espira por cima para baixar o galho',
    desc: 'Dois quadros. No primeiro, o arame sobe pelo tronco e passa por cima do galho antes da primeira espira; no segundo, começa por baixo do galho e fica marcado como errado.',
    legend: [
      'Fio passando por cima do galho: aperta quando o galho desce',
      'Fio começando por baixo: afrouxa na saída do tronco',
    ],
  },
  'outside-of-bend': {
    title: 'Espira por fora da curva',
    desc: 'Galho aramado dobrado para baixo junto ao tronco. Uma espira passa por cima do lado de fora da curva e uma seta indica o apoio do polegar no lado de dentro.',
    legend: [
      'Lado de fora da curva, onde a madeira estica e racha',
      'Espira passando por cima desse ponto',
      'Apoio dos polegares no lado de dentro da curva',
    ],
  },
  'branch-shape': {
    title: 'Forma de um galho aramado',
    desc: 'Galho visto de frente, com a primeira dobra junto ao tronco, descendo de leve e com a ponta erguida. Num quadro menor, o mesmo galho visto de cima, com a folhagem em triângulo.',
    legend: [
      'Primeira dobra junto ao tronco',
      'Galho descendo de leve',
      'Ponta um pouco erguida',
      'Vista de cima: almofada em triângulo, com largura de cerca de metade do comprimento',
    ],
  },
  'branch-rainbow': {
    title: 'Galho em arco-íris',
    desc: 'Galho que sai do tronco subindo numa curva redonda e só depois desce, como um arco.',
    legend: ['Arco: o galho sobe antes de cair', 'Curva redonda na saída do tronco, sem dobra'],
  },
} satisfies DiagramTexts;
