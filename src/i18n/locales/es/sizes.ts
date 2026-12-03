import type { LocaleDefinition } from '../../types';

/** Textos de cada classe de tamanho (chaves de src/lib/sizes.ts).
 * Grafia japonesa, imagem e referências ficam em src/data/sizes.yaml. */
const sizes: LocaleDefinition['sizes'] = {
  keshitsubu: {
    name: 'Semilla de amapola',
    height: 'hasta unos 5 cm',
    handling: 'en la punta del dedo',
    alt: 'La punta de un dedo índice sosteniendo una maceta del tamaño de un dedal con un arbolito de pocos centímetros.',
    description:
      'El nombre significa semilla de amapola. DeGroot pone el límite en unos 5 cm, en una maceta del tamaño de un dedal; Coussins, en 2,5 cm. Naka recomienda sembrar directamente en la macetita. Es más una curiosidad de colección que un bonsái de exposición, porque con tan poca tierra el árbol se seca en pocas horas.',
  },
  mame: {
    name: 'Frijol',
    height: 'hasta unos 10 cm',
    handling: 'tres o cuatro en una mano',
    alt: 'Una mano abierta sosteniendo tres bonsáis diminutos en macetitas esmaltadas, un enebro, una serissa en flor y un olmo.',
    description:
      'Mame significa frijol. Naka dice que deben caber tres o cuatro en una mano; DeGroot habla de dos o tres. Albek sitúa el mame entre 7 y 10 cm y llama mini a lo que queda por debajo. Es el tamaño más difícil de mantener vivo en un verano caluroso y de detallar, porque en un tronco del grosor de un dedo caben pocas ramas.',
  },
  shohin: {
    name: 'Pequeño',
    height: 'de 10 a 20 cm (algunos aceptan hasta 25)',
    handling: 'cabe en la palma de la mano',
    alt: 'Una mano sosteniendo en la palma un granado enano en maceta oval crema, con flores naranjas y un fruto pequeño.',
    description:
      'Shohin significa cosa pequeña. Para DeGroot llega hasta unos 20 cm, con maceta del tamaño de la palma; Albek acepta de 10 a 25 cm, y Callaham registra azaleas satsuki de hasta 30 cm. Naka llama komono a esta franja, de 12 a 18 cm, y considera difícil reproducir en ella todos los detalles de un árbol; el olmo y el cotoneaster, de ramificación fina, quedan bien. Es el tamaño de los estantes de shohin.',
  },
  'katade-mochi': {
    name: 'De una mano',
    height: 'de 20 a 40 cm',
    handling: 'se levanta con una mano',
    alt: 'Una persona con delantal levantando con una mano, por el borde de la maceta, un olmo chino en maceta rectangular de barro.',
    description:
      'Katade-mochi es el bonsái que se levanta con una mano. Naka da de 20 a 40 cm, según el estilo, y dice que es el tamaño preferido de los aficionados; DeGroot pone el límite en 30 cm. El kifu, nombre usado en exposiciones, entra en esta franja, de 25 a 35 cm para Albek. Es un buen tamaño para empezar, porque la maceta ya guarda más agua que la de un shohin y el árbol todavía cabe en un balcón.',
  },
  chumono: {
    name: 'Mediano',
    height: 'de 40 a 90 cm',
    handling: 'una persona lo lleva con las dos manos',
    alt: 'Una persona con delantal llevando delante del cuerpo, con las dos manos bajo la maceta, un ficus en maceta oval crema.',
    description:
      'Chumono, o chuhin, es el tamaño mediano, que una persona lleva con las dos manos. Naka da de 45 a 90 cm y dice que es el más eficaz para exponer sin dejar de ser fácil de manejar. Albek llama chuhin al árbol de 30 a 60 cm, y DeGroot también se detiene en 60 cm. Es el tamaño de muchos árboles de recolección y de exposición.',
  },
  omono: {
    name: 'Grande',
    height: 'de 60 a 130 cm',
    handling: 'dos o más personas',
    alt: 'Dos personas con delantal levantando juntas, por la maceta, un pino negro grande en maceta rectangular marrón.',
    description:
      'Omono, o dai, es el bonsái grande. DeGroot lo sitúa entre 60 y 120 cm; Naka llega hasta unos 130 cm sin la maceta y cuenta que los japoneses miden estos árboles por el número de personas que hacen falta para levantarlos, de dos a cuatro. Pide un banco firme, espacio y ayuda en cada trasplante.',
  },
  'hachi-uye': {
    name: 'De patio',
    height: 'más de unos 130 cm',
    handling: 'se queda en su sitio, en el patio',
    alt: 'Una jaboticaba enorme en maceta oval baja sobre un patio de piedra, de la altura de la persona con delantal que está al lado.',
    description:
      'Por encima de unos 130 cm, Naka habla de hachi-uye, un árbol en maceta expuesto en un patio o en un salón grande. Callaham registra el término para árboles de más de 1,2 m, que él ya no cuenta como bonsái. Un árbol formado en el suelo del jardín ya no es bonsái, aunque sea pequeño; los japoneses lo llaman niwaki.',
  },
};

export default sizes;
