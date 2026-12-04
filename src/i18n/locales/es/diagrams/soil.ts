import type { DiagramTexts } from '../../../types';

export default {
  'perched-water': {
    title: 'La franja encharcada en el fondo de la maceta',
    desc: 'Tres macetas con el mismo sustrato después del riego: una honda, una baja y una baja con capa de grava. La franja encharcada tiene la misma altura en las tres; en la honda ocupa poco, en la baja buena parte y, con la capa, sube por encima de ella.',
    legend: [
      'Franja encharcada después del riego: su altura depende del sustrato, no de la maceta',
      'Maceta honda: la franja ocupa poco del volumen',
      'Maceta baja: la misma franja ocupa buena parte del espacio de las raíces',
      'Maceta baja con capa de grava: la franja sube por encima de la capa, como en una maceta aún más baja',
    ],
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
