import type { DiagramTexts } from '../../../types';

export default {
  pinch: {
    title: 'Pinzar con los dedos',
    desc: 'Ramita de enebro de escama con el contorno de la almohadilla en línea discontinua. Solo el brote nuevo que pasó del contorno se arranca entre las yemas de los dedos; las demás puntas quedan enteras.',
  },
  shear: {
    title: 'Cortar el contorno con tijera',
    desc: 'La misma ramita cortada en línea recta con tijera: la hoja atraviesa todas las puntas y cada extremo cortado se pone marrón.',
  },
  cleaning: {
    title: 'Limpieza de una rama de enebro',
    desc: 'Rama de enebro vista de lado. Están marcados para salir un brote que baja, un brote que sube recto y un mechón de follaje pegado a la madera gruesa junto al tronco; la punta termina en dos brotes laterales.',
    legend: [
      'Brote que nace hacia abajo: quítalo',
      'Brote que sube recto: quítalo, o alámbralo hacia el lado si lo necesitas',
      'Follaje pegado a la madera gruesa, junto al tronco: quítalo',
      'Punta en V: dos brotes laterales que abren la almohadilla',
    ],
  },
} satisfies DiagramTexts;
