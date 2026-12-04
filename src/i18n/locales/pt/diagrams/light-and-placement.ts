import type { DiagramTexts } from '../../../types';

export default {
  orientation: {
    title: 'Orientação da varanda no hemisfério sul',
    desc: 'Prédio visto de cima com uma varanda em cada face. O caminho do sol nasce a leste, passa pelo norte e se põe a oeste, deixando a face sul quase sem sol direto.',
    labels: { north: 'N', south: 'S', east: 'L', west: 'O' },
    legend: [
      'Norte: sol na maior parte do dia, o ano todo; serve a quase todas as espécies',
      'Leste: sol da manhã, mais suave; bom para as de meia-sombra',
      'Oeste: sol forte da tarde; proteja o vaso do calor',
      'Sul: pouco sol direto, quase nenhum no inverno; só espécies de sombra',
      'Caminho do sol no hemisfério sul, de leste para oeste pelo norte',
    ],
  },
  balcony: {
    title: 'Onde pôr o bonsai na varanda',
    desc: 'Varanda em corte, com a laje de cima fazendo sombra no fundo. Os raios de sol chegam inclinados e só alcançam a beirada, onde está o bonsai sobre uma bancada; outro bonsai, junto à parede do fundo, fica na sombra e recebe calor refletido.',
    legend: [
      'Na beirada, sobre a bancada: sol e chuva',
      'Junto à parede do fundo: sombra e calor refletido; evite',
      'Bancada de ripas, com o vaso fora do chão',
      'Sol entrando inclinado',
      'Limite da sombra da laje de cima',
    ],
  },
} satisfies DiagramTexts;
