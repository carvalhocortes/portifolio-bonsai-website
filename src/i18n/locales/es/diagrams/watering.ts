import type { DiagramTexts } from '../../../types';

export default {
  'substrate-dry': {
    title: 'Sustrato casi seco: hora de regar',
    desc: 'Maceta en corte con sustrato claro y salpicado, un palillo de madera sacado del sustrato con la punta limpia y una flecha corta que indica maceta liviana.',
    legend: ['Superficie clara', 'El palillo sale seco y limpio', 'Maceta liviana en la mano'],
  },
  'substrate-wet': {
    title: 'Sustrato todavía húmedo: espera',
    desc: 'La misma maceta en corte con sustrato oscuro y rayado, gotas saliendo por el agujero, el palillo con la punta oscura de humedad y una flecha larga que indica maceta pesada.',
    legend: ['Superficie oscura', 'El palillo sale oscuro y húmedo', 'Maceta pesada en la mano'],
  },
} satisfies DiagramTexts;
