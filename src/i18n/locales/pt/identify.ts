/**
 * Textos do identificador de árvore (/identificar/) e da caixa "Não confunda com" das fichas.
 * Os traços de cada espécie (leaf, marks, lookalikes) ficam no frontmatter das fichas.
 *
 * species: como reconhecer a espécie, em uma frase, com o que se vê sem saber botânica.
 * pairs: uma frase por par de espécies parecidas, com a chave "a|b" (as duas keys em ordem
 * alfabética). Todo par listado em `lookalikes` nas fichas tem frase aqui, e toda frase aqui
 * corresponde a um par das fichas (os testes conferem).
 */
const identify = {
  species: {
    maple:
      'Folhas opostas, recortadas em lobos como uma mão aberta, com três pontas no ácer-tridente e cinco a sete no ácer-japonês.',
    acerola:
      'Folhas opostas, lisas e brilhantes, de borda inteira, flores rosadas pequenas e frutos vermelhos com três gomos discretos.',
    rosemary:
      'Folhas estreitas como agulhas, opostas, verde-escuras em cima e esbranquiçadas embaixo, com cheiro forte de alecrim ao esfregar.',
    'japanese-apricot':
      'Folhas alternas, serrilhadas, com a ponta longa e fina, e flores perfumadas quase sem cabo, no galho ainda sem folhas, no fim do inverno.',
    mulberry:
      'Folhas alternas, serrilhadas, muitas vezes recortadas em lobos no mesmo galho, seiva leitosa no corte e as amoras.',
    'brazilian-peppertree':
      'Folha composta de folíolos em pares, que cheira a pimenta ao amassar, e cachos de bolinhas vermelhas, a pimenta-rosa.',
    azalea:
      'Folhas pequenas, alternas, juntas na ponta dos ramos e ásperas de pelinhos, e flores grandes em forma de funil.',
    holly:
      'Folhas alternas, pequenas, de borda com dentinhos, e frutos pretos (I. crenata) ou vermelhos (I. serrata) nas plantas fêmeas.',
    birch:
      'Folhas alternas em forma de losango, com serrilha dupla, e casca clara que se solta em tiras finas como papel.',
    'black-olive':
      'Folhinhas verde-azuladas agrupadas nos nós de galhos em zigue-zague, com espinhos finos ao lado.',
    boxwood:
      'Folhas opostas, pequenas, grossas e lisas, muitas vezes com um entalhe na ponta, e flores quase invisíveis.',
    calliandra:
      'Folha composta duas vezes, de folíolos finos que se fecham à noite, e flores em pompom de estames longos.',
    camellia:
      'Folhas alternas, grossas, verde-escuras e brilhantes, de serrilha fina, e flores grandes no outono e no inverno.',
    carmona:
      'Folhinhas alternas e ásperas, com pontinhos brancos na face e alguns dentes perto da ponta, flores brancas e frutinhos vermelhos quase o ano todo.',
    hornbeam:
      'Folhas alternas e ovais, com serrilha dupla e nervuras paralelas bem marcadas, como uma folha plissada.',
    oak: 'Folhas alternas, lobadas no carvalho-europeu ou serrilhadas e coriáceas no sobreiro e na azinheira, e frutos em bolota.',
    cedar:
      'Agulhas curtas e duras, em tufos nos ramos curtos e isoladas nos brotos compridos, verdes o ano todo.',
    hackberry:
      'Folhas alternas com três nervuras saindo da base, que é torta, e serrilha só na metade de cima.',
    'rio-grande-cherry':
      'Folhas opostas, lisas e de borda inteira, frutos ovais vermelhos a roxos com as sépalas na ponta, e queda das folhas no inverno.',
    'flowering-cherry':
      'Folhas alternas e serrilhadas, com glândulas no cabo, flores em cachos de cabo longo e casca com riscos horizontais.',
    schefflera:
      'Folha composta em leque, de sete a nove folíolos brilhantes, e raízes aéreas que saem do tronco e dos galhos.',
    'weeping-willow':
      'Folhas alternas, longas e estreitas, de serrilha fina, em galhos finos que pendem.',
    cypress:
      'Folhagem em escamas miúdas, em raminhos que saem em todas as direções, e pinhas redondas e lenhosas.',
    citrus:
      'Folhas alternas e brilhantes, com pontinhos de óleo contra a luz e cheiro cítrico ao amassar; muitos têm espinhos e cabo alado.',
    cotoneaster:
      'Folhinhas alternas e inteiras, em galhos em espinha de peixe, flores pequenas e frutinhos vermelhos, sem espinhos.',
    cryptomeria:
      'Agulhas curtas e curvas, em espiral ao redor do ramo, e casca avermelhada que solta em tiras.',
    beech:
      'Folhas alternas e ovais, de borda inteira ou ondulada e nervuras retas, e gemas longas e pontudas como charutos.',
    'weeping-fig':
      'Folhas alternas, finas e brilhantes, com a ponta alongada, galhos que pendem e látex branco no corte.',
    'ficus-microcarpa':
      'Folhas alternas, grossas e brilhantes, de ponta arredondada, látex branco no corte e muitas raízes aéreas.',
    'ficus-guaranitica':
      'Folhas alternas, grandes e de borda inteira, látex branco no corte e figuinhos junto às folhas.',
    flamboyant:
      'Folha composta duas vezes, como uma pena, de folíolos miúdos, flores vermelho-alaranjadas e vagens lenhosas compridas.',
    gardenia:
      'Folhas opostas ou em grupos de três, verde-escuras e brilhantes, de nervuras marcadas, e flores brancas muito perfumadas.',
    ginkgo:
      'Folha em leque, com nervuras finas em forquilha e um entalhe no meio, diferente de qualquer outra.',
    wisteria:
      'Folha composta comprida, de nove a dezenove folíolos, numa trepadeira com cachos pendentes de flores roxas ou brancas.',
    guava:
      'Folhas opostas e grandes, de nervuras salientes e com cheiro ao amassar, e tronco liso que solta a casca em placas.',
    hibiscus:
      'Folhas alternas, brilhantes e serrilhadas, e flores grandes de cinco pétalas com uma coluna comprida no centro.',
    hinoki: 'Folhagem em escamas, em leques achatados, com marcas brancas em forma de Y no verso.',
    ipe: 'Folha composta em leque, de cinco a sete folíolos, oposta, e flores em funil que cobrem a árvore sem folhas.',
    jaboticaba:
      'Folhas opostas, pequenas e pontudas, com brotos rosados, e flores e frutos que nascem direto no tronco, liso e manchado.',
    jacaranda:
      'Folha composta duas vezes, de folíolos miúdos, oposta, flores azul-arroxeadas em cachos e frutos redondos e achatados.',
    'jade-plant':
      'Folhas opostas, grossas e carnudas, ovais, às vezes com a borda vermelha, e tronco grosso e suculento.',
    jasmine:
      'Folha composta de três folíolos ou mais, oposta, em ramos verdes e finos, e flores em tubo, amarelas ou brancas.',
    juazeiro:
      'Folhas alternas, ovais e serrilhadas, com três nervuras saindo da base, espinhos nos ramos e frutos amarelos, o juá.',
    juniper:
      'Agulhas pontudas em grupos de três ou escamas miúdas coladas ao ramo, às vezes as duas na mesma planta, e frutinhos azulados.',
    larch:
      'Agulhas macias e verde-claras, em tufos, que amarelam e caem no inverno, e pinhas pequenas e eretas.',
    privet:
      'Folhas opostas, pequenas e finas, de borda inteira, cachos de flores brancas e frutinhos pretos.',
    'flowering-quince':
      'Folhas alternas e serrilhadas, com orelhas na base do cabo, ramos com espinhos e flores em forma de taça.',
    'dawn-redwood':
      'Agulhas macias e achatadas, opostas, em raminhos também opostos, que caem inteiros no inverno.',
    'common-myrtle':
      'Folhas opostas, pequenas e pontudas, com pontinhos de óleo contra a luz e cheiro forte ao amassar, e flores brancas de muitos estames.',
    'orange-jasmine':
      'Folha composta de folíolos brilhantes, com cheiro ao amassar, flores brancas perfumadas e frutinhos vermelhos.',
    olive: 'Folhas opostas e estreitas, verde-acinzentadas em cima e prateadas embaixo.',
    'chinese-elm':
      'Folhas pequenas, alternas, serrilhadas e brilhantes, de base torta, e casca que se solta em placas.',
    'leopard-tree':
      'Folha composta duas vezes, de folíolos pequenos, e tronco que solta a casca em manchas claras e escuras, como pele de onça.',
    spruce:
      'Agulhas curtas, duras e pontudas, uma a uma ao redor do ramo, cada uma presa num pequeno pino.',
    'japanese-white-pine':
      'Agulhas curtas, em feixes de cinco, com linhas brancas que dão um tom azulado.',
    'black-pine':
      'Agulhas rígidas e verde-escuras, em feixes de duas, e gemas brancas na ponta dos ramos.',
    'slash-pine': 'Agulhas muito longas, de 15 a 25 cm, em feixes de duas ou três.',
    pyracantha:
      'Folhas alternas, de serrilha miúda, ramos com espinhos, cachos de flores brancas e frutinhos laranja ou vermelhos.',
    'surinam-cherry':
      'Folhas opostas e brilhantes, com cheiro forte ao amassar e brotos avermelhados, e frutos com oito gomos.',
    'brazilian-raintree':
      'Folha composta duas vezes, de folíolos minúsculos, tronco retorcido de casca manchada e flores em pompom branco.',
    podocarpus:
      'Folhas em fita, estreitas e compridas, em espiral, e frutos com uma base carnuda roxa sob a semente.',
    portulacaria: 'Folhinhas opostas, redondas e carnudas, em ramos avermelhados.',
    bougainvillea:
      'Folhas alternas, de borda inteira, ramos com espinhos e, em vez de pétalas, brácteas coloridas em volta de florzinhas brancas.',
    'crape-myrtle':
      'Folhas opostas ou quase, de borda inteira, tronco liso que solta a casca em placas e flores de pétalas franzidas.',
    pomegranate:
      'Folhas estreitas e brilhantes, opostas ou em grupos, brotos avermelhados, pontas de ramo espinhentas e flores laranja-avermelhadas.',
    'desert-rose':
      'Base do tronco inchada, folhas carnudas agrupadas na ponta dos ramos e seiva leitosa tóxica.',
    sageretia:
      'Folhinhas opostas e brilhantes, de serrilha muito fina, e casca que se solta em placas e deixa manchas.',
    serissa:
      'Folhinhas opostas e miúdas, de borda inteira, flores brancas em estrela e cheiro ruim quando se cortam raízes ou galhos.',
    tamarind:
      'Folha composta uma vez, com dez a vinte pares de folíolos estreitos que se fecham à noite, e vagens marrons.',
    'bald-cypress':
      'Agulhas macias e achatadas, alternas, em raminhos que caem no inverno, e, perto da água, raízes que sobem do chão como joelhos.',
    yew: 'Agulhas achatadas, verde-escuras e de ponta macia, e frutos com uma capa vermelha carnuda. A planta é tóxica.',
    hemlock:
      'Agulhas curtas e achatadas, com duas linhas brancas no verso, em duas fileiras, e pinhas miúdas na ponta dos raminhos.',
    zelkova:
      'Folhas alternas e pontudas, com dentes regulares em toda a borda e nervuras retas e paralelas.',
    'golden-dewdrop':
      'Folhas opostas, amarelo-douradas nos brotos novos, às vezes serrilhadas perto da ponta, ramos que podem ter espinhos e cachos de frutinhos amarelos.',
    eugenia:
      'Folhas miúdas, opostas, brilhantes e de borda lisa, com cheiro ao amassar, e copa densa como a das cercas vivas.',
    'strawberry-guava':
      'Folhas opostas, grossas, lisas e brilhantes, casca clara que descama em placas e frutinhos redondos amarelos ou vermelhos.',
    crabapple:
      'Folhas alternas, ovais e serrilhadas, flores brancas ou rosadas de cinco pétalas nos ramos curtos e maçãzinhas penduradas no outono.',
    cambui:
      'Folhas opostas, pequenas e de borda lisa, ramos finos e muito ramificados, flores brancas de muitos estames e frutinhos redondos nos ramos.',
    uvaia:
      'Folhas opostas, estreitas e pontudas, de borda lisa, casca lisa e cinza-amarelada que descama em manchas claras, e frutos amarelos ou alaranjados grandes, de 2 a 4 cm.',
    guabiroba:
      'Folhas opostas, grandes e lustrosas, com nervuras amarelas salientes no verso, que caem no inverno, casca que se solta em tiras finas e frutos redondos amarelos.',
    'eugenia-mattosii':
      'Folhas opostas, pequenas, ovais e brilhantes, verde-escuras, brotos novos avermelhados, florzinhas brancas perfumadas e frutinhos vermelhos e lisos.',
    'ficus-cestrifolia':
      'Folhas alternas, de borda lisa e tamanho médio, látex branco ao cortar e figuinhos redondos nas axilas das folhas.',
    'spiny-calliandra':
      'Galhos duros terminados em espinho, casca clara e grossa como cortiça, folhinhas miúdas que caem na seca e pompons brancos que avermelham ao murchar.',
    umburana:
      'Tronco tortuoso com espinhos, casca lisa que se solta em lâminas enroladas, verde ou alaranjada, e folhas compostas de 3 a 9 folíolos com cheiro de resina.',
    tatarena:
      'Folha dividida duas vezes, de folíolos minúsculos e numerosos, espinhos curtos nos nós, cabecinhas de flores brancas e vagens largas curvadas em arco.',
    mulungu:
      'Folha de três folíolos grandes, aveludados no verso, ramos com acúleos e flores vermelho-alaranjadas na árvore sem folhas.',
    ombu: 'Folhas grandes, simples e de couro, com cabo avermelhado quando novo, base do tronco muito larga e raízes que serpenteiam sobre o chão.',
    feijoa:
      'Folhas opostas, ovais, verde-escuras por cima e brancas e aveludadas por baixo, casca parda que descama e flores de estames vermelhos.',
    espinillo:
      'Folha composta duas vezes, de folíolos miúdos, pares de espinhos finos em cada nó e pompons amarelos perfumados no galho ainda sem folhas.',
    'oriental-arborvitae':
      'Folhagem em escamas, em raminhos achatados que ficam em pé, como leques verticais, e pinhas pequenas, carnudas e azuladas.',
    persimmon:
      'Folhas alternas, lisas e de borda inteira, que caem no inverno, florzinhas cor de creme e frutos laranja com um cálice verde em forma de estrela.',
    'willow-leaf-fig':
      'Folhas alternas, estreitas e compridas como as do salgueiro, de borda lisa, látex branco ao cortar e raízes aéreas finas.',
    syzygium:
      'Folhas opostas, brilhantes e de borda lisa, brotos novos avermelhados, flores brancas em pompom, cheias de estames, e frutos carnudos.',
    premna:
      'Folhas opostas, verde-escuras, de borda lisa ou com dentinhos, com cheiro forte e desagradável quando amassadas, tronco claro e retorcido e florzinhas brancas em cachos.',
    loropetalum:
      'Folhas alternas, pequenas e ovais, verdes ou arroxeadas, um pouco ásperas, e flores em cachos com quatro pétalas finas e compridas como fitas.',
    mango:
      'Folhas alternas, grandes, compridas e coriáceas, com cheiro de resina quando amassadas, brotos novos avermelhados que saem em surtos e galhos em roda na ponta de cada surto.',
  },
  pairs: {
    'acerola|surinam-cherry':
      'A pitangueira tem folhas com cheiro forte ao amassar e frutos com oito gomos; a acerola tem folhas sem esse cheiro e frutos lisos, com três gomos discretos.',
    'flowering-cherry|japanese-apricot':
      'A ameixeira-japonesa dá flores perfumadas quase coladas ao galho, no fim do inverno; a cerejeira dá flores de cabo longo, em cachos, mais tarde.',
    'flowering-quince|japanese-apricot':
      'O marmeleiro-japonês tem espinhos e orelhas na base das folhas; a ameixeira-japonesa não tem espinhos, e a folha termina numa ponta longa.',
    'hackberry|mulberry':
      'A amoreira solta seiva leitosa e muitas vezes tem folhas recortadas em lobos; o celtis não tem látex, e a folha nunca é lobada.',
    'brazilian-peppertree|orange-jasmine':
      'A aroeira cheira a pimenta, tem folíolos foscos, às vezes serrilhados, e flores miúdas; a murta tem folíolos lisos e muito brilhantes e flores brancas grandes e perfumadas.',
    'boxwood|holly':
      'O azevinho-japonês tem folhas alternas, com dentinhos; o buxinho tem folhas opostas, em pares, de borda lisa.',
    'birch|hornbeam':
      'A bétula tem folha em losango e casca clara que solta em tiras; o carpino tem folha oval e plissada e casca cinza e lisa.',
    'boxwood|common-myrtle':
      'A murta-comum tem folhas pontudas, com pontinhos de óleo e cheiro forte ao amassar; o buxinho tem folhas arredondadas, sem esse cheiro.',
    'boxwood|privet':
      'O ligustro tem folhas mais finas e dá cachos de flores brancas e frutos pretos; o buxinho tem folhas grossas, muitas vezes com entalhe na ponta, e flores quase invisíveis.',
    'brazilian-raintree|calliandra':
      'A caliandra tem pompons grandes, de estames longos, e casca lisa; o pithecellobium tem folíolos ainda menores, pompons brancos pequenos e tronco retorcido de casca manchada.',
    'camellia|gardenia':
      'A camélia tem folhas alternas, de borda serrilhada; a gardênia tem folhas opostas, de borda lisa e nervuras fundas.',
    'carmona|sageretia':
      'A carmona tem folhas alternas e ásperas, com pontinhos brancos; a sageretia tem folhas opostas, lisas e brilhantes, e casca que solta em placas.',
    'beech|hornbeam':
      'O carpino tem folha com serrilha dupla; a faia tem folha de borda inteira ou ondulada e gemas longas e pontudas.',
    'cedar|larch':
      'O cedro fica verde o ano todo e tem agulhas duras; o lariço tem agulhas macias e verde-claras, que caem no inverno.',
    'hackberry|zelkova':
      'A zelkova tem dentes regulares em toda a borda e nervuras retas e paralelas; o celtis tem três nervuras saindo da base e serrilha só na metade de cima.',
    'chinese-elm|hackberry':
      'O olmo-chinês tem folhas menores, de nervuras paralelas, e casca que solta em placas; o celtis tem folhas maiores, com três nervuras na base, e casca lisa.',
    'rio-grande-cherry|surinam-cherry':
      'A pitangueira tem folhas menores, de cheiro forte, e frutos com gomos; a cerejeira-do-rio-grande tem frutos lisos e ovais, com as sépalas na ponta, e perde as folhas no inverno.',
    'ipe|schefflera':
      'A cheflera tem folhas alternas, de folíolos grossos e brilhantes, e raízes aéreas; o ipê tem folhas opostas e perde todas antes de florir.',
    'cypress|hinoki':
      'O hinoki tem a folhagem em leques achatados, com marcas brancas em Y no verso; o cipreste tem raminhos que saem em todas as direções, sem essas marcas.',
    'cypress|juniper':
      'O junípero costuma misturar escamas com agulhas pontudas e dá frutinhos azulados e carnudos; o cipreste só tem escamas e dá pinhas redondas e lenhosas.',
    'citrus|orange-jasmine':
      'Os citros têm uma folha só em cada cabo, muitas vezes com espinhos e cabo alado; a murta tem folha composta de vários folíolos e não tem espinhos.',
    'cotoneaster|pyracantha':
      'A piracanta tem espinhos e folhas de borda serrilhada; o cotoneaster não tem espinhos, e a borda da folha é lisa.',
    'cryptomeria|juniper':
      'A criptoméria tem agulhas curvas, em espiral, que não espetam; o junípero tem agulhas em grupos de três, que espetam, ou escamas.',
    'ficus-microcarpa|weeping-fig':
      'O benjamina tem folhas finas, de ponta longa, e galhos que pendem; o microcarpa tem folhas mais grossas, de ponta arredondada, e solta mais raízes aéreas.',
    'ficus-guaranitica|weeping-fig':
      'A figueira-branca tem folhas bem maiores e mais grossas; o benjamina tem folhas finas, de ponta longa, em galhos que pendem.',
    'ficus-guaranitica|ficus-microcarpa':
      'A figueira-branca tem folhas bem maiores e pede um bonsai grande; o microcarpa tem folhas menores e grossas e forma raízes aéreas com facilidade.',
    'flamboyant|jacaranda':
      'O jacarandá tem folhas opostas e flores azul-arroxeadas; o flamboyant tem folhas alternas, flores vermelho-alaranjadas e vagens compridas.',
    'flamboyant|leopard-tree':
      'O pau-ferro tem folíolos maiores e menos numerosos e tronco manchado como pele de onça; o flamboyant tem folíolos miúdos, aos montes, e casca lisa e cinza.',
    'guava|jaboticaba':
      'A goiabeira tem folhas grandes, de nervuras salientes, e frutos nos galhos; a jabuticabeira tem folhas pequenas e pontudas e frutos no tronco.',
    'crape-myrtle|guava':
      'As duas soltam a casca em placas, mas a goiabeira tem folhas grandes, de nervuras salientes e com cheiro; o resedá tem folhas menores, sem cheiro, e flores franzidas em cachos.',
    'jaboticaba|surinam-cherry':
      'A jabuticabeira dá flores e frutos direto no tronco; a pitangueira dá nos ramos, e as folhas têm cheiro mais forte ao amassar.',
    'jade-plant|portulacaria':
      'A planta-jade tem folhas maiores, ovais e verde-acinzentadas, e tronco grosso; a portulacaria tem folhinhas redondas em ramos avermelhados.',
    'olive|privet':
      'A oliveira tem folhas estreitas, prateadas no verso; o ligustro tem folhas mais largas, verdes dos dois lados.',
    'bald-cypress|dawn-redwood':
      'Na metassequoia, as agulhas e os raminhos saem aos pares, opostos; no cipreste-calvo, saem alternados, um de cada vez.',
    'chinese-elm|zelkova':
      'O olmo-chinês tem folha menor e mais grossa, de base torta, e casca que solta em placas; a zelkova tem folha mais fina e pontuda, de base quase simétrica e dentes mais marcados.',
    'brazilian-raintree|leopard-tree':
      'Os dois têm casca manchada, mas o pau-ferro tem folíolos maiores, flores amarelas e vagens retas e duras; o pithecellobium tem folíolos minúsculos, pompons brancos e vagens em espiral.',
    'hemlock|spruce':
      'A picea tem agulhas duras e pontudas ao redor do ramo; a tsuga tem agulhas achatadas e macias, com duas linhas brancas no verso, em duas fileiras.',
    'black-pine|japanese-white-pine':
      'O pinheiro-branco tem agulhas curtas, em feixes de cinco; o pinheiro-negro tem agulhas longas e rígidas, em feixes de duas.',
    'black-pine|slash-pine':
      'O pínus tem agulhas muito mais longas, em feixes de duas ou três; o pinheiro-negro tem agulhas mais curtas, sempre aos pares, e gemas brancas.',
    'podocarpus|yew':
      'O podocarpo tem folhas compridas, de 4 a 10 cm, como fitas; o teixo tem agulhas curtas, de 1 a 3 cm.',
    'crape-myrtle|pomegranate':
      'A romãzeira tem pontas de ramo espinhentas, folhas estreitas e brotos avermelhados; o resedá não tem espinhos e tem tronco liso que solta a casca.',
    'brazilian-raintree|tamarind':
      'O tamarindo tem folha dividida uma vez, com os folíolos direto no eixo; o pithecellobium tem folha dividida duas vezes, de folíolos ainda menores.',
    'hemlock|yew':
      'A tsuga tem agulhas curtas com duas linhas brancas no verso e pinhas pequenas; o teixo tem agulhas mais longas, sem linhas brancas, e frutos vermelhos.',
    'golden-dewdrop|privet':
      'O pingo-de-ouro tem brotos amarelo-dourados, folhas às vezes serrilhadas e ramos com espinhos; o ligustro tem folhas verdes, de borda sempre lisa, e não tem espinhos.',
    'guava|strawberry-guava':
      'A goiabeira tem folhas grandes, foscas e de nervuras salientes; o araçá tem folhas menores, grossas e lisas, muito brilhantes, e frutos menores.',
    'common-myrtle|eugenia':
      'A murta-comum tem folhas estreitas e pontudas, de cheiro forte de resina, e frutos azul-escuros; a eugênia tem folhas um pouco mais largas, de cheiro suave, e frutinhos avermelhados.',
    'eugenia|surinam-cherry':
      'A pitangueira tem folhas maiores, de cheiro forte, e frutos com gomos; a eugênia tem folhas bem menores e frutinhos lisos.',
    'crabapple|flowering-cherry':
      'A cerejeira tem flores de cabo longo, em cachos, e casca com faixas horizontais; a macieira tem flores com cinco estiletes no centro e dá maçãzinhas.',
    'crabapple|flowering-quince':
      'O marmeleiro-japonês tem espinhos, orelhas na base das folhas e flores quase coladas ao galho nu; a macieira não tem espinhos e floresce junto com as folhas novas.',
    'cambui|eugenia':
      'A eugênia tem folhas ainda menores e brilhantes, numa copa densa de cerca viva, e frutinhos avermelhados; o cambuí tem folhas um pouco maiores e frutinhos redondos nascidos junto às folhas.',
    'cambui|jaboticaba':
      'A jabuticabeira dá flores e frutos direto no tronco e nos galhos grossos e tem tronco que descama em placas; o cambuí dá flores e frutos nos ramos, junto às folhas.',
    'surinam-cherry|uvaia':
      'A pitangueira tem folhas de cheiro forte e frutos pequenos com gomos; a uvaia tem folhas mais estreitas e lanceoladas e frutos lisos, amarelos e bem maiores.',
    'strawberry-guava|uvaia':
      'O araçá tem folhas grossas, largas e muito brilhantes; a uvaia tem folhas finas, estreitas e pontudas, com pelos finos no verso.',
    'guabiroba|guava':
      'A goiabeira mantém as folhas o ano todo, foscas e de nervuras salientes, e solta a casca em placas; a guabiroba perde as folhas no inverno, tem folhas lustrosas e solta a casca em tiras finas.',
    'guabiroba|strawberry-guava':
      'O araçá tem folhas grossas e brilhantes que ficam o ano todo; a guabiroba tem folhas maiores e finas, que caem no inverno, e casca que se solta em tiras.',
    'eugenia|eugenia-mattosii':
      'A eugênia tem folhas ainda mais miúdas, numa copa densa de cerca viva; a cereja-anã tem folhas um pouco maiores, verde-escuras, com brotos bem vermelhos e frutinhos vermelhos brilhantes.',
    'eugenia-mattosii|surinam-cherry':
      'A pitangueira tem folhas maiores, de cheiro forte, e frutos com oito gomos; a cereja-anã tem folhas menores e frutinhos vermelhos lisos.',
    'ficus-cestrifolia|ficus-guaranitica':
      'As duas são figueiras nativas e as duas podem ser chamadas de figueira-branca; confirme a espécie com quem vende, porque só pela folha a diferença é sutil.',
    'ficus-cestrifolia|ficus-microcarpa':
      'O ficus-microcarpa é asiático, de folhas grossas e brilhantes, e é o fícus de bonsai mais vendido; a figueira-de-folha-miúda é nativa do Sul do Brasil e aguenta mais frio.',
    'calliandra|spiny-calliandra':
      'A caliandra-espinhosa tem galhos terminados em espinho, casca grossa de cortiça e perde as folhas na seca; a caliandra dos viveiros não tem espinhos, tem casca lisa e fica com folhas o ano todo.',
    'brazilian-raintree|tatarena':
      'O pithecellobium tem casca manchada e vagens enroladas em espiral; a tatarena tem tronco liso, mais pares de folíolos em cada folha e vagens largas, só curvadas em arco.',
    'feijoa|guava':
      'A goiabeira tem folhas grandes, foscas e de nervuras salientes, verdes dos dois lados; a goiabeira-serrana tem folhas menores, brancas e aveludadas por baixo, e flores de estames vermelhos.',
    'espinillo|spiny-calliandra':
      'O espinilho tem pares de espinhos finos em cada nó e pompons amarelos; a caliandra-espinhosa tem galhos que terminam num espinho, casca de cortiça e pompons brancos que avermelham.',
    'cypress|oriental-arborvitae':
      'O cipreste tem raminhos arredondados que se espalham em todas as direções; a tuia tem raminhos achatados, em leques verticais.',
    'hinoki|oriental-arborvitae':
      'O hinoki tem leques horizontais com marcas brancas em Y no verso; a tuia tem leques em pé, verdes dos dois lados.',
    'juniper|oriental-arborvitae':
      'O junípero costuma ter agulhas que espetam, ao menos nos brotos novos, e frutinhos azuis redondos; a tuia só tem escamas macias, em leques achatados.',
    'ficus-microcarpa|willow-leaf-fig':
      'O ficus-microcarpa tem folhas ovais, grossas e brilhantes; o ficus folha-de-salgueiro tem folhas finas, estreitas e compridas.',
    'weeping-fig|willow-leaf-fig':
      'O ficus-benjamina tem folhas mais largas, com ponta fina, em galhos que pendem; o ficus folha-de-salgueiro tem folhas estreitas, quase lineares.',
    'eugenia|syzygium':
      'A eugênia nativa tem folhas ainda mais miúdas, numa copa de cerca viva; a cereja-australiana (Syzygium) tem folhas um pouco maiores, brotos avermelhados e flores em pompom. Os livros estrangeiros chamam as duas de eugenia.',
  },
};

export default identify;
