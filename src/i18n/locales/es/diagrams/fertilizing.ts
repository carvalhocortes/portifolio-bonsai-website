import type { DiagramTexts } from '../../../types';

export default {
  'solid-placement': {
    title: 'Dónde poner el abono sólido',
    desc: 'A la izquierda, maceta vista desde arriba con el tronco en el centro y cuatro porciones de abono junto a las esquinas, fuera de un círculo libre alrededor del tronco. A la derecha, la misma maceta en corte, con la porción apoyada sobre el sustrato y el agua de riego pasando a través de ella.',
    legend: [
      'Tronco',
      'Porción de abono sólido junto a la esquina de la maceta',
      'Zona libre alrededor del tronco',
      'En corte: el abono queda sobre el sustrato, no enterrado',
      'El agua de riego pasa por el abono y lleva los nutrientes poco a poco',
    ],
  },
  calendar: {
    title: 'Calendario de abonado en el hemisferio sur',
    desc: 'Línea de tiempo de septiembre a agosto dividida en primavera, verano, otoño e invierno, con una fila para la zona subtropical y otra para meseta, litoral y ecuatorial. En las dos, trazo continuo de septiembre a febrero y discontinuo de marzo a mayo; en invierno la subtropical queda sin trazo y las demás siguen discontinuas.',
    labels: {
      sep: 'S',
      oct: 'O',
      nov: 'N',
      dec: 'D',
      jan: 'E',
      feb: 'F',
      mar: 'M',
      apr: 'A',
      may: 'M',
      jun: 'J',
      jul: 'J',
      aug: 'A',
    },
    legend: [
      'Primavera (sep–nov): empieza cuando salgan las hojas nuevas',
      'Verano (dic–feb)',
      'Otoño (mar–may)',
      'Invierno (jun–ago)',
      'Zona subtropical, con heladas',
      'Meseta, litoral y ecuatorial',
      'Trazo continuo: NPK equilibrado, media dosis, cada 15 días',
      'Trazo discontinuo: dosis menor, poco nitrógeno, más fósforo y potasio',
      'Sin trazo: no abones',
    ],
  },
} satisfies DiagramTexts;
