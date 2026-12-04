import type { DiagramTexts } from '../../../types';

export default {
  'annual-cycle': {
    title: 'O ano da satsuki no Brasil',
    desc: 'Faixa de doze meses, de setembro a agosto, com seis períodos marcados: brotação e adubo, floração, cuidados depois da flor, pausa de adubo, adubo de outono e desbaste de botões no inverno.',
    labels: {
      m1: 'set',
      m2: 'out',
      m3: 'nov',
      m4: 'dez',
      m5: 'jan',
      m6: 'fev',
      m7: 'mar',
      m8: 'abr',
      m9: 'mai',
      m10: 'jun',
      m11: 'jul',
      m12: 'ago',
    },
    legend: [
      'Brotação: adubo até um mês antes da flor',
      'Floração: sem adubo, sem molhar as flores',
      'Depois da flor: tirar flores, podar, aramar, transplantar',
      'Pausa no adubo: os botões do ano seguinte se formam',
      'Adubo de outono, até o fim de abril',
      'Desbaste de botões; sem aramar o tronco no frio',
    ],
  },
  'basal-vigor': {
    title: 'Vigor no alto e vigor na base',
    desc: 'À esquerda, uma árvore comum com a seta mais grossa no topo. À direita, a satsuki com setas grossas na base e brotos saindo do pé do tronco.',
    legend: [
      'Na maioria das árvores, o vigor vai para o topo',
      'Na satsuki, o topo é a parte fraca',
      'Brotos de base e do tronco baixo: tire-os cedo',
      'Pode mais forte embaixo e mais leve em cima',
    ],
  },
  'two-shoots': {
    title: 'Dois brotos, duas folhas',
    desc: 'À esquerda, a ponta de um galho com cinco brotos novos. À direita, a mesma ponta com só dois brotos de força parecida, cada um cortado logo acima da segunda folha.',
    legend: [
      'Depois da flor, cada ponta solta vários brotos',
      'Deixe dois, de força parecida, abrindo em forquilha',
      'Corte cada um logo acima da segunda folha',
      'Os outros brotos saem rentes',
    ],
  },
  'bud-thinning': {
    title: 'Desbaste de botões',
    desc: 'Galho visto de frente com cinco pontas, cada uma com um botão para fora, alinhados numa linha horizontal. Botões para cima, para baixo e no interior aparecem tracejados, para tirar.',
    legend: [
      'Botão apontando para cima: tire',
      'Botão apontando para baixo: tire',
      'Botão no interior da copa: tire',
      'Fica um botão por ponta, para fora e um pouco para cima',
      'Botões alinhados numa camada horizontal',
    ],
  },
  'cut-flush': {
    title: 'Corte rente com alicate convexo',
    desc: 'Tronco em corte com a cicatriz de um galho cortado rente, acompanhando a curva do tronco e coberta por um calo fino.',
  },
  'cut-concave': {
    title: 'Cova de alicate côncavo',
    desc: 'Tronco em corte com uma cova no lenho, onde estava o galho; na azaleia ela não se fecha.',
  },
} satisfies DiagramTexts;
