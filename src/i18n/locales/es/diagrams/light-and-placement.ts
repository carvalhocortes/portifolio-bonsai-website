import type { DiagramTexts } from '../../../types';

export default {
  orientation: {
    title: 'Orientación del balcón en el hemisferio sur',
    desc: 'Edificio visto desde arriba con un balcón en cada cara. El sol sale por el este, pasa por el norte y se pone por el oeste, y deja la cara sur casi sin sol directo.',
    labels: { north: 'N', south: 'S', east: 'E', west: 'O' },
    legend: [
      'Norte: sol la mayor parte del día, todo el año; sirve para casi todas las especies',
      'Este: sol de la mañana, más suave; bueno para las de semisombra',
      'Oeste: sol fuerte de la tarde; protege la maceta del calor',
      'Sur: poco sol directo, casi ninguno en invierno; solo especies de sombra',
      'Recorrido del sol en el hemisferio sur, de este a oeste por el norte',
    ],
  },
  balcony: {
    title: 'Dónde poner el bonsái en el balcón',
    desc: 'Balcón en corte, con la losa de arriba haciendo sombra en el fondo. Los rayos de sol llegan inclinados y solo alcanzan el borde, donde está el bonsái sobre un banco; otro bonsái, junto a la pared del fondo, queda en la sombra y recibe calor reflejado.',
    legend: [
      'En el borde, sobre el banco: sol y lluvia',
      'Junto a la pared del fondo: sombra y calor reflejado; evítalo',
      'Banco de listones, con la maceta lejos del suelo',
      'Sol que entra inclinado',
      'Límite de la sombra de la losa de arriba',
    ],
  },
} satisfies DiagramTexts;
