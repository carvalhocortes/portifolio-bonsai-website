import type { LocaleDefinition } from '../../types';

/** Tree identifier: how to recognize each species and how to tell look-alike pairs apart. */
const identify: LocaleDefinition['identify'] = {
  species: {
    maple:
      'Opposite leaves cut into lobes like an open hand, three-pointed in the trident maple and five- to seven-lobed in the Japanese maple.',
    acerola:
      'Opposite, smooth, glossy leaves with plain edges, small pink flowers and red fruits with three faint lobes.',
    rosemary:
      'Narrow, needle-like opposite leaves, dark green above and whitish below, with a strong rosemary scent when rubbed.',
    'japanese-apricot':
      'Alternate, toothed leaves with a long, drawn-out tip, and fragrant, almost stalkless flowers on bare branches in late winter.',
    mulberry:
      'Alternate, toothed leaves, often lobed on the same branch, milky sap where cut, and mulberries.',
    'brazilian-peppertree':
      'Compound leaf with paired leaflets that smells peppery when crushed, and clusters of small red berries, the pink peppercorns.',
    azalea:
      'Small alternate leaves crowded at the shoot tips and rough with tiny hairs, and large funnel-shaped flowers.',
    holly:
      'Small alternate leaves with finely toothed edges, and black fruits (I. crenata) or red ones (I. serrata) on female plants.',
    birch:
      'Alternate, diamond-shaped leaves with double teeth, and pale bark that peels in thin, papery strips.',
    'black-olive':
      'Small blue-green leaves clustered at the nodes of zigzag branches, with fine spines beside them.',
    boxwood:
      'Small, thick, smooth opposite leaves, often notched at the tip, and almost invisible flowers.',
    calliandra:
      'Twice-compound leaf of fine leaflets that fold up at night, and pompom flowers of long stamens.',
    camellia:
      'Alternate, thick, dark green, glossy leaves with fine teeth, and large flowers in autumn and winter.',
    carmona:
      'Small, rough alternate leaves with white dots on top and a few teeth near the tip, white flowers and small red fruits almost all year.',
    hornbeam:
      'Alternate, oval leaves with double teeth and strong parallel veins, like a pleated leaf.',
    oak: 'Alternate leaves, lobed in the English oak or toothed and leathery in the cork and holm oaks, and acorns.',
    cedar:
      'Short, stiff needles in tufts on short shoots and single on long shoots, green all year.',
    hackberry:
      'Alternate leaves with three veins from a lopsided base, toothed only on the upper half.',
    'rio-grande-cherry':
      'Opposite, smooth leaves with plain edges, oval red to purple fruits crowned by the sepals, and leaf drop in winter.',
    'flowering-cherry':
      'Alternate, toothed leaves with glands on the stalk, long-stalked flowers in clusters and bark with horizontal streaks.',
    schefflera:
      'Fan-shaped compound leaf of seven to nine glossy leaflets, and aerial roots from the trunk and branches.',
    'weeping-willow': 'Long, narrow alternate leaves with fine teeth, on thin, hanging branches.',
    cypress: 'Tiny scale-like foliage on sprigs pointing in all directions, and round woody cones.',
    citrus:
      'Alternate, glossy leaves with oil dots against the light and a citrus scent when crushed; many have thorns and winged leaf stalks.',
    cotoneaster:
      'Small, plain-edged alternate leaves on herringbone branches, small flowers and red berries, no thorns.',
    cryptomeria:
      'Short, curved needles spiralling around the shoot, and reddish bark that peels in strips.',
    beech:
      'Alternate, oval leaves with plain or wavy edges and straight veins, and long, pointed, cigar-like buds.',
    'weeping-fig':
      'Thin, glossy alternate leaves with a drawn-out tip, drooping branches and white latex where cut.',
    'ficus-microcarpa':
      'Thick, glossy alternate leaves with a rounded tip, white latex where cut and plenty of aerial roots.',
    'ficus-guaranitica':
      'Large alternate leaves with plain edges, white latex where cut and small figs beside the leaves.',
    flamboyant:
      'Feathery, twice-compound leaf of tiny leaflets, red-orange flowers and long woody pods.',
    gardenia:
      'Opposite or three-together, dark green, glossy leaves with deep veins, and very fragrant white flowers.',
    ginkgo: 'Fan-shaped leaf with fine forking veins and a notch in the middle, unlike any other.',
    wisteria:
      'Long compound leaf of nine to nineteen leaflets, on a climber with hanging clusters of purple or white flowers.',
    guava:
      'Large opposite leaves with raised veins and a scent when crushed, and a smooth trunk that sheds its bark in flakes.',
    hibiscus:
      'Alternate, glossy, toothed leaves and large five-petalled flowers with a long column in the centre.',
    hinoki: 'Scale-like foliage in flat fans, with white Y-shaped marks on the underside.',
    ipe: 'Opposite, fan-shaped compound leaf of five to seven leaflets, and funnel-shaped flowers that cover the leafless tree.',
    jaboticaba:
      'Small, pointed opposite leaves with pinkish new growth, and flowers and fruits borne straight on the smooth, mottled trunk.',
    jacaranda:
      'Opposite, twice-compound leaf of tiny leaflets, blue-violet flowers in clusters and round, flat fruits.',
    'jade-plant':
      'Thick, fleshy, oval opposite leaves, sometimes red-edged, and a thick, succulent trunk.',
    jasmine:
      'Opposite compound leaf of three or more leaflets, on thin green shoots, and tubular yellow or white flowers.',
    juazeiro:
      'Alternate, oval, toothed leaves with three veins from the base, thorny shoots and yellow fruits.',
    juniper:
      'Prickly needles in threes or tiny scales pressed to the shoot, sometimes both on the same plant, and small bluish berries.',
    larch:
      'Soft, light green needles in tufts that turn yellow and drop in winter, and small upright cones.',
    privet:
      'Small, thin opposite leaves with plain edges, clusters of white flowers and small black berries.',
    'flowering-quince':
      'Alternate, toothed leaves with ear-like stipules at the base of the stalk, thorny shoots and cup-shaped flowers.',
    'dawn-redwood':
      'Soft, flat opposite needles on side shoots that are opposite too and drop whole in winter.',
    'common-myrtle':
      'Small, pointed opposite leaves with oil dots against the light and a strong scent when crushed, and white flowers full of stamens.',
    'orange-jasmine':
      'Compound leaf of glossy leaflets, scented when crushed, fragrant white flowers and small red fruits.',
    olive: 'Narrow opposite leaves, grey-green above and silvery below.',
    'chinese-elm':
      'Small, alternate, toothed, glossy leaves with a lopsided base, and bark that flakes off in patches.',
    'leopard-tree':
      "Twice-compound leaf of small leaflets, and a trunk that sheds its bark in light and dark patches, like a leopard's coat.",
    spruce: 'Short, stiff, sharp needles set singly all around the shoot, each on a small peg.',
    'japanese-white-pine':
      'Short needles in bundles of five, with white lines that give a bluish tone.',
    'black-pine': 'Stiff, dark green needles in pairs, and white buds at the shoot tips.',
    'slash-pine': 'Very long needles, 15 to 25 cm, in bundles of two or three.',
    pyracantha:
      'Alternate leaves with tiny teeth, thorny shoots, clusters of white flowers and orange or red berries.',
    'surinam-cherry':
      'Glossy opposite leaves with a strong scent when crushed and reddish new growth, and fruits with eight ribs.',
    'brazilian-raintree':
      'Twice-compound leaf of minute leaflets, a twisted trunk with mottled bark and white pompom flowers.',
    podocarpus:
      'Long, narrow, strap-like leaves arranged in a spiral, and fruits with a fleshy purple base below the seed.',
    portulacaria: 'Small, round, fleshy opposite leaves on reddish stems.',
    bougainvillea:
      'Alternate, plain-edged leaves, thorny shoots and, instead of petals, coloured bracts around small white flowers.',
    'crape-myrtle':
      'Opposite or nearly opposite plain-edged leaves, a smooth trunk that sheds its bark in flakes and crinkled flowers.',
    pomegranate:
      'Narrow, glossy leaves, opposite or in clusters, reddish new growth, spiny shoot tips and orange-red flowers.',
    'desert-rose':
      'Swollen trunk base, fleshy leaves clustered at the branch tips and toxic milky sap.',
    sageretia:
      'Small, glossy opposite leaves with very fine teeth, and bark that flakes off and leaves patches.',
    serissa:
      'Tiny, plain-edged opposite leaves, white star-shaped flowers and an unpleasant smell when roots or branches are cut.',
    tamarind:
      'Once-compound leaf with ten to twenty pairs of narrow leaflets that fold up at night, and brown pods.',
    'bald-cypress':
      'Soft, flat alternate needles on side shoots that drop in winter, and, near water, roots that rise from the ground as knees.',
    yew: 'Flat, dark green needles with soft tips, and fruits with a fleshy red cup. The plant is toxic.',
    hemlock:
      'Short, flat needles with two white lines underneath, in two rows, and tiny cones at the tips of the twigs.',
    zelkova:
      'Alternate, pointed leaves with even teeth all along the edge and straight, parallel veins.',
    'golden-dewdrop':
      'Opposite leaves, golden yellow on new shoots, sometimes toothed near the tip, branches that may carry spines, and clusters of small yellow fruits.',
    eugenia:
      'Tiny, opposite, glossy leaves with smooth edges that smell when crushed, and a dense canopy like a hedge.',
    'strawberry-guava':
      'Opposite, thick, smooth and very glossy leaves, pale bark that peels in plates, and small round yellow or red fruits.',
    crabapple:
      'Alternate, oval, toothed leaves, white or pink five-petalled flowers on short shoots, and tiny apples hanging in autumn.',
    cambui:
      'Opposite, small leaves with smooth edges, thin and densely ramified branches, white flowers with many stamens and round little fruits on the shoots.',
    uvaia:
      'Opposite, narrow, pointed leaves with smooth edges, smooth yellowish-grey bark that flakes in pale patches, and large yellow or orange fruits, 2 to 4 cm across.',
    guabiroba:
      'Opposite, large, glossy leaves with prominent yellow veins underneath that fall in winter, bark that peels in thin strips and round yellow fruits.',
    'eugenia-mattosii':
      'Opposite, small, oval, glossy dark green leaves, reddish new shoots, small fragrant white flowers and smooth little red fruits.',
    'ficus-cestrifolia':
      'Alternate, medium-sized leaves with smooth edges, white latex when cut and small round figs in the leaf axils.',
    'spiny-calliandra':
      'Stiff branches ending in a thorn, pale bark thick like cork, tiny leaflets that fall in the drought and white puffs that turn red as they fade.',
    umburana:
      'Twisted, thorny trunk, smooth bark peeling in curling sheets, green or orange, and compound leaves of 3 to 9 leaflets that smell of resin.',
    tatarena:
      'Twice-divided leaf with many minute leaflets, short thorns at the nodes, small white flower heads and broad pods curved in an arc.',
    mulungu:
      'Leaves of three large leaflets, velvety underneath, prickly branches and orange-red flowers on the leafless tree.',
    ombu: 'Large, simple, leathery leaves with a stalk that is reddish when young, a very broad trunk base and roots that snake over the ground.',
    feijoa:
      'Opposite, oval leaves, dark green above and white and felted beneath, flaking brown bark and flowers with red stamens.',
    espinillo:
      'Twice-compound leaf with tiny leaflets, pairs of thin thorns at every node and fragrant yellow puffs on still-bare branches.',
    'oriental-arborvitae':
      'Scale foliage on flat sprays that stand upright like vertical fans, and small, fleshy, bluish cones.',
    persimmon:
      'Alternate, smooth leaves with entire edges that fall in winter, small cream-coloured flowers and orange fruits with a green star-shaped calyx.',
    'willow-leaf-fig':
      "Alternate leaves, narrow and long like a willow's, with smooth edges, white latex when cut and thin aerial roots.",
    syzygium:
      'Opposite, glossy leaves with smooth edges, reddish new shoots, white powder-puff flowers full of stamens and fleshy fruits.',
    premna:
      'Opposite, dark green leaves, smooth-edged or finely toothed, with a strong, unpleasant smell when crushed, a pale, twisted trunk and small white flowers in clusters.',
    loropetalum:
      'Alternate, small, oval leaves, green or purplish and slightly rough, and clustered flowers with four long, thin, ribbon-like petals.',
    mango:
      'Alternate, large, long, leathery leaves with a resinous smell when crushed, reddish new shoots that come in flushes and branches in a ring at the tip of each flush.',
  },
  pairs: {
    'acerola|surinam-cherry':
      'Surinam cherry leaves smell strongly when crushed and its fruits have eight ribs; Barbados cherry leaves lack that scent and its fruits are smooth, with three faint lobes.',
    'flowering-cherry|japanese-apricot':
      'Japanese apricot flowers are fragrant and sit almost flat on the branch in late winter; cherry flowers hang on long stalks in clusters and come later.',
    'flowering-quince|japanese-apricot':
      'Flowering quince has thorns and ear-like stipules at the leaf base; Japanese apricot has no thorns and its leaf ends in a long tip.',
    'hackberry|mulberry':
      'Mulberry bleeds milky sap and often has lobed leaves; hackberry has no latex and its leaves are never lobed.',
    'brazilian-peppertree|orange-jasmine':
      'Brazilian peppertree smells peppery, has dull, sometimes toothed leaflets and tiny flowers; orange jasmine has smooth, very glossy leaflets and large, fragrant white flowers.',
    'boxwood|holly':
      'Japanese holly has alternate leaves with tiny teeth; boxwood has opposite leaves, in pairs, with smooth edges.',
    'birch|hornbeam':
      'Birch has diamond-shaped leaves and pale bark that peels in strips; hornbeam has oval, pleated leaves and smooth grey bark.',
    'boxwood|common-myrtle':
      'Myrtle has pointed leaves with oil dots and a strong scent when crushed; boxwood has rounded leaves without that scent.',
    'boxwood|privet':
      'Privet has thinner leaves and bears clusters of white flowers and black berries; boxwood has thick leaves, often notched at the tip, and almost invisible flowers.',
    'brazilian-raintree|calliandra':
      'Calliandra has large pompoms of long stamens and smooth bark; Brazilian raintree has even smaller leaflets, small white pompoms and a twisted trunk with mottled bark.',
    'camellia|gardenia':
      'Camellia has alternate leaves with toothed edges; gardenia has opposite leaves with smooth edges and deep veins.',
    'carmona|sageretia':
      'Fukien tea has rough alternate leaves with white dots; sageretia has smooth, glossy opposite leaves and bark that flakes off in patches.',
    'beech|hornbeam':
      'Hornbeam leaves have double teeth; beech leaves have plain or wavy edges, and the buds are long and pointed.',
    'cedar|larch':
      'Cedar stays green all year and has stiff needles; larch has soft, light green needles that drop in winter.',
    'hackberry|zelkova':
      'Zelkova has even teeth all along the edge and straight parallel veins; hackberry has three veins from the base and teeth only on the upper half.',
    'chinese-elm|hackberry':
      'Chinese elm has smaller leaves with parallel veins and bark that flakes off; hackberry has larger leaves with three veins at the base and smooth bark.',
    'rio-grande-cherry|surinam-cherry':
      'Surinam cherry has smaller, strongly scented leaves and ribbed fruits; Rio Grande cherry has smooth, oval fruits crowned by the sepals and drops its leaves in winter.',
    'ipe|schefflera':
      'Dwarf umbrella tree has alternate leaves with thick, glossy leaflets and aerial roots; ipê has opposite leaves and drops them all before flowering.',
    'cypress|hinoki':
      'Hinoki carries its foliage in flat fans with white Y-shaped marks underneath; cypress has sprigs pointing in all directions, without those marks.',
    'cypress|juniper':
      'Juniper often mixes scales with prickly needles and bears small, fleshy bluish berries; cypress has only scales and bears round woody cones.',
    'citrus|orange-jasmine':
      'Citrus has a single blade on each leaf stalk, often with thorns and a winged stalk; orange jasmine has a compound leaf of several leaflets and no thorns.',
    'cotoneaster|pyracantha':
      'Pyracantha has thorns and toothed leaf edges; cotoneaster has no thorns and its leaf edges are smooth.',
    'cryptomeria|juniper':
      'Japanese cedar has curved needles in a spiral that do not prick; juniper has needles in threes that prick, or scales.',
    'ficus-microcarpa|weeping-fig':
      'Weeping fig has thin leaves with a long tip and drooping branches; Chinese banyan has thicker leaves with a rounded tip and puts out more aerial roots.',
    'ficus-guaranitica|weeping-fig':
      'White fig has much larger, thicker leaves; weeping fig has thin leaves with a long tip on drooping branches.',
    'ficus-guaranitica|ficus-microcarpa':
      'White fig has much larger leaves and calls for a big bonsai; Chinese banyan has smaller, thick leaves and forms aerial roots easily.',
    'flamboyant|jacaranda':
      'Jacaranda has opposite leaves and blue-violet flowers; flamboyant has alternate leaves, red-orange flowers and long pods.',
    'flamboyant|leopard-tree':
      "Leopard tree has larger, fewer leaflets and a trunk mottled like a leopard's coat; flamboyant has masses of tiny leaflets and smooth grey bark.",
    'guava|jaboticaba':
      'Guava has large leaves with raised veins and fruits on the branches; jaboticaba has small, pointed leaves and fruits on the trunk.',
    'crape-myrtle|guava':
      'Both shed their bark in flakes, but guava has large, scented leaves with raised veins; crape myrtle has smaller, unscented leaves and crinkled flowers in clusters.',
    'jaboticaba|surinam-cherry':
      'Jaboticaba bears flowers and fruits straight on the trunk; Surinam cherry bears them on the shoots, and its leaves smell stronger when crushed.',
    'jade-plant|portulacaria':
      'Jade plant has larger, oval, grey-green leaves and a thick trunk; portulacaria has small round leaves on reddish stems.',
    'olive|privet':
      'Olive has narrow leaves, silvery underneath; privet has broader leaves, green on both sides.',
    'bald-cypress|dawn-redwood':
      'In dawn redwood the needles and side shoots come in opposite pairs; in bald cypress they alternate, one at a time.',
    'chinese-elm|zelkova':
      'Chinese elm has a smaller, thicker leaf with a lopsided base and bark that flakes off; zelkova has a thinner, more pointed leaf with a nearly even base and bolder teeth.',
    'brazilian-raintree|leopard-tree':
      'Both have mottled bark, but leopard tree has larger leaflets, yellow flowers and straight, hard pods; Brazilian raintree has minute leaflets, white pompoms and spiralled pods.',
    'hemlock|spruce':
      'Spruce has stiff, sharp needles all around the shoot; hemlock has soft, flat needles with two white lines underneath, in two rows.',
    'black-pine|japanese-white-pine':
      'Japanese white pine has short needles in bundles of five; Japanese black pine has long, stiff needles in pairs.',
    'black-pine|slash-pine':
      'Slash pine has much longer needles in bundles of two or three; Japanese black pine has shorter needles, always in pairs, and white buds.',
    'podocarpus|yew':
      'Podocarpus has long, strap-like leaves, 4 to 10 cm; yew has short needles, 1 to 3 cm.',
    'crape-myrtle|pomegranate':
      'Pomegranate has spiny shoot tips, narrow leaves and reddish new growth; crape myrtle has no thorns and a smooth trunk that sheds its bark.',
    'brazilian-raintree|tamarind':
      'Tamarind has a once-divided leaf with the leaflets right on the main stalk; Brazilian raintree has a twice-divided leaf with even smaller leaflets.',
    'hemlock|yew':
      'Hemlock has short needles with two white lines underneath and small cones; yew has longer needles without white lines, and red fruits.',
    'golden-dewdrop|privet':
      'Golden dewdrop has golden-yellow new shoots, sometimes toothed leaves and spiny branches; privet has green leaves with always smooth edges and no spines.',
    'guava|strawberry-guava':
      'Guava has large, dull leaves with prominent veins; strawberry guava has smaller, thick, smooth, very glossy leaves and smaller fruits.',
    'common-myrtle|eugenia':
      'Common myrtle has narrow, pointed leaves with a strong resinous smell and dark blue fruits; eugenia has slightly broader leaves with a mild smell and small reddish fruits.',
    'eugenia|surinam-cherry':
      'Surinam cherry has larger, strongly scented leaves and ribbed fruits; eugenia has much smaller leaves and smooth little fruits.',
    'crabapple|flowering-cherry':
      'Flowering cherry has long-stalked flowers in clusters and bark with horizontal bands; crab apple has flowers with five styles in the centre and bears tiny apples.',
    'crabapple|flowering-quince':
      'Flowering quince has spines, ear-like stipules at the leaf base and flowers almost stuck to the bare branch; crab apple has no spines and flowers with the new leaves.',
    'cambui|eugenia':
      'Eugenia has even smaller, glossy leaves in a dense hedge-like crown and reddish little fruits; cambuí has slightly larger leaves and round fruits borne among the leaves.',
    'cambui|jaboticaba':
      'Jaboticaba bears flowers and fruit straight on the trunk and thick branches and has bark that flakes in plates; cambuí bears flowers and fruit on the shoots, among the leaves.',
    'surinam-cherry|uvaia':
      'Surinam cherry has strongly scented leaves and small ribbed fruits; uvaia has narrower, lance-shaped leaves and smooth, yellow, much larger fruits.',
    'strawberry-guava|uvaia':
      'Strawberry guava has thick, broad, very glossy leaves; uvaia has thin, narrow, pointed leaves with fine hairs underneath.',
    'guabiroba|guava':
      'Guava keeps its matte, strongly veined leaves all year and sheds its bark in plates; guabiroba drops its glossy leaves in winter and sheds its bark in thin strips.',
    'guabiroba|strawberry-guava':
      'Strawberry guava has thick, glossy leaves that stay all year; guabiroba has larger, thinner leaves that fall in winter, and bark that peels in strips.',
    'eugenia|eugenia-mattosii':
      'Eugenia has even tinier leaves in a dense hedge-like crown; cereja-anã has slightly larger, dark green leaves with bright red new shoots and shiny red little fruits.',
    'eugenia-mattosii|surinam-cherry':
      'Surinam cherry has larger, strongly scented leaves and fruits with eight ribs; cereja-anã has smaller leaves and smooth little red fruits.',
    'ficus-cestrifolia|ficus-guaranitica':
      'Both are native figs and both may be called figueira-branca; check the species with the seller, because the difference in the leaf alone is subtle.',
    'ficus-cestrifolia|ficus-microcarpa':
      'Chinese banyan is Asian, with thick, glossy leaves, and is the most sold bonsai ficus; the small-leaf fig is native to southern Brazil and handles more cold.',
    'calliandra|spiny-calliandra':
      'Spiny calliandra has branches ending in a thorn, thick corky bark and drops its leaves in the drought; the nursery calliandra has no thorns, smooth bark and keeps its leaves all year.',
    'brazilian-raintree|tatarena':
      'The Brazilian raintree has mottled bark and pods coiled in a spiral; tatarena has a smooth trunk, more leaflet pairs on each leaf and broad pods that are only curved in an arc.',
    'feijoa|guava':
      'Guava has large, dull leaves with raised veins, green on both sides; feijoa has smaller leaves, white and felted beneath, and flowers with red stamens.',
    'espinillo|spiny-calliandra':
      'Espinillo has pairs of thin thorns at every node and yellow puffs; spiny calliandra has branches that end in a thorn, corky bark and white puffs that turn red.',
    'cypress|oriental-arborvitae':
      'Cypress has rounded shoots that spread in all directions; the oriental arborvitae has flat shoots in vertical fans.',
    'hinoki|oriental-arborvitae':
      'Hinoki has horizontal sprays with white Y-shaped marks underneath; the oriental arborvitae has upright sprays, green on both sides.',
    'juniper|oriental-arborvitae':
      'Juniper usually has prickly needles, at least on new shoots, and round blue berries; the oriental arborvitae has only soft scales on flat sprays.',
    'ficus-microcarpa|willow-leaf-fig':
      'Chinese banyan has oval, thick, glossy leaves; the willow leaf fig has thin, narrow, long leaves.',
    'weeping-fig|willow-leaf-fig':
      'Weeping fig has wider leaves with a drip tip, on drooping branches; the willow leaf fig has narrow, almost linear leaves.',
    'eugenia|syzygium':
      'The native eugenia has even tinier leaves in a hedge-like crown; the brush cherry (Syzygium) has slightly larger leaves, reddish shoots and powder-puff flowers. Foreign books call both of them eugenia.',
  },
};

export default identify;
