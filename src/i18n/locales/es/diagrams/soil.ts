import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'La franja encharcada en el fondo de la maceta',
    desc: 'Dos pares de macetas después del riego. A la izquierda, el mismo grano fino en una maceta honda y en una baja: la franja encharcada del fondo tiene la misma altura en las dos; en la honda queda bastante sustrato con aire, en la baja casi nada. A la derecha, dos macetas bajas iguales, una con grano fino y otra con grano grueso: con el grano grueso la franja queda mucho más baja y sobra espacio con aire para las raíces.',
    labels: {
      sameGrain: 'Mismo grano fino',
      samePot: 'Misma maceta baja',
      deep: 'maceta honda',
      shallow: 'maceta baja',
      fine: 'grano fino',
      coarse: 'grano grueso',
      wet: 'encharcado',
      air: 'con aire',
    },
  },
  'gravel-layer': {
    title: 'Capa de grava en el fondo de la maceta baja',
    desc: 'Dos macetas bajas iguales con el mismo sustrato. En la primera, sin capa, la franja encharcada queda en el fondo y sobra sustrato con aire encima. En la segunda, con una capa de grava en el fondo, la franja tiene la misma altura, pero queda encima de la grava y el espacio con aire se reduce.',
    labels: {
      without: 'sin capa',
      with: 'con grava en el fondo',
      gravel: 'grava',
      wet: 'encharcado',
      air: 'con aire',
    },
  },
  'grain-sizes': {
    title: 'Tamaño de grano del sustrato',
    desc: 'Regla de 0 a 8 milímetros con granos de ejemplo: polvo por debajo de 1 mm, granos finos de 1 a 2 mm, la franja recomendada de 2 a 5 mm destacada y granos gruesos por encima de 5 mm.',
    labels: { mm1: '1 mm', mm2: '2 mm', mm5: '5 mm' },
    legend: [
      'Polvo (menos de 1 mm): tamízalo y deséchalo',
      'Fino (1 a 2 mm): como mucho una pequeña parte, en macetas pequeñas',
      'Cuerpo de la mezcla (2 a 5 mm): al menos el 80 % del sustrato',
      'Grueso (más de 5 mm): maceta de cultivo y árbol en formación',
    ],
  },
} satisfies DiagramTexts;
