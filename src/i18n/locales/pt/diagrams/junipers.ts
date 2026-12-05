import type { DiagramTexts } from '../../../types';

export default {
  pinch: {
    title: 'Pinçar com os dedos',
    desc: 'Raminho de junípero de escama com o contorno da almofada tracejado. Só o broto novo que passou do contorno é puxado entre as pontas dos dedos; os outros gomos ficam inteiros.',
  },
  shear: {
    title: 'Cortar no contorno com tesoura',
    desc: 'O mesmo raminho cortado em linha reta por uma tesoura: a lâmina atravessa todos os gomos e cada ponta cortada fica marrom.',
  },
  cleaning: {
    title: 'Limpeza de um galho de junípero',
    desc: 'Galho de junípero visto de lado. Estão marcados para sair um broto que desce, um broto que sobe reto e um tufo de folhas grudado na madeira grossa junto ao tronco; a ponta termina em dois brotos de lado.',
    legend: [
      'Broto que nasce para baixo: tire',
      'Broto que sobe reto: tire, ou arame para o lado se precisar dele',
      'Folhas grudadas na madeira grossa, junto ao tronco: tire',
      'Ponta em V: dois brotos de lado, que abrem a almofada',
    ],
  },
} satisfies DiagramTexts;
