import type { DiagramTexts } from '../../../types';

export default {
  'inspection-points': {
    title: 'Dónde mirar en la inspección semanal',
    desc: 'Bonsái con seis puntos numerados, de arriba abajo: puntas de los brotes, envés de las hojas, axilas de las ramas, corteza del tronco, rama densa sobre una hoja de papel y sustrato con los agujeros de la maceta.',
    legend: [
      'Puntas de los brotes nuevos: pulgones',
      'Envés de las hojas: ácaros, cochinillas, roya',
      'Axilas de las ramas: cochinillas y melaza',
      'Corteza del tronco: caparazones, mechones blancos, caminos de hormigas',
      'Rama densa sobre papel blanco: la prueba de los ácaros',
      'Sustrato y agujeros de la maceta: hormigas, encharcamiento, raíces',
    ],
  },
} satisfies DiagramTexts;
