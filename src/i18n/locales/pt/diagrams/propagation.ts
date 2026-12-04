import type { DiagramTexts } from '../../../types';

export default {
  'cutting-geometry': {
    title: 'Como a estaca entra no vaso',
    desc: 'Estaca em corte dentro do vaso: a base foi cortada logo abaixo de um nó, quase metade do comprimento está enterrada, ela fica inclinada e só a parte de fora tem folhas.',
    legend: [
      'Corte logo abaixo de um nó',
      'Parte enterrada: de um terço à metade do comprimento',
      'Estaca inclinada, não em pé',
      'Folhas só na parte de fora; as de baixo saem',
      'Substrato que drena bem, firme em volta da estaca',
    ],
  },
  taproot: {
    title: 'Primeira poda de raiz da muda de semente',
    desc: 'À esquerda, a muda com a raiz pivotante longa e a linha de corte logo abaixo das raízes laterais; à direita, a mesma muda num vaso raso, com as raízes espalhadas em raio.',
    legend: [
      'Raiz pivotante: desce reta e funda',
      'Corte logo abaixo das raízes laterais',
      'Raízes finas perto do colo: ficam',
      'Raízes espalhadas em raio, num vaso raso',
      'Pedrinha no lugar da pivotante (opcional)',
    ],
  },
} satisfies DiagramTexts;
