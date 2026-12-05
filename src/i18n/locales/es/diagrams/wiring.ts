import type { DiagramTexts } from '../../../types';

export default {
  'wiring-order': {
    title: 'Orden del alambrado',
    desc: 'Árbol en maceta con cuatro números: el tronco, las ramas principales, las ramas secundarias y las puntas con el ápice, en el orden en que se alambran.',
    legend: [
      'Tronco, con el alambre más grueso',
      'Ramas principales, de abajo hacia arriba',
      'Ramas secundarias',
      'Puntas y ápice, con el alambre más fino',
    ],
  },
  'trunk-anchor': {
    title: 'Anclaje del alambre del tronco',
    desc: 'Tronco en maceta visto de frente. La punta del alambre entra en el sustrato por detrás del tronco, en diagonal, y el alambre sube en espiras regulares.',
    legend: [
      'Punta del alambre enterrada 4 a 5 cm en el sustrato, por detrás del tronco y en diagonal',
      'Primera espira a ras de la base del tronco',
      'Espiras que suben a unos 45° del eje del tronco',
    ],
  },
  'coil-angle': {
    title: 'Espiras a unos 45°',
    desc: 'Rama recta con alambre enrollado en espiras regulares a unos 45 grados del eje, con el mismo espacio entre ellas.',
    legend: ['Eje de la rama', 'Espira a unos 45° del eje', 'Espacio igual entre las espiras'],
  },
  'coils-bad': {
    title: 'Espiras incorrectas',
    desc: 'Tres ramas mal alambradas: en la primera, dos alambres se cruzan; en la segunda, las espiras están pegadas; en la tercera, están flojas y demasiado abiertas.',
    legend: [
      'Alambres cruzados: aprietan la corteza como un torniquete cuando la rama engorda',
      'Espiras pegadas: sostienen poco y marcan la corteza',
      'Espiras flojas y abiertas: la rama no se queda en su lugar',
    ],
  },
  'two-branches': {
    title: 'Dos ramas con un alambre',
    desc: 'Tronco con una rama baja a la izquierda y otra más alta a la derecha, sujetas por el mismo alambre, que da vuelta y media al tronco entre las dos.',
    legend: [
      'Rama más baja',
      'Vuelta y media del alambre alrededor del tronco',
      'Rama más alta, del otro lado',
    ],
  },
  'opposite-branches': {
    title: 'Ramas opuestas en el mismo alambre',
    desc: 'Tronco con dos ramas a la misma altura, una a cada lado, sujetas por el mismo alambre, que solo cruza el frente del tronco. Una flecha muestra una rama bajando y la otra, la rama opuesta subiendo.',
    legend: [
      'El alambre solo cruza el frente del tronco, sin vuelta completa',
      'Al bajar una rama, el alambre levanta la otra',
    ],
  },
  'first-coil-over': {
    title: 'La primera espira por encima para bajar la rama',
    desc: 'Dos cuadros. En el primero, el alambre sube por el tronco y pasa por encima de la rama antes de la primera espira; en el segundo, empieza por debajo de la rama y está marcado como incorrecto.',
    legend: [
      'Alambre que pasa por encima de la rama: aprieta cuando la rama baja',
      'Alambre que empieza por debajo: se afloja a la salida del tronco',
    ],
  },
  'outside-of-bend': {
    title: 'Espira por fuera de la curva',
    desc: 'Rama alambrada doblada hacia abajo junto al tronco. Una espira pasa por encima del lado exterior de la curva y una flecha indica el apoyo del pulgar en el lado interior.',
    legend: [
      'Lado exterior de la curva, donde la madera se estira y se raja',
      'Espira que pasa por encima de ese punto',
      'Apoyo de los pulgares en el lado interior de la curva',
    ],
  },
  'branch-shape': {
    title: 'Forma de una rama alambrada',
    desc: 'Rama vista de frente, con la primera curva junto al tronco, bajando suavemente y con la punta levantada. En un cuadro más pequeño, la misma rama vista desde arriba, con el follaje en triángulo.',
    legend: [
      'Primera curva junto al tronco',
      'Rama bajando suavemente',
      'Punta un poco levantada',
      'Vista desde arriba: almohadilla en triángulo, con un ancho de cerca de la mitad del largo',
    ],
  },
  'branch-rainbow': {
    title: 'Rama en arcoíris',
    desc: 'Rama que sale del tronco subiendo en una curva redonda y solo después baja, como un arco.',
    legend: [
      'Arco: la rama sube antes de caer',
      'Curva redonda a la salida del tronco, sin quiebre',
    ],
  },
} satisfies DiagramTexts;
