import type { LocaleDefinition } from '../../types';

/** Texto de cada tarefa do calendário; zona, estação e fonte ficam em src/data/calendar.yaml. */
const calendar: LocaleDefinition['calendar'] = {
  'equatorial-spring-1':
    'Programe trasplantes y podas fuertes para la época de lluvias, cuando la planta brota con fuerza; en el calor más seco, déjela descansar.',
  'equatorial-spring-2':
    'En las semanas con menos lluvia, revise las macetas todos los días; las poco profundas pueden necesitar más de un riego.',
  'equatorial-spring-3':
    'Pince los brotes nuevos con frecuencia, porque las tropicales crecen casi sin parar.',
  'equatorial-spring-4':
    'Revise hojas y ramas cada semana; las cochinillas y los hongos aparecen con facilidad en el calor húmedo.',
  'equatorial-summer-1':
    'Si las lluvias ya llegaron a su región, es el mejor momento para trasplantes y podas de formación.',
  'equatorial-summer-2':
    'No abone en plena temporada de lluvias, porque el abono se lava de la maceta.',
  'equatorial-summer-3': 'Evite las podas drásticas en los meses más calurosos del año.',
  'equatorial-summer-4':
    'Revise el drenaje después de los temporales; un sustrato encharcado durante días pudre las raíces.',
  'equatorial-summer-5':
    'Deje espacio entre las macetas y apártelas de las paredes para que el aire circule y el follaje se seque.',
  'equatorial-autumn-1': 'Mientras duren las lluvias, siga con trasplantes y podas.',
  'equatorial-autumn-2': 'Haga esquejes y acodos, que enraízan bien en el calor húmedo.',
  'equatorial-autumn-3':
    'Alambre con cuidado y revise el alambre cada semana, porque con el crecimiento rápido marca la corteza en poco tiempo.',
  'equatorial-autumn-4': 'Abone en dosis pequeñas en las semanas con menos lluvia.',
  'equatorial-autumn-5':
    'Retire las hojas caídas y las hierbas de la maceta para que no se acumulen humedad y hongos.',
  'equatorial-winter-1':
    'En la época menos lluviosa, refuerce el riego y no confíe en la humedad del aire; la maceta pequeña se seca igual.',
  'equatorial-winter-2':
    'Donde el calor apriete, deje descansar la planta, solo con podas ligeras y sin trasplantes.',
  'equatorial-winter-3': 'Abone poco y de forma espaciada mientras el árbol siga brotando.',
  'equatorial-winter-4':
    'Dé media sombra en las horas más calurosas a las macetas pequeñas y a las especies más sensibles.',
  'equatorial-winter-5':
    'Moje la copa en las horas frescas y busque ácaros en el envés de las hojas.',
  'semiarid-spring-1':
    'En plena sequía, riegue temprano por la mañana y al final de la tarde, más de una vez al día si la maceta se seca.',
  'semiarid-spring-2':
    'Dé media sombra en las horas más calurosas y prefiera macetas claras, que se calientan menos que las oscuras.',
  'semiarid-spring-3':
    'En las macetas pequeñas, cubra el sustrato con esfagno o coloque la maceta dentro de otra mayor para retener la humedad.',
  'semiarid-spring-4':
    'Deje descansar los árboles con el calor fuerte, solo con pinzados y podas ligeras, sin trasplantes.',
  'semiarid-spring-5': 'Reduzca el abono mientras la planta esté parada por el calor.',
  'semiarid-spring-6':
    'Moje la copa en las horas frescas y busque ácaros en el envés de las hojas, porque el aire seco los favorece.',
  'semiarid-summer-1':
    'Cuando lleguen las lluvias, aproveche para trasplantes y podas fuertes, porque la planta brota y se recupera rápido.',
  'semiarid-summer-2': 'Retome el abonado con la brotación, en dosis moderadas y frecuentes.',
  'semiarid-summer-3':
    'Haga esquejes y acodos en la época húmeda, cuando enraízan con más facilidad.',
  'semiarid-summer-4':
    'Hasta que las lluvias se asienten, mantenga el riego reforzado y la media sombra en las horas más calurosas.',
  'semiarid-summer-5':
    'Revise los brotes nuevos; las orugas y los pulgones aparecen junto con la brotación.',
  'semiarid-autumn-1':
    'Termine los trasplantes mientras todavía llueve; con la sequía llegando, la raíz cortada tarda en recuperarse.',
  'semiarid-autumn-2':
    'Alambre y pince los árboles que brotaron con las lluvias, revisando el alambre cada semana.',
  'semiarid-autumn-3':
    'No abone en los días de lluvia fuerte, porque el abono se lava de la maceta.',
  'semiarid-autumn-4':
    'A medida que disminuyen las lluvias, vuelva a aumentar el riego antes de que el sustrato se seque del todo.',
  'semiarid-winter-1':
    'En la sequía, revise el riego todos los días y no se deje engañar por las noches más frescas; los días siguen calurosos.',
  'semiarid-winter-2':
    'Haga solo podas de mantenimiento y deje los trasplantes para las próximas lluvias.',
  'semiarid-winter-3': 'Abone poco, y solo si el árbol está brotando.',
  'semiarid-winter-4':
    'Proteja del viento caliente y seco los árboles recién trabajados y las macetas pequeñas.',
  'semiarid-winter-5':
    'Revise cochinillas y ácaros, que se multiplican en plantas debilitadas por la sequía.',
  'coastal-spring-1':
    'Comience los trasplantes de tropicales y subtropicales; en el Sudeste de Brasil, la ventana va de comienzos de septiembre a mediados de marzo.',
  'coastal-spring-2':
    'Retome el abonado con la brotación, en dosis moderadas y a intervalos cortos.',
  'coastal-spring-3':
    'Haga esquejes y acodos; en la mayor parte de Brasil, los esquejes prenden de septiembre a abril.',
  'coastal-spring-4':
    'Pince los brotes nuevos con frecuencia, porque con el calor constante las tropicales crecen casi sin parar.',
  'coastal-spring-5':
    'Revise hojas y ramas cada semana; las cochinillas y los hongos aparecen con facilidad en el calor húmedo.',
  'coastal-summer-1':
    'Riegue temprano por la mañana o al final de la tarde, nunca bajo el sol del mediodía.',
  'coastal-summer-2':
    'Proteja del sol fuerte las especies de clima frío, como el arce y la azalea, que se queman las hojas.',
  'coastal-summer-3':
    'Trasplante tropicales como la jaboticaba, el ficus y la buganvilla, que se recuperan bien con el calor.',
  'coastal-summer-4':
    'A comienzos del verano, deshoje solo los árboles formados y vigorosos, para renovar el follaje o reducir las hojas.',
  'coastal-summer-5':
    'Deje espacio entre las macetas para que circule el aire, porque con lluvia y calor los hongos se propagan rápido.',
  'coastal-summer-6':
    'Muy cerca de la playa, proteja los árboles del viento salino, que quema la punta de las hojas.',
  'coastal-autumn-1':
    'Alambre las tropicales, como la buganvilla, la jaboticaba y el ficus, ahora que el crecimiento se frena.',
  'coastal-autumn-2': 'Abone con menos nitrógeno y más fósforo y potasio.',
  'coastal-autumn-3': 'Haga esquejes basales a comienzos del otoño.',
  'coastal-autumn-4':
    'Sin frío que provoque el reposo, las tropicales siguen creciendo; siga pinzando y podando los brotes largos.',
  'coastal-winter-1':
    'En el Nordeste de Brasil, donde las lluvias suelen ir de mayo a agosto, aproveche ese período para podas y trasplantes.',
  'coastal-winter-2':
    'Donde llueve fuerte en esta época, no abone durante los temporales, porque el abono se lava de la maceta.',
  'coastal-winter-3':
    'Con el crecimiento más lento, alambre y haga podas de estructura; el alambre tarda más en marcar.',
  'coastal-winter-4': 'Abone de forma moderada, sin suspender, si el árbol sigue brotando.',
  'coastal-winter-5':
    'En el litoral del Sudeste, donde el invierno es más seco, no descuide el riego.',
  'highland-spring-1':
    'Trasplante los caducifolios de clima templado y los frutales adultos en cuanto se hinchen las yemas, antes de las primeras hojas.',
  'highland-spring-2':
    'Abra la temporada de trasplante de las tropicales y subtropicales, que va de comienzos de septiembre a mediados de marzo.',
  'highland-spring-3':
    'Preste el doble de atención al riego en octubre y noviembre, cuando el calor vuelve antes de las lluvias y más árboles se pierden por deshidratación.',
  'highland-spring-4':
    'Retome el abonado con la brotación; en las especies de flor, suspéndalo durante la floración.',
  'highland-spring-5':
    'A finales de la primavera, haga esquejes de punta en un lugar sombreado y húmedo.',
  'highland-spring-6':
    'Evite alambrar ahora, porque el crecimiento rápido hace que el alambre marque la corteza.',
  'highland-summer-1':
    'Trasplante las tropicales que quedaron pendientes; para ellas, el verano brasileño es casi tan bueno como el otoño.',
  'highland-summer-2':
    'A comienzos del verano, deshoje solo los árboles formados y vigorosos, para renovar el follaje o reducir las hojas.',
  'highland-summer-3': 'Haga esquejes semileñosos a mediados de enero.',
  'highland-summer-4':
    'Pince y pode con frecuencia los brotes largos, porque con lluvia y calor el árbol crece muy rápido.',
  'highland-summer-5':
    'Si hay alambre, revíselo cada semana; con el crecimiento fuerte marca la corteza en pocos días.',
  'highland-summer-6':
    'En los días de lluvia fuerte, compruebe que las macetas drenen bien, porque el agua estancada favorece los hongos y pudre las raíces.',
  'highland-autumn-1': 'Haga hasta mediados de marzo los últimos trasplantes de tropicales.',
  'highland-autumn-2':
    'Abone con menos nitrógeno y más fósforo y potasio, para que el árbol acumule reservas.',
  'highland-autumn-3': 'Alambre las tropicales, como la buganvilla, la jaboticaba y el ficus.',
  'highland-autumn-4': 'Haga esquejes basales a comienzos del otoño.',
  'highland-autumn-5':
    'Proteja del viento los árboles recién trasplantados; en el interior de São Paulo sopla más a finales de abril y en mayo.',
  'highland-winter-1':
    'No descuide el riego, porque el tiempo templado engaña y el aire seco puede matar de sed un bonsái en pleno julio.',
  'highland-winter-2': 'En los días más fríos, riegue solo por la mañana.',
  'highland-winter-3':
    'Para que los arces entren en reposo, reduzca el agua sin dejar que el cepellón se seque.',
  'highland-winter-4':
    'Siga abonando de forma moderada si el árbol continúa brotando; si se detuvo, deténgase también.',
  'highland-winter-5': 'Aproveche el crecimiento lento para alambrar y hacer podas de estructura.',
  'highland-winter-6':
    'Moje la copa en las horas frescas y busque ácaros en el envés de las hojas, porque el aire seco los favorece.',
  'subtropical-spring-1':
    'Trasplante las especies de clima templado antes de la brotación, con una poda de raíces moderada.',
  'subtropical-spring-2':
    'Empiece a abonar con la brotación; en los árboles recién trasplantados, espere de 60 a 90 días.',
  'subtropical-spring-3':
    'Pince las puntas de las ramas y quite los chupones para mantener la forma.',
  'subtropical-spring-4':
    'Haga esquejes de punta y acodos; separe el acodo con la planta en plena actividad.',
  'subtropical-spring-5':
    'Aumente el riego con el calor, manteniendo el sustrato húmedo sin encharcarlo.',
  'subtropical-spring-6':
    'Evite alambrar ahora, porque el crecimiento rápido hace que el alambre marque la corteza.',
  'subtropical-summer-1':
    'En la segunda quincena de enero, deshoje solo los caducifolios ya formados, para tener hojas más pequeñas o nuevas en otoño.',
  'subtropical-summer-2':
    'Reduzca el abonado a mediados del verano, cuando las hojas ya maduraron.',
  'subtropical-summer-3':
    'Riegue temprano por la mañana o al final de la tarde, y dé sombra por la tarde a arces y azaleas.',
  'subtropical-summer-4': 'Haga esquejes semileñosos a mediados de enero.',
  'subtropical-summer-5':
    'Aproveche que la corteza se suelta para pequeños retoques de jin y shari, no para alambrar. El trabajo fuerte de madera muerta queda para el invierno, con la savia más lenta.',
  'subtropical-summer-6':
    'Revise los brotes cada semana; las orugas, los pulgones y los ácaros aparecen con el calor.',
  'subtropical-autumn-1':
    'Abone con menos nitrógeno y más fósforo y potasio, para que el árbol acumule reservas para el invierno.',
  'subtropical-autumn-2':
    'Alambre ahora, porque con el crecimiento lento el alambre tarda más en marcar la corteza.',
  'subtropical-autumn-3': 'Haga esquejes basales a comienzos del otoño.',
  'subtropical-autumn-4':
    'Trasplante cítricos y frutales de flor, como el ciruelo y el melocotonero, pero no las tropicales, con el frío llegando.',
  'subtropical-autumn-5':
    'Disminuya el riego con el tiempo más fresco, sin dejar que el sustrato se seque.',
  'subtropical-winter-1':
    'Resguarde las tropicales cuando haga frío; el Ficus benjamina no tolera menos de 16 °C y la buganvilla no soporta las heladas.',
  'subtropical-winter-2':
    'Deje los caducifolios y las coníferas de clima templado al aire libre; solo necesitan resguardo por debajo de −5 °C.',
  'subtropical-winter-3':
    'En los días más fríos, riegue solo por la mañana y solo si el sustrato se está secando.',
  'subtropical-winter-4':
    'Suspenda el abonado, o al menos el nitrógeno, mientras el árbol esté parado.',
  'subtropical-winter-5': 'Alambre y pode ramas gruesas, sobre todo en las coníferas.',
  'subtropical-winter-6': 'Al final del invierno, trasplante enebros y pinos negros japoneses.',
  'subtropical-spring-7':
    'Pino negro: en noviembre, quiebra parte de las velas fuertes (metsumi) y deja crecer las débiles. No lo hagas en un árbol recién trasplantado ni en la rama que quieres engrosar.',
  'subtropical-spring-8':
    'Haz acodos aéreos de octubre a diciembre, con las hojas nuevas ya abiertas. Sepáralos cuando las raíces asomen en la bolsa y las hojas nuevas se hayan endurecido.',
  'subtropical-spring-9':
    'Injerta las perennes a fines de la primavera, en noviembre, cuando se acerca el calor.',
  'subtropical-summer-7':
    'Pino negro fuerte y bien abonado: haz el mekiri, cortando todo el brote del año. Árbol grande en diciembre, pequeño hasta febrero; nunca el año del trasplante.',
  'subtropical-summer-8':
    'Satsuki: justo después de la floración, quita las flores marchitas con el pedúnculo, poda, alambra y trasplanta. Podar más tarde quita los botones del año siguiente.',
  'subtropical-autumn-6':
    'Pino negro: alrededor de un mes después del mekiri, deja dos brotes por punto (mekaki) y aclara las acículas, más en las zonas fuertes, empezando por abajo.',
  'subtropical-winter-7':
    'Pino negro: quita las acículas viejas, alambra y poda las ramas gruesas, dejando siempre un tocón.',
  'subtropical-winter-8':
    'A fines del invierno, en agosto, injerta las caducas, con las yemas empezando a hincharse.',
  'highland-spring-7':
    'Pino negro: en noviembre, quiebra parte de las velas fuertes (metsumi) y deja crecer las débiles. No lo hagas en un árbol recién trasplantado ni en la rama que quieres engrosar.',
  'highland-spring-8':
    'Haz acodos aéreos de octubre a diciembre, con las hojas nuevas ya abiertas. Sepáralos cuando las raíces asomen en la bolsa y las hojas nuevas se hayan endurecido.',
  'highland-spring-9':
    'Injerta las perennes a fines de la primavera, en noviembre, cuando se acerca el calor.',
  'highland-summer-7':
    'Pino negro fuerte y bien abonado: haz el mekiri, cortando todo el brote del año. Árbol grande en diciembre, pequeño hasta febrero; nunca el año del trasplante.',
  'highland-summer-8':
    'Satsuki: justo después de la floración, quita las flores marchitas con el pedúnculo, poda, alambra y trasplanta. Podar más tarde quita los botones del año siguiente.',
  'highland-autumn-6':
    'Pino negro: alrededor de un mes después del mekiri, deja dos brotes por punto (mekaki) y aclara las acículas, más en las zonas fuertes, empezando por abajo.',
  'highland-winter-7':
    'A fines del invierno, en agosto, injerta las caducas, con las yemas empezando a hincharse.',
  'coastal-spring-6':
    'Injerta cuando la planta retome el crecimiento fuerte, al comienzo de las lluvias, y evita el período más caluroso y seco.',
  'equatorial-summer-6':
    'Injerta cuando la planta retome el crecimiento fuerte, al comienzo de las lluvias, y evita el período más caluroso y seco.',
  'semiarid-summer-6':
    'Injerta cuando la planta retome el crecimiento fuerte, al comienzo de las lluvias, y evita el período más caluroso y seco.',
};

export default calendar;
