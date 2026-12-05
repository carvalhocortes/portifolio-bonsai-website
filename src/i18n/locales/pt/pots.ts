import type { LocaleDefinition } from '../../types';

/** Textos do guia de vasos (chaves de src/lib/pots.ts). Fatos e fontes ficam em src/data/pots.yaml. */
const pots: LocaleDefinition['pots'] = {
  shapes: {
    rectangular: {
      name: 'Retangular de cantos vivos',
      short: 'retangular',
      description:
        'Paredes retas, cantos em ângulo e pés firmes: é o vaso mais sério e pesado. Serve à árvore reta, forte e de aspecto velho, sobretudo ao pinheiro, e leva o olhar para o tronco e para a madeira morta.',
    },
    'soft-rectangular': {
      name: 'Retangular de cantos suaves',
      short: 'retangular de cantos suaves',
      description:
        'Retângulo com os cantos arredondados, recuados ou chanfrados, muitas vezes com pés em nuvem. Mantém a firmeza do retangular sem a rigidez: bom para o ereto informal de tronco grosso, para caducas e floríferas.',
    },
    oval: {
      name: 'Oval',
      short: 'oval',
      description:
        'O vaso mais versátil. A borda curva acompanha tronco com movimento e copa arredondada; raso, sugere campo aberto e combina com florestas e com o vassoura. Na dúvida, comece por ele.',
    },
    round: {
      name: 'Redondo',
      short: 'redondo',
      description:
        'Sem frente nem lado, o redondo ancora árvores muito ativas e é o vaso clássico do bunjin. Fundo, recebe a semicascata; raso e largo, árvores esguias e plantas de flor, apreciadas de todos os lados.',
    },
    drum: {
      name: 'Tambor',
      short: 'tambor',
      description:
        'Redondo de corpo bojudo, com uma fileira de cravos em cima e outra embaixo, como um tambor japonês. É rústico e masculino; vai bem com o bunjin e com troncos que lembram resistência ao tempo.',
    },
    square: {
      name: 'Quadrado',
      short: 'quadrado',
      description:
        'Simétrico e estável, de profundidade média a funda. Segura árvores que saem do vaso, como a semicascata, e sugere relevo de encosta. A frente pode ser uma face plana ou uma quina.',
    },
    hexagonal: {
      name: 'Sextavado ou oitavado',
      short: 'sextavado',
      description:
        'Faces planas que suavizam o quadrado. Raso, recebe árvores informais; fundo, é dos mais usados na cascata. No raso, a frente é um lado; no fundo, uma quina, com um pé voltado para quem olha.',
    },
    lotus: {
      name: 'Lótus ou flor',
      short: 'lótus',
      description:
        'Borda recortada em pétalas e paredes curvas. É um vaso delicado, para árvore de curvas suaves, flores e copa arredondada; numa conífera reta e austera, parece fora do lugar.',
    },
    cascade: {
      name: 'Alto de cascata',
      short: 'alto de cascata',
      description:
        'Mais alto que largo, quadrado, redondo ou sextavado, faz o papel do penhasco de onde a árvore pende. A profundidade fica perto de metade da queda, nunca igual à altura da árvore.',
    },
    crescent: {
      name: 'Meia-lua',
      short: 'meia-lua',
      description:
        'Vaso raso em forma de crescente, às vezes de superfície granulada. Sugere costão e beira de rio e acompanha árvores inclinadas e varridas pelo vento, que pedem espaço vazio de um lado.',
    },
    nanban: {
      name: 'Nanban (rústico)',
      short: 'rústico',
      description:
        'Vaso de forma irregular, áspero, marrom-escuro ou vermelho-enegrecido, inspirado em pratos populares do sul da Ásia. Combina com o bunjin e com árvores de aspecto selvagem. A parte mais baixa da borda vai para a frente.',
    },
    tray: {
      name: 'Bandeja ou laje',
      short: 'bandeja rasa',
      description:
        'Muito rasa e longa, de cerâmica ou de pedra. Dá chão às florestas e jangadas e sugere planície. O suiban, sem furo, é a bandeja das plantações em rocha e do suiseki.',
    },
  },
  finishes: {
    unglazed: 'sem esmalte',
    matte: 'esmalte fosco ou sem esmalte',
    glazed: 'esmaltado',
    either: 'com ou sem esmalte',
  },
  colors: {
    'dark-brown': 'marrom-escuro',
    brown: 'marrom',
    'red-brown': 'vermelho-tijolo',
    terracotta: 'terracota',
    gray: 'cinza',
    cream: 'creme',
    white: 'branco',
    yellow: 'amarelo-claro',
    green: 'verde',
    celadon: 'celadon (verde-acinzentado)',
    blue: 'azul',
    'dark-blue': 'azul-escuro',
    purple: 'roxo',
  },
  groups: {
    conifer: 'Coníferas',
    deciduous: 'Caducas de folhagem',
    flowering: 'Flor ou fruto',
    evergreen: 'Perenes de folha larga',
  },
  joinOr: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} ou ${items[items.length - 1]}`,
  joinAnd: (items) =>
    items.length < 2
      ? (items[0] ?? '')
      : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`,
};

export default pots;
