import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'A faixa encharcada no fundo do vaso',
    desc: 'Dois pares de vasos depois da rega. À esquerda, o mesmo grão fino num vaso fundo e num vaso raso: a faixa encharcada no fundo tem a mesma altura nos dois; no fundo sobra bastante substrato com ar, no raso quase nada. À direita, dois vasos rasos iguais, um com grão fino e outro com grão grosso: com o grão grosso a faixa fica bem mais baixa e sobra espaço com ar para as raízes.',
    labels: {
      sameGrain: 'Mesmo grão fino',
      samePot: 'Mesmo vaso raso',
      deep: 'vaso fundo',
      shallow: 'vaso raso',
      fine: 'grão fino',
      coarse: 'grão grosso',
      wet: 'encharcado',
      air: 'com ar',
    },
  },
  'gravel-layer': {
    title: 'Camada de pedrisco no fundo do vaso raso',
    desc: 'Dois vasos rasos iguais com o mesmo substrato. No primeiro, sem camada, a faixa encharcada fica no fundo e sobra substrato com ar em cima. No segundo, com uma camada de pedrisco no fundo, a faixa tem a mesma altura, mas fica por cima do pedrisco e o espaço com ar diminui.',
    labels: {
      without: 'sem camada',
      with: 'com pedrisco no fundo',
      gravel: 'pedrisco',
      wet: 'encharcado',
      air: 'com ar',
    },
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
