import type { LocaleDefinition } from '../../types';

/** Nome e descrição de cada estilo (chaves de src/lib/styles.ts).
 * Grafia japonesa e referências ficam em src/data/styles.yaml. */
const styles: LocaleDefinition['styles'] = {
  chokkan: {
    name: 'Vertical formal',
    description:
      'El tronco es recto y vertical y se afina de forma regular de la base al ápice, con ramas alternas que se acortan y se acercan a medida que suben, y una rama hacia atrás que da profundidad. En la naturaleza es el árbol que creció en campo abierto, sin viento fuerte ni competencia por la luz, como muchos pinos y cipreses. Va bien con coníferas como pinos y enebros; los frutales y las especies de copa naturalmente irregular quedan forzados. Parece el estilo más fácil, pero exige una simetría y una conicidad casi perfectas, y el error más común es un tronco que no se afina y parece un poste.',
  },
  moyogi: {
    name: 'Vertical informal',
    description:
      'El tronco es erguido en conjunto, pero tiene curvas, y el ápice vuelve a quedar sobre la base, ligeramente inclinado hacia delante. Es la forma de la mayoría de los árboles de plazas, calles y campos, que se curvan por el viento, la sombra y la competencia por la luz. Sirve para casi todas las especies; Morales lo considera el más natural para las tropicales y Noronha lo recomienda para principiantes. Un error común es dejar ramas que salen del lado interior de las curvas o curvas que apuntan al observador; las ramas deben salir del lado exterior de cada curva, y las curvas deben ir hacia los lados.',
  },
  shakan: {
    name: 'Inclinado',
    description:
      'El tronco, recto o con curvas suaves, se inclina hasta unos 45° respecto a la vertical, saliendo de un lado de la maceta hacia el otro. Reproduce el árbol que creció empujado por el viento o buscando luz fuera de la sombra, pero que sigue firmemente anclado al suelo. Casi todas las especies pueden formarse así. El error más común es que el árbol parezca a punto de caerse; raíces fuertes en el lado opuesto a la inclinación y una rama que contrarresta el peso dan la sensación de firmeza que pide el estilo.',
  },
  fukinagashi: {
    name: 'Barrido por el viento',
    description:
      'El tronco se inclina y todas las ramas apuntan hacia el mismo lado, como si un viento constante soplara sobre el árbol. Imita árboles de lo alto de acantilados, de campos abiertos y de costas rocosas, donde el viento sopla fuerte casi todo el año. Noronha lo ve como una variante del inclinado sin las ramas que crecen contra la inclinación, y las coníferas y las especies de ramas flexibles resultan convincentes. El error más común es hacer solo un árbol con ramas de un lado; el efecto del viento tiene que verse en todo, empezando por la base del tronco.',
  },
  bunjin: {
    name: 'Literato',
    description:
      'El tronco es fino, largo y lleno de movimiento, con poco follaje concentrado arriba y casi ninguna rama abajo. Se inspira en los pinos viejos que perdieron las ramas bajas y en los árboles esbeltos de las pinturas de los letrados chinos, de donde viene el nombre; Noronha lo llama estilo minimalista. Va bien con coníferas y con caducifolios de aspecto rústico, y las macetas pequeñas y redondas equilibran la copa rala. El error más común es dejar que la copa se espese, porque las masas de follaje densas acaban con la ligereza que define el estilo.',
  },
  hokidachi: {
    name: 'Escoba',
    description:
      'Tronco recto y sin curvas, del que las ramas salen casi a la misma altura y se dividen en ramitas cada vez más finas hasta formar una copa en cúpula, como una escoba invertida. Viene del hábito natural de la zelkova y de otros caducifolios de ramaje fino, como olmos y arces, y Chaddad sugiere opciones brasileñas como el jequitibá rosa (Cariniana legalis), los lapachos, la jaboticaba y la uvaia. La copa sencilla y perfecta tiene una belleza discreta que al profano a veces le parece sosa. El error más común es tener prisa, porque el paso del tronco a las ramitas finas debe ser gradual, y se suele evitar el alambre para no marcar el tronco.',
  },
  'han-kengai': {
    name: 'Semicascada',
    description:
      'El tronco crece hacia un lado, casi en horizontal, y baja por debajo del borde de la maceta sin pasar de su fondo. Representa árboles de taludes, paredes rocosas y orillas de ríos, doblados por su propio peso y por la búsqueda de luz. Sirve la mayoría de las especies, salvo las de crecimiento muy erguido, como el ginkgo y la criptomeria. El error más común es confundirlo con la cascada, porque si la punta pasa del fondo de la maceta el estilo ya es kengai.',
  },
  kengai: {
    name: 'Cascada',
    description:
      'La mayor parte del árbol cuelga hacia abajo, con la punta por debajo del fondo de la maceta, que es alta y de lados iguales. Recuerda a árboles aferrados a acantilados, doblados por la nieve, el viento y los desprendimientos de rocas. Los enebros, sobre todo los rastreros, y otras especies de hoja menuda y ramas flexibles son las más indicadas. Es uno de los estilos más difíciles, porque la planta tiende a crecer hacia arriba y a debilitar la parte colgante; hay que contener el ápice y las ramas altas para que el vigor llegue a la punta.',
  },
  sokan: {
    name: 'Tronco doble',
    description:
      'Dos troncos que nacen de la misma base, uno claramente más alto y grueso que el otro, en una forma también llamada padre e hijo. Es común en la naturaleza cuando un brote o una rama baja se desarrolla como segundo tronco. Sirve para casi todas las especies. Los errores más comunes son troncos del mismo tamaño, que forman un tirachinas, y una división demasiado alta; el menor debe quedar un poco detrás o delante del mayor, y la horquilla, a ras del suelo.',
  },
  kabudachi: {
    name: 'Multitronco',
    description:
      'Varios troncos, en general en número impar, que salen de la misma raíz o de un tocón corto. En la naturaleza aparece cuando un árbol cortado o roto rebrota desde la base, y Noronha lo recomienda para plantas de tronco grueso, porque da buen resultado en poco tiempo. Como todos los troncos comparten las mismas raíces, no compiten por el agua y el abono como en un bosque de árboles separados. El error más común es hacer troncos del mismo grosor y altura o que se cruzan; deben variar de tamaño, tener un movimiento parecido y no taparse unos a otros.',
  },
  'yose-ue': {
    name: 'Bosque',
    description:
      'Varios árboles separados, de preferencia de la misma especie y en número impar, plantados juntos en una bandeja baja para representar un bosque; Noronha llama árboles en grupo a los conjuntos de hasta nueve y bosque a los mayores. El árbol más alto y grueso va cerca del centro, los menores hacia atrás y hacia los bordes, y los espacios entre ellos son siempre distintos. Las especies de hoja pequeña resultan más convincentes, y árboles flojos por sí solos pueden funcionar bien en grupo. El error más común es plantar en fila o a distancias iguales; vistos de frente, tres troncos no deben quedar alineados ni uno tapar a otro.',
  },
  ikadabuki: {
    name: 'Balsa',
    description:
      'Un árbol tumbado de lado cuyas ramas se convierten en los troncos de un pequeño bosque, unidos por el antiguo tronco, enterrado o en parte a la vista; cuando ese tronco tumbado es sinuoso, el estilo se llama netsuranari. Imita al árbol que cayó y siguió vivo, echando raíces donde tocó el suelo. Es una buena salida para un material con ramas de un solo lado, y las especies que enraízan y rebrotan con facilidad son las más sencillas. El error más común es dejar los troncos en fila como una cerca; llevar algunas ramas hacia delante o hacia atrás antes de subirlas rompe esa línea.',
  },
  ishitsuki: {
    name: 'Plantado en roca',
    description:
      'El árbol crece aferrado a una piedra que hace de maceta, con las raíces en grietas y huecos y sin llegar a otro sustrato; la piedra suele colocarse en una bandeja baja con arena o agua. Representa árboles de laderas y montañas rocosas, y las especies de raíces fuertes, que combinen con la piedra, son las más indicadas. Cuando las raíces abrazan la piedra y bajan hasta el sustrato de la maceta, el estilo se llama sekijoju (raíz sobre roca) y es más fácil de mantener. Con tan poco sustrato, la planta se seca muy rápido en climas cálidos, y Noronha lo considera impropio para principiantes.',
  },
  neagari: {
    name: 'Raíces expuestas',
    description:
      'Las raíces gruesas quedan expuestas sobre el suelo y levantan el tronco como si fueran piernas. Imita árboles de taludes y orillas erosionadas, o de manglar, donde la tierra fue arrastrada y las raíces siguieron sosteniendo el árbol. Ficus, jequitibá (Cariniana), palo borracho (Ceiba) y schefflera están entre las especies que forman raíces expuestas con más facilidad. La exposición debe ser gradual, quitando un poco de tierra cada año; descubrirlo todo de una vez o dejar una copa demasiado pesada para las raíces son los errores más comunes.',
  },
};

export default styles;
