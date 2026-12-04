import type { DiagramTexts } from '../../../types';

export default {
  'forest-plan': {
    title: 'Floresta vista de cima',
    desc: 'Vaso oval visto de cima com sete troncos de grossuras diferentes. O mais grosso fica a um terço da largura e mais para a frente; os outros formam triângulos desiguais, com mais espaço livre na frente.',
    legend: [
      'Árvore principal: a mais grossa, a um terço da largura e mais à frente',
      'Segunda árvore, perto da principal',
      'Árvores finas no fundo e nos lados',
      'Grupos de três formando triângulos de lados diferentes',
      'Mais espaço vazio na frente e do lado das árvores menores',
      'Linha de um terço da largura do vaso',
      'Lado de onde se olha (frente)',
    ],
  },
  'forest-front': {
    title: 'Floresta vista de frente',
    desc: 'A mesma floresta vista de frente: a árvore mais alta e grossa a um terço, as outras mais baixas e finas para o fundo e para os lados, dentro de um triângulo desigual, sem tronco escondido.',
    legend: [
      'Árvore principal, a mais alta e grossa',
      'Segunda árvore, um pouco inclinada para fora',
      'Árvores menores para o fundo e para as pontas',
      'Silhueta do conjunto: triângulo de lados diferentes',
      'Todo tronco aparece; nenhum fica atrás de outro',
    ],
  },
  'rock-anchors': {
    title: 'Plantio na rocha em corte',
    desc: 'Lasca de pedra cortada ao meio, com uma concavidade em cima. Âncoras de arame coladas na pedra, mureta de argila na borda, substrato dentro, raízes presas por fios cruzados e musgo cobrindo tudo.',
    legend: [
      'Pedra dura e escura, com concavidade em cima',
      'Âncora de arame colada na pedra',
      'Mureta de argila em rolinhos, que segura o substrato',
      'Substrato sobre a pedra',
      'Fios de âncoras diferentes cruzados por cima das raízes',
      'Musgo cobrindo o substrato',
    ],
  },
  'root-over-rock': {
    title: 'Raiz sobre rocha em três estágios',
    desc: 'Três quadros lado a lado: muda com as raízes sobre a pedra, enfaixadas e enterradas em areia num vaso fundo; as mesmas raízes engrossadas um ano ou mais depois; a árvore no vaso de bonsai com as raízes à vista abraçando a pedra.',
    legend: [
      'Raízes abertas sobre a pedra, enfaixadas com fita e enterradas em areia grossa até a base do tronco',
      'Um ano ou mais depois: areia lavada, fita cortada, raízes engrossadas e presas à pedra',
      'No vaso de bonsai: raízes à vista sobre a pedra, entrando no substrato',
    ],
  },
  'spacing-good': {
    title: 'Floresta bem distribuída',
    desc: 'Troncos de alturas e grossuras diferentes, com espaços desiguais entre eles.',
  },
  'spacing-bad': {
    title: 'Floresta em fila',
    desc: 'Troncos iguais, da mesma altura, em fila e com espaços iguais, e um tronco escondido atrás de outro.',
  },
} satisfies DiagramTexts;
