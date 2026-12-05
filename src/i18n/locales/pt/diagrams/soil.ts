import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'A faixa encharcada no fundo do vaso',
    desc: 'Três vasos com o mesmo substrato depois da rega: um fundo, um raso e um raso com camada de pedrisco. A faixa encharcada tem a mesma altura nos três; no fundo ocupa pouco, no raso ocupa boa parte e, com a camada, sobe para cima dela.',
    legend: [
      'Faixa encharcada depois da rega: a altura depende do substrato, não do vaso',
      'Vaso fundo: a faixa ocupa pouco do volume',
      'Vaso raso: a mesma faixa toma boa parte do espaço das raízes',
      'Vaso raso com camada de pedrisco: a faixa sobe para cima da camada, como num vaso ainda mais raso',
    ],
  },
  'grain-sizes': {
    title: 'Tamanho dos grãos do substrato',
    desc: 'Régua de 0 a 8 milímetros com grãos de exemplo: pó abaixo de 1 mm, grãos finos de 1 a 2 mm, a faixa recomendada de 2 a 5 mm destacada e grãos grossos acima de 5 mm.',
    labels: { mm1: '1 mm', mm2: '2 mm', mm5: '5 mm' },
    legend: [
      'Pó (menos de 1 mm): peneire e jogue fora',
      'Fino (1 a 2 mm): no máximo uma pequena parte, em vasos pequenos',
      'Corpo da mistura (2 a 5 mm): pelo menos 80% do substrato',
      'Grosso (mais de 5 mm): vaso de cultivo e árvore em formação',
    ],
  },
} satisfies DiagramTexts;
