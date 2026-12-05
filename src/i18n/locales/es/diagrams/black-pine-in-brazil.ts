import type { DiagramTexts } from '../../../types';

export default {
  'shoot-by-season': {
    title: 'La punta de rama del pino negro a lo largo del año',
    desc: 'Cuatro dibujos de la misma punta de rama: las velas de primavera, con la central quitada y la fuerte acortada; el brote de verano con la línea de corte al ras de las acículas viejas; los brotes nuevos un mes después, de los que quedan dos laterales; y el brote en otoño, con las acículas viejas marcadas para salir.',
    legend: [
      'Noviembre (metsumi): quita la vela central y acorta la más fuerte; las débiles se quedan',
      'Diciembre a febrero (mekiri): corta el brote del año al ras de las acículas viejas, dejando 1 a 2 mm',
      'Cerca de un mes después (mekaki): de los brotes que salen en el corte, quédate con dos laterales',
      'Otoño e invierno: quita las acículas viejas y deja en el brote nuevo solo los pares que la zona necesita',
    ],
  },
  'vigor-zones': {
    title: 'Zonas de fuerza del pino negro',
    desc: 'Pino negro dividido en tres franjas de altura por líneas discontinuas: copa y puntas, medio y base con interior.',
    legend: [
      'Copa y puntas, la zona fuerte: mekiri al final, unos 10 días después; en el aclareo quedan 2 pares',
      'Medio: en el aclareo quedan 4 pares',
      'Base e interior, la zona débil: mekiri primero; en el aclareo quedan 6 pares',
    ],
  },
  calendar: {
    title: 'Calendario del pino negro formado',
    desc: 'Cuadrícula de septiembre a agosto, dividida en las cuatro estaciones del hemisferio sur, con una barra por tarea que marca los meses en que se hace.',
    labels: {
      spring: 'Primavera',
      summer: 'Verano',
      autumn: 'Otoño',
      winter: 'Invierno',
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
      'Metsumi: acortar las velas fuertes (noviembre)',
      'Mekiri: cortar el brote del año (árbol grande en diciembre, pequeño en febrero)',
      'Mekaki y aclareo por zona: elegir los brotes nuevos y dejar 6, 4 o 2 pares de acículas (marzo)',
      'Quitar las acículas viejas, de abajo arriba (abril y mayo)',
      'Alambrar y podar ramas gruesas (invierno)',
      'Trasplante (agosto, final del invierno)',
      'Abonado fuerte en el árbol formado, después de que se abren las acículas nuevas (enero a mayo)',
    ],
  },
} satisfies DiagramTexts;
