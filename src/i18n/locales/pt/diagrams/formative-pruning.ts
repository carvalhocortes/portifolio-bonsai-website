import type { DiagramTexts } from '../../../types';

export default {
  'concave-cut': {
    title: 'Corte côncavo e corte reto ao tirar um galho',
    desc: 'Tronco visto em corte, em quatro quadros: em cima, logo depois de tirar o galho, um corte afundado e um corte reto; embaixo, anos depois, o tronco liso no primeiro caso e um calombo, marcado com X, no segundo.',
    legend: [
      'Corte côncavo: afunda um pouco no tronco',
      'Anos depois: a casca fecha por cima e o tronco fica liso',
      'Corte reto: fica no nível da casca',
      'Anos depois: a cicatriz incha e forma um calombo',
    ],
  },
  'new-leader': {
    title: 'Trocar a ponta de um galho grosso',
    desc: 'Dois quadros: à esquerda, um galho grosso e comprido com um ramo lateral fino no meio e uma linha de corte logo depois dele; à direita, anos depois, o galho curto, com o ombro tirado em diagonal e o ramo lateral grosso como nova ponta.',
    legend: [
      'Galho grosso e comprido demais: a ponta sai',
      'Ramo lateral menor, que vai virar a nova ponta',
      'Primeiro corte: logo depois do ramo, deixando um ombro curto',
      'Quando o ramo novo firmar, tire o ombro em diagonal',
    ],
  },
} satisfies DiagramTexts;
