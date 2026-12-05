/** Texto de cada tarefa do calendário. As chaves definem as tarefas que todo idioma precisa ter;
 * zona, estação, ordem e fonte de cada uma ficam em src/data/calendar.yaml (campo `id`). */
const calendar = {
  'equatorial-spring-1':
    'Programe transplantes e podas fortes para o período de chuvas, quando a planta brota com força; no calor mais seco, deixe-a descansar.',
  'equatorial-spring-2':
    'Nas semanas com menos chuva, confira os vasos todos os dias; os rasos podem precisar de mais de uma rega.',
  'equatorial-spring-3':
    'Pince os brotos novos com frequência, porque as tropicais crescem quase sem parar.',
  'equatorial-spring-4':
    'Inspecione folhas e ramos toda semana; cochonilhas e fungos aparecem com facilidade no calor úmido.',
  'equatorial-summer-1':
    'Se as chuvas já chegaram à sua região, é a melhor hora para transplantes e podas de formação.',
  'equatorial-summer-2': 'Não adube no auge das chuvas, porque o adubo é lavado do vaso.',
  'equatorial-summer-3': 'Evite podas drásticas nos meses mais quentes do ano.',
  'equatorial-summer-4':
    'Confira a drenagem depois dos temporais; substrato encharcado por dias seguidos apodrece raízes.',
  'equatorial-summer-5':
    'Deixe espaço entre os vasos e afaste-os das paredes para o ar circular e a folhagem secar.',
  'equatorial-autumn-1': 'Enquanto durarem as chuvas, siga com transplantes e podas.',
  'equatorial-autumn-2': 'Faça estacas e alporques, que enraízam bem no calor úmido.',
  'equatorial-autumn-3':
    'Arame com cuidado e olhe o arame toda semana, porque no crescimento rápido ele marca a casca em pouco tempo.',
  'equatorial-autumn-4': 'Adube em doses pequenas nas semanas de menos chuva.',
  'equatorial-autumn-5': 'Retire folhas caídas e ervas do vaso para não acumular umidade e fungos.',
  'equatorial-winter-1':
    'No período menos chuvoso, reforce a rega e não confie na umidade do ar; o vaso pequeno seca mesmo assim.',
  'equatorial-winter-2':
    'Onde o calor apertar, deixe a planta descansar, só com podas leves e sem transplantes.',
  'equatorial-winter-3': 'Adube pouco e de forma espaçada enquanto a árvore continuar brotando.',
  'equatorial-winter-4':
    'Dê meia-sombra nas horas mais quentes aos vasos pequenos e às espécies mais sensíveis.',
  'equatorial-winter-5': 'Molhe a copa nas horas frescas e procure ácaros no verso das folhas.',
  'semiarid-spring-1':
    'No auge da seca, regue de manhã cedo e no fim da tarde, mais de uma vez por dia se o vaso secar.',
  'semiarid-spring-2':
    'Dê meia-sombra nas horas mais quentes e prefira vasos claros, que esquentam menos que os escuros.',
  'semiarid-spring-3':
    'Nos vasos pequenos, cubra o substrato com esfagno ou encaixe o vaso dentro de outro maior para segurar a umidade.',
  'semiarid-spring-4':
    'Deixe as árvores descansarem no calor forte, só com pinçamentos e podas leves, sem transplantes.',
  'semiarid-spring-5': 'Reduza o adubo enquanto a planta estiver parada pelo calor.',
  'semiarid-spring-6':
    'Molhe a copa nas horas frescas e procure ácaros no verso das folhas, porque o ar seco os favorece.',
  'semiarid-summer-1':
    'Quando as chuvas chegarem, aproveite para transplantes e podas fortes, porque a planta brota e se recupera depressa.',
  'semiarid-summer-2': 'Retome a adubação com a brotação, em doses moderadas e frequentes.',
  'semiarid-summer-3':
    'Faça estacas e alporques no período úmido, quando enraízam com mais facilidade.',
  'semiarid-summer-4':
    'Até as chuvas firmarem, mantenha a rega reforçada e a meia-sombra nas horas mais quentes.',
  'semiarid-summer-5':
    'Inspecione os brotos novos; lagartas e pulgões aparecem junto com a brotação.',
  'semiarid-autumn-1':
    'Termine os transplantes enquanto ainda chove; com a seca chegando, a raiz cortada demora a se refazer.',
  'semiarid-autumn-2':
    'Arame e pince as árvores que brotaram com as chuvas, olhando o arame toda semana.',
  'semiarid-autumn-3': 'Não adube nos dias de chuva forte, porque o adubo é lavado do vaso.',
  'semiarid-autumn-4':
    'À medida que as chuvas diminuem, volte a aumentar a rega antes que o substrato seque de vez.',
  'semiarid-winter-1':
    'Na seca, confira a rega todos os dias e não se engane com as noites mais frescas; os dias continuam quentes.',
  'semiarid-winter-2':
    'Faça só podas de manutenção e deixe os transplantes para as próximas chuvas.',
  'semiarid-winter-3': 'Adube pouco, e só se a árvore estiver brotando.',
  'semiarid-winter-4':
    'Proteja do vento quente e seco as árvores recém-trabalhadas e os vasos pequenos.',
  'semiarid-winter-5':
    'Inspecione cochonilhas e ácaros, que se multiplicam em plantas enfraquecidas pela seca.',
  'coastal-spring-1':
    'Comece os transplantes de tropicais e subtropicais; no Sudeste, a janela vai do início de setembro a meados de março.',
  'coastal-spring-2': 'Retome a adubação com a brotação, em doses moderadas e intervalos curtos.',
  'coastal-spring-3':
    'Faça estacas e alporques; na maior parte do Brasil, as estacas pegam de setembro a abril.',
  'coastal-spring-4':
    'Pince os brotos novos com frequência, porque no calor constante as tropicais crescem quase sem parar.',
  'coastal-spring-5':
    'Inspecione folhas e ramos toda semana; cochonilhas e fungos aparecem com facilidade no calor úmido.',
  'coastal-summer-1': 'Regue de manhã cedo ou no fim da tarde, nunca sob o sol a pino.',
  'coastal-summer-2':
    'Proteja do sol forte as espécies de clima frio, como bordo e azaleia, que queimam as folhas.',
  'coastal-summer-3':
    'Transplante tropicais como jabuticabeira, ficus e primavera, que se recuperam bem no calor.',
  'coastal-summer-4':
    'Desfolhe no início do verão só as árvores formadas e vigorosas, para renovar a folhagem ou reduzir as folhas.',
  'coastal-summer-5':
    'Deixe espaço entre os vasos para o ar circular, porque com chuva e calor os fungos se espalham depressa.',
  'coastal-summer-6':
    'Bem perto da praia, proteja as árvores do vento com sal, que queima a ponta das folhas.',
  'coastal-autumn-1':
    'Arame as tropicais, como primavera, jabuticabeira e ficus, agora que o crescimento desacelera.',
  'coastal-autumn-2': 'Adube com menos nitrogênio e mais fósforo e potássio.',
  'coastal-autumn-3': 'Faça estacas basais no início do outono.',
  'coastal-autumn-4':
    'Sem frio para provocar dormência, as tropicais seguem crescendo; continue pinçando e podando os brotos longos.',
  'coastal-winter-1':
    'No Nordeste, onde as chuvas costumam ir de maio a agosto, aproveite esse período para podas e transplantes.',
  'coastal-winter-2':
    'Onde chove forte nesta época, não adube durante os temporais, porque o adubo é lavado do vaso.',
  'coastal-winter-3': 'Com o crescimento mais lento, arame: o arame demora mais a marcar a casca.',
  'coastal-winter-4': 'Adube de forma moderada, sem suspender, se a árvore continuar brotando.',
  'coastal-winter-5': 'No litoral do Sudeste, onde o inverno é mais seco, não descuide da rega.',
  'highland-spring-1':
    'Transplante caducas de clima temperado e frutíferas adultas logo que as gemas incharem, antes das primeiras folhas.',
  'highland-spring-2':
    'Abra a temporada de transplante das tropicais e subtropicais, que vai do início de setembro a meados de março.',
  'highland-spring-3':
    'Redobre a atenção com a rega em outubro e novembro, quando o calor volta antes das chuvas e mais se perde árvore por desidratação.',
  'highland-spring-4':
    'Retome a adubação com a brotação; nas floríferas, suspenda durante a floração.',
  'highland-spring-5': 'No fim da primavera, faça estacas de ponteiro em local sombreado e úmido.',
  'highland-spring-6':
    'Evite aramar agora, porque o crescimento rápido faz o arame marcar a casca.',
  'highland-summer-1':
    'Transplante as tropicais que ficaram para trás; para elas, o verão brasileiro é quase tão bom quanto o outono.',
  'highland-summer-2':
    'Desfolhe no início do verão só as árvores formadas e vigorosas, para renovar a folhagem ou reduzir as folhas.',
  'highland-summer-3': 'Faça estacas semilenhosas em meados de janeiro.',
  'highland-summer-4':
    'Pince e pode com frequência os brotos longos, porque com chuva e calor a árvore cresce muito rápido.',
  'highland-summer-5':
    'Se houver arame, olhe toda semana; no crescimento forte ele marca a casca em poucos dias.',
  'highland-summer-6':
    'Nos dias de chuva forte, confira se os vasos drenam bem, porque água parada favorece fungos e apodrece raízes.',
  'highland-autumn-1': 'Faça até meados de março os últimos transplantes de tropicais.',
  'highland-autumn-2':
    'Adube com menos nitrogênio e mais fósforo e potássio, para a árvore guardar reservas.',
  'highland-autumn-3': 'Arame as tropicais, como primavera, jabuticabeira e ficus.',
  'highland-autumn-4': 'Faça estacas basais no início do outono.',
  'highland-autumn-5':
    'Proteja do vento as árvores recém-transplantadas; no interior paulista, venta mais no fim de abril e em maio.',
  'highland-winter-1':
    'Não descuide da rega, porque o tempo ameno engana e o ar seco pode matar um bonsai de sede em pleno julho.',
  'highland-winter-2': 'Nos dias mais frios, regue só pela manhã.',
  'highland-winter-3':
    'Para os bordos entrarem em dormência, reduza a água, sem deixar o torrão secar.',
  'highland-winter-4':
    'Continue adubando de forma moderada se a árvore seguir brotando; se ela parou, pare também.',
  'highland-winter-5':
    'Aproveite o crescimento lento para aramar; o arame demora mais a marcar a casca.',
  'highland-winter-6':
    'Molhe a copa nas horas frescas e procure ácaros no verso das folhas, porque o ar seco os favorece.',
  'subtropical-spring-1':
    'Transplante as espécies de clima temperado antes da brotação, com poda de raízes moderada.',
  'subtropical-spring-2':
    'Comece a adubação com a brotação; nas árvores recém-transplantadas, espere de 60 a 90 dias.',
  'subtropical-spring-3': 'Pince as pontas dos ramos e tire os brotos ladrões para manter a forma.',
  'subtropical-spring-4':
    'Faça estacas de ponteiro e alporques; separe o alporque com a planta em plena atividade.',
  'subtropical-spring-5': 'Aumente a rega com o calor, mantendo o substrato úmido sem encharcar.',
  'subtropical-spring-6':
    'Evite aramar agora, porque o crescimento rápido faz o arame marcar a casca.',
  'subtropical-summer-1':
    'Na segunda quinzena de janeiro, desfolhe só as caducas já formadas, para ter folhas menores ou novas no outono.',
  'subtropical-summer-2': 'Reduza a adubação no meio do verão, quando as folhas já amadureceram.',
  'subtropical-summer-3':
    'Regue de manhã cedo ou no fim da tarde e dê sombra à tarde para bordos e azaleias.',
  'subtropical-summer-4': 'Faça estacas semilenhosas em meados de janeiro.',
  'subtropical-summer-5':
    'Aproveite a casca solta para pequenos acertos de jin e shari, e não para aramar. O trabalho pesado de madeira morta fica para o inverno, com a seiva mais lenta.',
  'subtropical-summer-6':
    'Inspecione os brotos toda semana; lagartas, pulgões e ácaros aparecem com o calor.',
  'subtropical-autumn-1':
    'Adube com menos nitrogênio e mais fósforo e potássio, para a árvore guardar reservas para o inverno.',
  'subtropical-autumn-2':
    'Arame agora, porque com o crescimento lento o arame demora mais a marcar a casca.',
  'subtropical-autumn-3': 'Faça estacas basais no início do outono.',
  'subtropical-autumn-4':
    'Transplante cítricos e frutíferas de flor, como ameixeira e pessegueiro, mas não as tropicais, com o frio chegando.',
  'subtropical-autumn-5': 'Diminua a rega com o tempo mais fresco, sem deixar o substrato secar.',
  'subtropical-winter-1':
    'Abrigue as tropicais quando esfriar; o Ficus benjamina não gosta de menos de 16 °C e a primavera não tolera geada.',
  'subtropical-winter-2':
    'Deixe caducas e coníferas de clima temperado ao ar livre; elas só precisam de abrigo abaixo de −5 °C.',
  'subtropical-winter-3':
    'Nos dias mais frios, regue só pela manhã e só se o substrato estiver secando.',
  'subtropical-winter-4':
    'Suspenda a adubação, ou pelo menos o nitrogênio, enquanto a árvore estiver parada.',
  'subtropical-winter-5':
    'Arame agora, com a árvore parada; nas caducas, dobre com cuidado nos dias de geada, quando a madeira fica mais quebradiça.',
  'subtropical-winter-6': 'No fim do inverno, transplante juníperos e pinheiros-negros.',
  'subtropical-spring-7':
    'Pinheiro-negro: em novembro, quebre parte das velas fortes (metsumi) e deixe as fracas crescerem. Não faça em árvore recém-transplantada nem no galho que você quer engrossar.',
  'subtropical-spring-8':
    'Faça alporques de outubro a dezembro, com as folhas novas já abertas. Separe quando as raízes aparecerem no saco e as folhas novas tiverem endurecido.',
  'subtropical-spring-9':
    'Enxerte as perenes no fim da primavera, em novembro, quando o calor se aproxima.',
  'subtropical-summer-7':
    'Pinheiro-negro forte e bem adubado: faça o mekiri, cortando todo o broto do ano. Árvore grande em dezembro, pequena até fevereiro; nunca no ano do transplante.',
  'subtropical-summer-8':
    'Satsuki: logo depois da floração, tire as flores murchas com o pedúnculo, pode, arame e transplante. Podar mais tarde tira os botões do ano seguinte.',
  'subtropical-autumn-6':
    'Pinheiro-negro: cerca de um mês depois do mekiri, deixe dois brotos por ponto (mekaki) e desbaste as agulhas, mais nas zonas fortes, começando por baixo.',
  'subtropical-winter-7':
    'Pinheiro-negro: tire as agulhas velhas, arame e pode os galhos grossos, sempre deixando um toco.',
  'subtropical-winter-8':
    'No fim do inverno, em agosto, enxerte as caducas, com as gemas começando a inchar.',
  'highland-spring-7':
    'Pinheiro-negro: em novembro, quebre parte das velas fortes (metsumi) e deixe as fracas crescerem. Não faça em árvore recém-transplantada nem no galho que você quer engrossar.',
  'highland-spring-8':
    'Faça alporques de outubro a dezembro, com as folhas novas já abertas. Separe quando as raízes aparecerem no saco e as folhas novas tiverem endurecido.',
  'highland-spring-9':
    'Enxerte as perenes no fim da primavera, em novembro, quando o calor se aproxima.',
  'highland-summer-7':
    'Pinheiro-negro forte e bem adubado: faça o mekiri, cortando todo o broto do ano. Árvore grande em dezembro, pequena até fevereiro; nunca no ano do transplante.',
  'highland-summer-8':
    'Satsuki: logo depois da floração, tire as flores murchas com o pedúnculo, pode, arame e transplante. Podar mais tarde tira os botões do ano seguinte.',
  'highland-autumn-6':
    'Pinheiro-negro: cerca de um mês depois do mekiri, deixe dois brotos por ponto (mekaki) e desbaste as agulhas, mais nas zonas fortes, começando por baixo.',
  'highland-winter-7':
    'No fim do inverno, em agosto, enxerte as caducas, com as gemas começando a inchar.',
  'coastal-spring-6':
    'Enxerte quando a planta retomar o crescimento forte, no início das chuvas, e evite o período mais quente e seco.',
  'equatorial-summer-6':
    'Enxerte quando a planta retomar o crescimento forte, no início das chuvas, e evite o período mais quente e seco.',
  'semiarid-summer-6':
    'Enxerte quando a planta retomar o crescimento forte, no início das chuvas, e evite o período mais quente e seco.',
  'highland-winter-8':
    'Em agosto, com as gemas inchando, faça a poda estrutural das caducas e folhosas. Tire também os galhos de conífera que não servem, com a árvore ainda parada, deixando um toquinho.',
  'subtropical-winter-9':
    'Em agosto, com as gemas inchando, faça a poda estrutural das caducas e folhosas. Tire também os galhos de conífera que não servem, com a árvore ainda parada, deixando um toquinho.',
  'highland-spring-10':
    'Em setembro e outubro, com a árvore já brotando, faça o corte drástico das coníferas e das outras perenes, se for preciso, sempre deixando folhagem em cada galho.',
  'subtropical-spring-10':
    'Em setembro e outubro, com a árvore já brotando, faça o corte drástico das coníferas e das outras perenes, se for preciso, sempre deixando folhagem em cada galho.',
  'coastal-spring-7':
    'Faça a poda estrutural no começo do período de crescimento mais forte, com a árvore brotando bem.',
  'highland-winter-9':
    'Junípero: em agosto e começo de setembro, faça a aramação de estrutura e o transplante, com as gemas inchando, e limpe os galhos junto com a aramação.',
  'subtropical-winter-10':
    'Junípero: em agosto e começo de setembro, faça a aramação de estrutura e o transplante, com as gemas inchando, e limpe os galhos junto com a aramação. Aqui a primavera chega mais tarde: guie-se pelas gemas.',
  'highland-spring-11': 'Junípero: de outubro a março, pince o que passar do contorno da copa.',
  'subtropical-spring-11': 'Junípero: de outubro a março, pince o que passar do contorno da copa.',
  'highland-summer-9':
    'Junípero: no fim do verão, faça a segunda limpeza do ano, tirando os brotos que crescem para baixo e os que sobem retos.',
  'subtropical-summer-9':
    'Junípero: no fim do verão, faça a segunda limpeza do ano, tirando os brotos que crescem para baixo e os que sobem retos.',
  'coastal-winter-6':
    'Junípero: transplante na época mais amena, entre maio e julho, e faça o teste do papel com frequência, porque o tempo seco favorece o ácaro.',
  'highland-spring-12':
    'Floríferas: faça a poda principal logo depois da floração, e não depois do meio do verão; as que florescem em ramo velho não se podam no inverno.',
  'subtropical-spring-12':
    'Floríferas: faça a poda principal logo depois da floração, e não depois do meio do verão; as que florescem em ramo velho não se podam no inverno.',
  'highland-summer-10':
    'Frutíferas: quando os frutos firmarem, desbaste: no máximo um fruto por galho, nos galhos mais fortes.',
  'subtropical-summer-10':
    'Frutíferas: quando os frutos firmarem, desbaste: no máximo um fruto por galho, nos galhos mais fortes.',
  'equatorial-spring-5':
    'Floríferas tropicais podem florir em mais de uma onda no ano: pode depois de cada florada principal e mantenha o adubo pobre em nitrogênio.',
  'coastal-spring-8':
    'Floríferas tropicais podem florir em mais de uma onda no ano: pode depois de cada florada principal e mantenha o adubo pobre em nitrogênio.',
  'semiarid-summer-7':
    'Floríferas: pode depois de cada florada principal e, na floração e na frutificação, não deixe faltar água.',
  'highland-winter-10':
    'Coleta (yamadori): de agosto a outubro, assim que as gemas incham, evitando as semanas de geada. Nunca no verão.',
  'subtropical-winter-11':
    'Coleta (yamadori): de agosto a outubro, assim que as gemas incham, evitando as semanas de geada. Nunca no verão.',
  'equatorial-summer-7':
    'Coleta (yamadori): no início da estação chuvosa, quando a planta retoma o crescimento; nunca no período mais quente e seco.',
  'semiarid-summer-8':
    'Coleta (yamadori): só no início das chuvas, e com tudo preparado antes, porque a janela é curta; nunca no calor seco.',
  'coastal-spring-9':
    'Coleta (yamadori): no início da estação chuvosa da sua região, quando a planta retoma o crescimento; nunca no período mais quente e seco.',
  'highland-spring-13':
    'Corte de tronco: o primeiro corte de um tronco grosso se faz na primavera, antes da brotação, inclinado e logo acima de um par de brotos.',
  'subtropical-spring-13':
    'Corte de tronco: o primeiro corte de um tronco grosso se faz na primavera, antes da brotação, inclinado e logo acima de um par de brotos.',
  'highland-summer-11':
    'No fim do verão, em fevereiro, corte o líder que cresceu solto para engrossar o tronco, deixando um broto para continuar a conicidade.',
  'subtropical-summer-11':
    'No fim do verão, em fevereiro, corte o líder que cresceu solto para engrossar o tronco, deixando um broto para continuar a conicidade.',
};

export default calendar;
