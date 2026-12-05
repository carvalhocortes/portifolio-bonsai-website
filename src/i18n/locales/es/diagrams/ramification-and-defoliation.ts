import type { DiagramTexts } from '../../../types';

export default {
  'grow-cut-cycle': {
    title: 'Ciclo de crecer y cortar',
    desc: 'Cuatro cuadros uno al lado del otro: una rama con seis hojas; la misma rama cortada por encima de la segunda hoja; dos ramas nuevas que salen de las yemas que quedaron; y cada una de ellas cortada, ya con ramitas nuevas.',
    legend: [
      'Deja crecer la rama hasta cinco o seis hojas',
      'Córtala de vuelta, dejando una o dos',
      'De las yemas que quedaron salen ramas nuevas',
      'Corta cada una de la misma manera: cada vuelta añade un nivel de ramas',
    ],
  },
  defoliation: {
    title: 'Defoliación total y parcial',
    desc: 'Tres cuadros: una rama sin ninguna hoja, solo con los peciolos; la misma rama con las hojas pequeñas en su sitio y las grandes quitadas; y el detalle de un peciolo cortado por la mitad, con la yema de la axila intacta.',
    legend: [
      'Total: salen todas las hojas, quedan los peciolos',
      'Parcial: salen solo las hojas grandes, o solo las de la rama fuerte',
      'Corte en la mitad del peciolo, lejos de la yema de la axila',
    ],
  },
  'vigor-zones': {
    title: 'Zonas de vigor del árbol',
    desc: 'Árbol en maceta dividido en tres franjas por líneas discontinuas, con la copa más densa arriba y una flecha al lado que sube de la base al ápice.',
    legend: [
      'Ápice y puntas de arriba: brotan primero y con más fuerza; poda y defolia más aquí',
      'Centro de la copa: poda normal',
      'Ramas bajas e interiores: más débiles; déjalas crecer hasta que se recuperen',
      'La fuerza del árbol sube hacia el ápice',
    ],
  },
} satisfies DiagramTexts;
