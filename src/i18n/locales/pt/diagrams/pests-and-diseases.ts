import type { DiagramTexts } from '../../../types';

export default {
  'inspection-points': {
    title: 'Onde olhar na inspeção semanal',
    desc: 'Bonsai com seis pontos numerados, de cima para baixo: pontas dos brotos, face de baixo das folhas, axilas dos galhos, casca do tronco, galho denso sobre uma folha de papel e substrato com os furos do vaso.',
    legend: [
      'Pontas dos brotos novos: pulgões',
      'Face de baixo das folhas: ácaros, cochonilhas, ferrugem',
      'Axilas dos galhos: cochonilhas e melada',
      'Casca do tronco: carapaças, tufos brancos, trilha de formigas',
      'Galho denso sobre papel branco: teste dos ácaros',
      'Substrato e furos do vaso: formigas, encharcamento, raízes',
    ],
  },
} satisfies DiagramTexts;
