import type { DiagramTexts } from '../../../types';

export default {
  'root-ball': {
    title: 'Tamanho do torrão e corte das raízes em duas visitas',
    desc: 'À esquerda, uma árvore em corte com o torrão sob o chão: a profundidade é pelo menos três vezes o diâmetro da base do tronco e a largura cerca de quatro vezes, mais larga do lado com mais raízes. À direita, vista de cima, o círculo de corte das raízes dividido em duas metades: uma cortada na primeira visita, a outra meses depois.',
    legend: [
      'Diâmetro da base do tronco (a medida de referência)',
      'Profundidade: pelo menos 3 vezes a base',
      'Largura: cerca de 4 vezes a base',
      'Lado com mais raízes: deixe o torrão mais largo',
      'Primeira visita: corte esta metade e deixe a árvore no lugar',
      'Segunda visita, meses depois: corte a outra metade e retire',
    ],
  },
} satisfies DiagramTexts;
