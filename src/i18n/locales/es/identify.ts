import type { LocaleDefinition } from '../../types';

/** Identificador de árboles: cómo reconocer cada especie y cómo distinguir los pares parecidos. */
const identify: LocaleDefinition['identify'] = {
  species: {
    maple:
      'Hojas opuestas, recortadas en lóbulos como una mano abierta, con tres puntas en el arce tridente y cinco a siete en el arce japonés.',
    acerola:
      'Hojas opuestas, lisas y brillantes, de borde entero, flores rosadas pequeñas y frutos rojos con tres gajos discretos.',
    rosemary:
      'Hojas estrechas como agujas, opuestas, verde oscuro arriba y blanquecinas abajo, con fuerte olor a romero al frotarlas.',
    'japanese-apricot':
      'Hojas alternas, aserradas, con la punta larga y fina, y flores perfumadas casi sin rabillo, en la rama todavía sin hojas, a fines del invierno.',
    mulberry:
      'Hojas alternas, aserradas, muchas veces recortadas en lóbulos en la misma rama, savia lechosa al cortar y las moras.',
    'brazilian-peppertree':
      'Hoja compuesta de folíolos en pares, que huele a pimienta al estrujarla, y racimos de bolitas rojas, la pimienta rosa.',
    azalea:
      'Hojas pequeñas, alternas, juntas en la punta de las ramas y ásperas por los pelillos, y flores grandes en forma de embudo.',
    holly:
      'Hojas alternas, pequeñas, de borde con dientecitos, y frutos negros (I. crenata) o rojos (I. serrata) en las plantas hembra.',
    birch:
      'Hojas alternas en forma de rombo, con doble aserrado, y corteza clara que se suelta en tiras finas como papel.',
    'black-olive':
      'Hojitas verde azuladas agrupadas en los nudos de ramas en zigzag, con espinas finas al lado.',
    boxwood:
      'Hojas opuestas, pequeñas, gruesas y lisas, muchas veces con una muesca en la punta, y flores casi invisibles.',
    calliandra:
      'Hoja dos veces compuesta, de folíolos finos que se cierran de noche, y flores en pompón de estambres largos.',
    camellia:
      'Hojas alternas, gruesas, verde oscuro y brillantes, de aserrado fino, y flores grandes en otoño e invierno.',
    carmona:
      'Hojitas alternas y ásperas, con puntitos blancos en el haz y algunos dientes cerca de la punta, flores blancas y frutitos rojos casi todo el año.',
    hornbeam:
      'Hojas alternas y ovaladas, con doble aserrado y nervios paralelos muy marcados, como una hoja plisada.',
    oak: 'Hojas alternas, lobuladas en el roble común o aserradas y coriáceas en el alcornoque y la encina, y bellotas.',
    cedar:
      'Agujas cortas y duras, en penachos en las ramas cortas y sueltas en los brotes largos, verdes todo el año.',
    hackberry:
      'Hojas alternas con tres nervios que salen de la base, que es asimétrica, y aserradas solo en la mitad superior.',
    'rio-grande-cherry':
      'Hojas opuestas, lisas y de borde entero, frutos ovalados rojos a morados con los sépalos en la punta, y caída de hojas en invierno.',
    'flowering-cherry':
      'Hojas alternas y aserradas, con glándulas en el rabillo, flores en racimos de rabillo largo y corteza con rayas horizontales.',
    schefflera:
      'Hoja compuesta en abanico, de siete a nueve folíolos brillantes, y raíces aéreas que salen del tronco y las ramas.',
    'weeping-willow':
      'Hojas alternas, largas y estrechas, de aserrado fino, en ramas finas que cuelgan.',
    cypress:
      'Follaje en escamas diminutas, en ramitas que salen en todas direcciones, y piñas redondas y leñosas.',
    citrus:
      'Hojas alternas y brillantes, con puntitos de aceite a contraluz y olor cítrico al estrujarlas; muchos tienen espinas y rabillo alado.',
    cotoneaster:
      'Hojitas alternas y enteras, en ramas en espina de pescado, flores pequeñas y frutitos rojos, sin espinas.',
    cryptomeria:
      'Agujas cortas y curvas, en espiral alrededor de la rama, y corteza rojiza que se suelta en tiras.',
    beech:
      'Hojas alternas y ovaladas, de borde entero u ondulado y nervios rectos, y yemas largas y puntiagudas como cigarros.',
    'weeping-fig':
      'Hojas alternas, finas y brillantes, con la punta alargada, ramas que cuelgan y látex blanco al cortar.',
    'ficus-microcarpa':
      'Hojas alternas, gruesas y brillantes, de punta redondeada, látex blanco al cortar y muchas raíces aéreas.',
    'ficus-guaranitica':
      'Hojas alternas, grandes y de borde entero, látex blanco al cortar e higos pequeños junto a las hojas.',
    flamboyant:
      'Hoja dos veces compuesta, como una pluma, de folíolos diminutos, flores rojo anaranjadas y vainas leñosas largas.',
    gardenia:
      'Hojas opuestas o en grupos de tres, verde oscuro y brillantes, de nervios marcados, y flores blancas muy perfumadas.',
    ginkgo:
      'Hoja en abanico, con nervios finos en horquilla y una muesca en el medio, distinta de cualquier otra.',
    wisteria:
      'Hoja compuesta larga, de nueve a diecinueve folíolos, en una trepadora con racimos colgantes de flores moradas o blancas.',
    guava:
      'Hojas opuestas y grandes, de nervios salientes y con olor al estrujarlas, y tronco liso que suelta la corteza en placas.',
    hibiscus:
      'Hojas alternas, brillantes y aserradas, y flores grandes de cinco pétalos con una columna larga en el centro.',
    hinoki: 'Follaje en escamas, en abanicos planos, con marcas blancas en forma de Y en el envés.',
    ipe: 'Hoja compuesta en abanico, de cinco a siete folíolos, opuesta, y flores en embudo que cubren el árbol sin hojas.',
    jaboticaba:
      'Hojas opuestas, pequeñas y puntiagudas, con brotes rosados, y flores y frutos que nacen directo en el tronco, liso y manchado.',
    jacaranda:
      'Hoja dos veces compuesta, de folíolos diminutos, opuesta, flores azul violáceas en racimos y frutos redondos y aplanados.',
    'jade-plant':
      'Hojas opuestas, gruesas y carnosas, ovaladas, a veces con el borde rojo, y tronco grueso y suculento.',
    jasmine:
      'Hoja compuesta de tres folíolos o más, opuesta, en ramas verdes y finas, y flores en tubo, amarillas o blancas.',
    juazeiro:
      'Hojas alternas, ovaladas y aserradas, con tres nervios que salen de la base, espinas en las ramas y frutos amarillos.',
    juniper:
      'Agujas punzantes en grupos de tres o escamas diminutas pegadas a la rama, a veces las dos en la misma planta, y frutitos azulados.',
    larch:
      'Agujas blandas y verde claro, en penachos, que amarillean y caen en invierno, y piñas pequeñas y erguidas.',
    privet:
      'Hojas opuestas, pequeñas y finas, de borde entero, racimos de flores blancas y frutitos negros.',
    'flowering-quince':
      'Hojas alternas y aserradas, con orejitas en la base del rabillo, ramas con espinas y flores en forma de copa.',
    'dawn-redwood':
      'Agujas blandas y aplanadas, opuestas, en ramitas también opuestas, que caen enteras en invierno.',
    'common-myrtle':
      'Hojas opuestas, pequeñas y puntiagudas, con puntitos de aceite a contraluz y olor fuerte al estrujarlas, y flores blancas de muchos estambres.',
    'orange-jasmine':
      'Hoja compuesta de folíolos brillantes, con olor al estrujarla, flores blancas perfumadas y frutitos rojos.',
    olive: 'Hojas opuestas y estrechas, verde grisáceo arriba y plateadas abajo.',
    'chinese-elm':
      'Hojas pequeñas, alternas, aserradas y brillantes, de base asimétrica, y corteza que se suelta en placas.',
    'leopard-tree':
      'Hoja dos veces compuesta, de folíolos pequeños, y tronco que suelta la corteza en manchas claras y oscuras, como piel de jaguar.',
    spruce:
      'Agujas cortas, duras y puntiagudas, una a una alrededor de la rama, cada una sobre un pequeño saliente.',
    'japanese-white-pine':
      'Agujas cortas, en haces de cinco, con líneas blancas que dan un tono azulado.',
    'black-pine':
      'Agujas rígidas y verde oscuro, en haces de dos, y yemas blancas en la punta de las ramas.',
    'slash-pine': 'Agujas muy largas, de 15 a 25 cm, en haces de dos o tres.',
    pyracantha:
      'Hojas alternas, de aserrado menudo, ramas con espinas, racimos de flores blancas y frutitos naranjas o rojos.',
    'surinam-cherry':
      'Hojas opuestas y brillantes, con olor fuerte al estrujarlas y brotes rojizos, y frutos con ocho gajos.',
    'brazilian-raintree':
      'Hoja dos veces compuesta, de folíolos diminutos, tronco retorcido de corteza manchada y flores en pompón blanco.',
    podocarpus:
      'Hojas en cinta, estrechas y largas, en espiral, y frutos con una base carnosa morada bajo la semilla.',
    portulacaria: 'Hojitas opuestas, redondas y carnosas, en ramas rojizas.',
    bougainvillea:
      'Hojas alternas, de borde entero, ramas con espinas y, en lugar de pétalos, brácteas de color alrededor de florecitas blancas.',
    'crape-myrtle':
      'Hojas opuestas o casi, de borde entero, tronco liso que suelta la corteza en placas y flores de pétalos rizados.',
    pomegranate:
      'Hojas estrechas y brillantes, opuestas o en grupos, brotes rojizos, puntas de rama espinosas y flores rojo anaranjadas.',
    'desert-rose':
      'Base del tronco hinchada, hojas carnosas agrupadas en la punta de las ramas y savia lechosa tóxica.',
    sageretia:
      'Hojitas opuestas y brillantes, de aserrado muy fino, y corteza que se suelta en placas y deja manchas.',
    serissa:
      'Hojitas opuestas y diminutas, de borde entero, flores blancas en estrella y mal olor cuando se cortan raíces o ramas.',
    tamarind:
      'Hoja compuesta una vez, con diez a veinte pares de folíolos estrechos que se cierran de noche, y vainas marrones.',
    'bald-cypress':
      'Agujas blandas y aplanadas, alternas, en ramitas que caen en invierno, y, cerca del agua, raíces que suben del suelo como rodillas.',
    yew: 'Agujas aplanadas, verde oscuro y de punta blanda, y frutos con una envoltura roja carnosa. La planta es tóxica.',
    hemlock:
      'Agujas cortas y aplanadas, con dos líneas blancas en el envés, en dos hileras, y piñas diminutas en la punta de las ramitas.',
    zelkova:
      'Hojas alternas y puntiagudas, con dientes regulares en todo el borde y nervios rectos y paralelos.',
    'golden-dewdrop':
      'Hojas opuestas, amarillo doradas en los brotes nuevos, a veces aserradas cerca de la punta, ramas que pueden tener espinas y racimos de frutitos amarillos.',
    eugenia:
      'Hojas diminutas, opuestas, brillantes y de borde liso, con olor al estrujarlas, y copa densa como la de los setos.',
    'strawberry-guava':
      'Hojas opuestas, gruesas, lisas y muy brillantes, corteza clara que se descama en placas y frutitos redondos amarillos o rojos.',
    crabapple:
      'Hojas alternas, ovaladas y aserradas, flores blancas o rosadas de cinco pétalos en las ramas cortas y manzanitas colgando en otoño.',
    cambui:
      'Hojas opuestas, pequeñas y de borde liso, ramas finas y muy ramificadas, flores blancas de muchos estambres y frutitos redondos en las ramas.',
    uvaia:
      'Hojas opuestas, estrechas y puntiagudas, de borde liso, corteza lisa y gris amarillenta que se desprende en manchas claras, y frutos amarillos o anaranjados grandes, de 2 a 4 cm.',
    guabiroba:
      'Hojas opuestas, grandes y lustrosas, con nervios amarillos marcados en el envés, que caen en invierno, corteza que se suelta en tiras finas y frutos redondos amarillos.',
    'eugenia-mattosii':
      'Hojas opuestas, pequeñas, ovaladas y brillantes, verde oscuro, brotes nuevos rojizos, florecitas blancas perfumadas y frutitos rojos y lisos.',
    'ficus-cestrifolia':
      'Hojas alternas, de borde liso y tamaño mediano, látex blanco al cortar e higos pequeños y redondos en las axilas de las hojas.',
    'spiny-calliandra':
      'Ramas duras que terminan en espina, corteza clara y gruesa como corcho, folíolos diminutos que caen en la sequía y pompones blancos que enrojecen al marchitarse.',
    umburana:
      'Tronco tortuoso con espinas, corteza lisa que se desprende en láminas enrolladas, verde o anaranjada, y hojas compuestas de 3 a 9 folíolos con olor a resina.',
    tatarena:
      'Hoja dividida dos veces, de folíolos diminutos y numerosos, espinas cortas en los nudos, cabezuelas de flores blancas y vainas anchas curvadas en arco.',
    mulungu:
      'Hoja de tres folíolos grandes, aterciopelados por debajo, ramas con aguijones y flores rojo anaranjadas en el árbol sin hojas.',
    ombu: 'Hojas grandes, simples y coriáceas, con el pecíolo rojizo cuando es nuevo, base del tronco muy ancha y raíces que serpentean sobre el suelo.',
    feijoa:
      'Hojas opuestas, ovaladas, verde oscuro por arriba y blancas y afelpadas por debajo, corteza parda que se descama y flores de estambres rojos.',
    espinillo:
      'Hoja compuesta dos veces, de folíolos diminutos, pares de espinas finas en cada nudo y pompones amarillos perfumados en la rama todavía sin hojas.',
    'oriental-arborvitae':
      'Follaje en escamas, en ramillas aplanadas que se mantienen de pie como abanicos verticales, y piñas pequeñas, carnosas y azuladas.',
    persimmon:
      'Hojas alternas, lisas y de borde entero, que caen en invierno, florecitas de color crema y frutos naranjas con un cáliz verde en forma de estrella.',
    'willow-leaf-fig':
      'Hojas alternas, estrechas y largas como las del sauce, de borde liso, látex blanco al cortar y raíces aéreas finas.',
    syzygium:
      'Hojas opuestas, brillantes y de borde liso, brotes nuevos rojizos, flores blancas en pompón, llenas de estambres, y frutos carnosos.',
    premna:
      'Hojas opuestas, verde oscuro, de borde liso o con dientecitos, con un olor fuerte y desagradable al aplastarlas, tronco claro y retorcido y florecitas blancas en racimos.',
    loropetalum:
      'Hojas alternas, pequeñas y ovaladas, verdes o púrpuras, algo ásperas, y flores en racimos con cuatro pétalos finos y largos como cintas.',
    mango:
      'Hojas alternas, grandes, largas y coriáceas, con olor a resina al aplastarlas, brotes nuevos rojizos que salen en oleadas y ramas en corona en la punta de cada oleada.',
  },
  pairs: {
    'acerola|surinam-cherry':
      'La pitanga tiene hojas con olor fuerte al estrujarlas y frutos con ocho gajos; la acerola tiene hojas sin ese olor y frutos lisos, con tres gajos discretos.',
    'flowering-cherry|japanese-apricot':
      'El albaricoquero japonés da flores perfumadas casi pegadas a la rama, a fines del invierno; el cerezo da flores de rabillo largo, en racimos, más tarde.',
    'flowering-quince|japanese-apricot':
      'El membrillero japonés tiene espinas y orejitas en la base de las hojas; el albaricoquero japonés no tiene espinas y la hoja termina en una punta larga.',
    'hackberry|mulberry':
      'La morera suelta savia lechosa y muchas veces tiene hojas lobuladas; el almez no tiene látex y su hoja nunca es lobulada.',
    'brazilian-peppertree|orange-jasmine':
      'La aroeira huele a pimienta, tiene folíolos mates, a veces aserrados, y flores diminutas; el jazmín naranja tiene folíolos lisos y muy brillantes y flores blancas grandes y perfumadas.',
    'boxwood|holly':
      'El acebo japonés tiene hojas alternas, con dientecitos; el boj tiene hojas opuestas, en pares, de borde liso.',
    'birch|hornbeam':
      'El abedul tiene hoja en rombo y corteza clara que se suelta en tiras; el carpe tiene hoja ovalada y plisada y corteza gris y lisa.',
    'boxwood|common-myrtle':
      'El mirto tiene hojas puntiagudas, con puntitos de aceite y olor fuerte al estrujarlas; el boj tiene hojas redondeadas, sin ese olor.',
    'boxwood|privet':
      'El ligustro tiene hojas más finas y da racimos de flores blancas y frutos negros; el boj tiene hojas gruesas, muchas veces con muesca en la punta, y flores casi invisibles.',
    'brazilian-raintree|calliandra':
      'La caliandra tiene pompones grandes, de estambres largos, y corteza lisa; el pithecellobium tiene folíolos aún más pequeños, pompones blancos pequeños y tronco retorcido de corteza manchada.',
    'camellia|gardenia':
      'La camelia tiene hojas alternas, de borde aserrado; la gardenia tiene hojas opuestas, de borde liso y nervios hundidos.',
    'carmona|sageretia':
      'La carmona tiene hojas alternas y ásperas, con puntitos blancos; la sageretia tiene hojas opuestas, lisas y brillantes, y corteza que se suelta en placas.',
    'beech|hornbeam':
      'El carpe tiene hoja con doble aserrado; el haya tiene hoja de borde entero u ondulado y yemas largas y puntiagudas.',
    'cedar|larch':
      'El cedro está verde todo el año y tiene agujas duras; el alerce tiene agujas blandas y verde claro, que caen en invierno.',
    'hackberry|zelkova':
      'La zelkova tiene dientes regulares en todo el borde y nervios rectos y paralelos; el almez tiene tres nervios que salen de la base y aserrado solo en la mitad superior.',
    'chinese-elm|hackberry':
      'El olmo chino tiene hojas más pequeñas, de nervios paralelos, y corteza que se suelta en placas; el almez tiene hojas más grandes, con tres nervios en la base, y corteza lisa.',
    'rio-grande-cherry|surinam-cherry':
      'La pitanga tiene hojas más pequeñas, de olor fuerte, y frutos con gajos; la cereza de Río Grande tiene frutos lisos y ovalados, con los sépalos en la punta, y pierde las hojas en invierno.',
    'ipe|schefflera':
      'La schefflera tiene hojas alternas, de folíolos gruesos y brillantes, y raíces aéreas; el lapacho tiene hojas opuestas y las pierde todas antes de florecer.',
    'cypress|hinoki':
      'El hinoki tiene el follaje en abanicos planos, con marcas blancas en Y en el envés; el ciprés tiene ramitas que salen en todas direcciones, sin esas marcas.',
    'cypress|juniper':
      'El enebro suele mezclar escamas con agujas punzantes y da frutitos azulados y carnosos; el ciprés solo tiene escamas y da piñas redondas y leñosas.',
    'citrus|orange-jasmine':
      'Los cítricos tienen una sola hoja en cada rabillo, muchas veces con espinas y rabillo alado; el jazmín naranja tiene hoja compuesta de varios folíolos y no tiene espinas.',
    'cotoneaster|pyracantha':
      'La piracanta tiene espinas y hojas de borde aserrado; el cotoneaster no tiene espinas y el borde de la hoja es liso.',
    'cryptomeria|juniper':
      'La criptomeria tiene agujas curvas, en espiral, que no pinchan; el enebro tiene agujas en grupos de tres, que pinchan, o escamas.',
    'ficus-microcarpa|weeping-fig':
      'El benjamina tiene hojas finas, de punta larga, y ramas que cuelgan; el microcarpa tiene hojas más gruesas, de punta redondeada, y suelta más raíces aéreas.',
    'ficus-guaranitica|weeping-fig':
      'La higuera blanca tiene hojas mucho más grandes y gruesas; el benjamina tiene hojas finas, de punta larga, en ramas que cuelgan.',
    'ficus-guaranitica|ficus-microcarpa':
      'La higuera blanca tiene hojas mucho más grandes y pide un bonsái grande; el microcarpa tiene hojas más pequeñas y gruesas y forma raíces aéreas con facilidad.',
    'flamboyant|jacaranda':
      'El jacarandá tiene hojas opuestas y flores azul violáceas; el flamboyán tiene hojas alternas, flores rojo anaranjadas y vainas largas.',
    'flamboyant|leopard-tree':
      'El palo de hierro tiene folíolos más grandes y menos numerosos y tronco manchado como piel de jaguar; el flamboyán tiene folíolos diminutos, a montones, y corteza lisa y gris.',
    'guava|jaboticaba':
      'El guayabo tiene hojas grandes, de nervios salientes, y frutos en las ramas; la jaboticaba tiene hojas pequeñas y puntiagudas y frutos en el tronco.',
    'crape-myrtle|guava':
      'Los dos sueltan la corteza en placas, pero el guayabo tiene hojas grandes, de nervios salientes y con olor; la lagerstroemia tiene hojas más pequeñas, sin olor, y flores rizadas en racimos.',
    'jaboticaba|surinam-cherry':
      'La jaboticaba da flores y frutos directo en el tronco; la pitanga los da en las ramas, y sus hojas huelen más al estrujarlas.',
    'jade-plant|portulacaria':
      'El árbol de jade tiene hojas más grandes, ovaladas y verde grisáceo, y tronco grueso; la portulacaria tiene hojitas redondas en ramas rojizas.',
    'olive|privet':
      'El olivo tiene hojas estrechas, plateadas en el envés; el ligustro tiene hojas más anchas, verdes por los dos lados.',
    'bald-cypress|dawn-redwood':
      'En la metasecuoya las agujas y las ramitas salen en pares, opuestas; en el ciprés calvo salen alternas, una a la vez.',
    'chinese-elm|zelkova':
      'El olmo chino tiene hoja más pequeña y gruesa, de base asimétrica, y corteza que se suelta en placas; la zelkova tiene hoja más fina y puntiaguda, de base casi simétrica y dientes más marcados.',
    'brazilian-raintree|leopard-tree':
      'Los dos tienen corteza manchada, pero el palo de hierro tiene folíolos más grandes, flores amarillas y vainas rectas y duras; el pithecellobium tiene folíolos diminutos, pompones blancos y vainas en espiral.',
    'hemlock|spruce':
      'La pícea tiene agujas duras y puntiagudas alrededor de la rama; la tsuga tiene agujas aplanadas y blandas, con dos líneas blancas en el envés, en dos hileras.',
    'black-pine|japanese-white-pine':
      'El pino blanco tiene agujas cortas, en haces de cinco; el pino negro tiene agujas largas y rígidas, en haces de dos.',
    'black-pine|slash-pine':
      'El pino elliotti tiene agujas mucho más largas, en haces de dos o tres; el pino negro tiene agujas más cortas, siempre en pares, y yemas blancas.',
    'podocarpus|yew':
      'El podocarpo tiene hojas largas, de 4 a 10 cm, como cintas; el tejo tiene agujas cortas, de 1 a 3 cm.',
    'crape-myrtle|pomegranate':
      'El granado tiene puntas de rama espinosas, hojas estrechas y brotes rojizos; la lagerstroemia no tiene espinas y tiene tronco liso que suelta la corteza.',
    'brazilian-raintree|tamarind':
      'El tamarindo tiene hoja dividida una vez, con los folíolos directo en el eje; el pithecellobium tiene hoja dividida dos veces, de folíolos aún más pequeños.',
    'hemlock|yew':
      'La tsuga tiene agujas cortas con dos líneas blancas en el envés y piñas pequeñas; el tejo tiene agujas más largas, sin líneas blancas, y frutos rojos.',
    'golden-dewdrop|privet':
      'La duranta dorada tiene brotes amarillo dorados, hojas a veces aserradas y ramas con espinas; el ligustro tiene hojas verdes, de borde siempre liso, y no tiene espinas.',
    'guava|strawberry-guava':
      'El guayabo tiene hojas grandes, mates y de nervios marcados; el arazá tiene hojas más pequeñas, gruesas, lisas y muy brillantes, y frutos más pequeños.',
    'common-myrtle|eugenia':
      'El mirto tiene hojas estrechas y puntiagudas, de olor fuerte a resina, y frutos azul oscuro; la eugenia tiene hojas algo más anchas, de olor suave, y frutitos rojizos.',
    'eugenia|surinam-cherry':
      'La pitanga tiene hojas más grandes, de olor fuerte, y frutos con gajos; la eugenia tiene hojas mucho más pequeñas y frutitos lisos.',
    'crabapple|flowering-cherry':
      'El cerezo tiene flores de pedúnculo largo, en racimos, y corteza con bandas horizontales; el manzano tiene flores con cinco estilos en el centro y da manzanitas.',
    'crabapple|flowering-quince':
      'El membrillero japonés tiene espinas, orejuelas en la base de las hojas y flores casi pegadas a la rama desnuda; el manzano no tiene espinas y florece junto con las hojas nuevas.',
    'cambui|eugenia':
      'La eugenia tiene hojas aún más pequeñas y brillantes, en una copa densa de seto, y frutitos rojizos; el cambuí tiene hojas algo más grandes y frutitos redondos que nacen entre las hojas.',
    'cambui|jaboticaba':
      'La jaboticaba da flores y frutos directamente en el tronco y en las ramas gruesas y tiene corteza que se desprende en placas; el cambuí da flores y frutos en las ramas, entre las hojas.',
    'surinam-cherry|uvaia':
      'La pitanga tiene hojas de olor fuerte y frutos pequeños con gajos; la uvaia tiene hojas más estrechas y lanceoladas y frutos lisos, amarillos y mucho más grandes.',
    'strawberry-guava|uvaia':
      'El arazá tiene hojas gruesas, anchas y muy brillantes; la uvaia tiene hojas finas, estrechas y puntiagudas, con pelos finos en el envés.',
    'guabiroba|guava':
      'El guayabo mantiene todo el año sus hojas mates y de nervios marcados y suelta la corteza en placas; la guabiroba pierde sus hojas lustrosas en invierno y suelta la corteza en tiras finas.',
    'guabiroba|strawberry-guava':
      'El arazá tiene hojas gruesas y brillantes que duran todo el año; la guabiroba tiene hojas más grandes y finas, que caen en invierno, y corteza que se suelta en tiras.',
    'eugenia|eugenia-mattosii':
      'La eugenia tiene hojas aún más menudas, en una copa densa de seto; la cereja-anã tiene hojas algo más grandes, verde oscuro, con brotes bien rojos y frutitos rojos brillantes.',
    'eugenia-mattosii|surinam-cherry':
      'La pitanga tiene hojas más grandes, de olor fuerte, y frutos con ocho gajos; la cereja-anã tiene hojas más pequeñas y frutitos rojos lisos.',
    'ficus-cestrifolia|ficus-guaranitica':
      'Las dos son higueras nativas y las dos pueden llamarse figueira-branca; confirma la especie con quien vende, porque solo por la hoja la diferencia es sutil.',
    'ficus-cestrifolia|ficus-microcarpa':
      'El laurel de Indias es asiático, de hojas gruesas y brillantes, y es el ficus de bonsái más vendido; la higuera de hoja menuda es nativa del sur de Brasil y aguanta más frío.',
    'calliandra|spiny-calliandra':
      'La caliandra espinosa tiene ramas que terminan en espina, corteza gruesa de corcho y pierde las hojas en la sequía; la caliandra de vivero no tiene espinas, tiene corteza lisa y conserva las hojas todo el año.',
    'brazilian-raintree|tatarena':
      'El pithecellobium tiene corteza manchada y vainas enrolladas en espiral; la tatarena tiene tronco liso, más pares de folíolos en cada hoja y vainas anchas, solo curvadas en arco.',
    'feijoa|guava':
      'El guayabo tiene hojas grandes, opacas y de nervaduras marcadas, verdes de los dos lados; el guayabo del país tiene hojas más chicas, blancas y afelpadas por debajo, y flores de estambres rojos.',
    'espinillo|spiny-calliandra':
      'El espinillo tiene pares de espinas finas en cada nudo y pompones amarillos; la caliandra espinosa tiene ramas que terminan en una espina, corteza de corcho y pompones blancos que enrojecen.',
    'cypress|oriental-arborvitae':
      'El ciprés tiene ramillas redondeadas que se abren en todas direcciones; la tuya oriental tiene ramillas aplanadas, en abanicos verticales.',
    'hinoki|oriental-arborvitae':
      'El hinoki tiene abanicos horizontales con marcas blancas en Y en el envés; la tuya oriental tiene abanicos de pie, verdes por ambos lados.',
    'juniper|oriental-arborvitae':
      'El enebro suele tener agujas que pinchan, al menos en los brotes nuevos, y frutitos azules redondos; la tuya oriental solo tiene escamas suaves, en abanicos aplanados.',
    'ficus-microcarpa|willow-leaf-fig':
      'El ficus microcarpa tiene hojas ovaladas, gruesas y brillantes; el ficus hoja de sauce tiene hojas finas, estrechas y largas.',
    'weeping-fig|willow-leaf-fig':
      'El ficus benjamina tiene hojas más anchas, con punta fina, en ramas colgantes; el ficus hoja de sauce tiene hojas estrechas, casi lineales.',
    'eugenia|syzygium':
      'La eugenia nativa tiene hojas aún más menudas, en una copa de seto; el cerezo de cepillo (Syzygium) tiene hojas algo más grandes, brotes rojizos y flores en pompón. Los libros extranjeros llaman eugenia a las dos.',
  },
};

export default identify;
