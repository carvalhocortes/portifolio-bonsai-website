import type { DiagramTexts } from '../../../types';

export default {
  proportion: {
    title: 'Proporção entre a grossura e a altura do tronco',
    desc: 'Três árvores lado a lado. A primeira, maciça, tem altura de cerca de seis vezes a grossura do tronco medida logo acima do alargamento da base. A segunda, mais alta e esguia, tem cerca de dez a doze vezes. A terceira é um bunjin de tronco longo e fino, muito além dessa relação.',
    legend: [
      'Grossura do tronco, medida logo acima do alargamento da base',
      'Cerca de 1:6: árvore maciça, velha e forte',
      'Cerca de 1:10 a 1:12: árvore elegante, mais perto das árvores reais',
      'Bunjin: além de 1:18, só neste estilo',
    ],
  },
  'mass-void': {
    title: 'Massas e vazios',
    desc: 'Árvore de tronco sinuoso vista de frente, com massas de folhagem maiores embaixo e menores em cima. Um vazio grande fica do lado para onde a árvore se abre e um vazio menor fica do outro lado. Uma linha tracejada apagada contorna a silhueta.',
    legend: [
      'Vazio principal, do lado para onde a árvore se abre',
      'Vazio secundário, menor, que equilibra sem repetir',
      'Silhueta: o contorno da copa, sem simetria',
      'Ápice arredondado, feito de massas pequenas e juntas',
    ],
  },
  'trunk-line-good': {
    title: 'Linha de tronco com ritmo',
    desc: 'Tronco com base larga, uma curva marcada embaixo, um trecho quase reto no meio e curvas cada vez menores até o ápice, afinando da base para cima.',
    legend: [
      'Base firme e larga',
      'Curva mais forte embaixo, seguida de um trecho reto',
      'Curvas menores e mais curtas perto do ápice',
    ],
  },
  'trunk-line-bad': {
    title: 'Linha de tronco sem ritmo',
    desc: 'Tronco em S regular, com curvas do mesmo tamanho de baixo a cima e a mesma grossura em toda a altura.',
    legend: ['Curvas iguais, como uma mola ou um S repetido', 'Mesma grossura da base ao ápice'],
  },
} satisfies DiagramTexts;
