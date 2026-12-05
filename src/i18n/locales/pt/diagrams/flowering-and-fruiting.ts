import type { DiagramTexts } from '../../../types';

export default {
  'bud-position': {
    title: 'Onde nasce a flor',
    desc: 'Quatro quadros de galhos. No primeiro, flores na ponta de brotos novos. No segundo, flores ao longo de um ramo do ano anterior. No terceiro, flores na ponta de raminhos curtos sobre um galho velho. No quarto, flores coladas no tronco grosso.',
    legend: [
      'Na ponta do broto novo, no mesmo ano: primavera, caliandra, satsuki',
      'Nas axilas do ramo do ano anterior: azevinho, elaeagnus',
      'Em raminhos curtos (esporões) sobre madeira velha: macieira, marmeleiro, piracanta, romãzeira',
      'No tronco e nos galhos grossos: jabuticabeira',
    ],
  },
  'fruit-load-good': {
    title: 'Um fruto por galho',
    desc: 'Galho reto com folhas e um único fruto pendurado.',
  },
  'fruit-load-bad': {
    title: 'Galho sobrecarregado',
    desc: 'Galho vergado para baixo por um cacho de sete frutos; uma linha tracejada mostra a posição original do galho.',
  },
} satisfies DiagramTexts;
