import type { DiagramTexts } from '../../../types';

export default {
  'unwanted-branches': {
    title: 'Las seis ramas que casi siempre se quitan',
    desc: 'Árbol en maceta visto de frente, con las ramas que se quedan en trazo continuo y seis tipos de rama para quitar en trazo discontinuo, cada una con un número.',
    legend: [
      'Rama que cruza por delante del tronco',
      'Brote que sube o baja recto desde una rama horizontal',
      'Rama paralela a otra, justo encima o debajo (queda una)',
      'Varias ramas que salen del mismo punto (quedan una o dos)',
      'Rama en el lado de dentro de una curva del tronco',
      'Chupón en la base o en el tronco',
    ],
  },
  'bud-cut-right': {
    title: 'Corte correcto sobre la yema',
    desc: 'Rama cortada en diagonal poco por encima de una yema que mira hacia fuera; la parte quitada aparece atenuada y una flecha muestra el brote nuevo creciendo hacia fuera.',
    legend: [
      'Corte en diagonal, unos 3 mm por encima de la yema',
      'Yema que mira hacia fuera: el brote nuevo crece hacia allí',
    ],
  },
  'bud-cut-wrong': {
    title: 'Cortes incorrectos sobre la yema',
    desc: 'Dos ramas marcadas con una X: en la primera el corte pasa por la yema; en la segunda queda un tocón largo por encima.',
    legend: [
      'Demasiado a ras: el corte daña la yema',
      'Demasiado lejos: queda un tocón que se seca',
    ],
  },
} satisfies DiagramTexts;
