import type { LocaleDefinition } from '../../types';

/** Texto de cada tarefa do calendário; zona, estação e fonte ficam em src/data/calendar.yaml. */
const calendar: LocaleDefinition['calendar'] = {
  'equatorial-spring-1':
    'Schedule repotting and heavy pruning for the rainy period, when the plant pushes strong growth; in the hotter, drier stretch, let it rest.',
  'equatorial-spring-2':
    'In weeks with less rain, check the pots every day; shallow ones may need watering more than once.',
  'equatorial-spring-3': 'Pinch new shoots often, because tropical species grow almost nonstop.',
  'equatorial-spring-4':
    'Inspect leaves and branches every week; scale insects and fungi appear easily in humid heat.',
  'equatorial-summer-1':
    'If the rains have reached your area, this is the best time for repotting and structural pruning.',
  'equatorial-summer-2':
    'Do not fertilize at the peak of the rainy season, because the fertilizer washes out of the pot.',
  'equatorial-summer-3': 'Avoid drastic pruning in the hottest months of the year.',
  'equatorial-summer-4':
    'Check drainage after storms; soil that stays waterlogged for days rots the roots.',
  'equatorial-summer-5':
    'Leave space between pots and keep them away from walls so air circulates and the foliage dries.',
  'equatorial-autumn-1': 'While the rains last, carry on with repotting and pruning.',
  'equatorial-autumn-2': 'Take cuttings and air layers, which root well in humid heat.',
  'equatorial-autumn-3':
    'Wire with care and check the wire every week, because with fast growth it scars the bark quickly.',
  'equatorial-autumn-4': 'Fertilize in small doses during the weeks with less rain.',
  'equatorial-autumn-5':
    'Remove fallen leaves and weeds from the pot so moisture and fungi do not build up.',
  'equatorial-winter-1':
    'In the less rainy period, water more and do not rely on air humidity; small pots dry out anyway.',
  'equatorial-winter-2':
    'Where the heat is intense, let the plant rest, with only light pruning and no repotting.',
  'equatorial-winter-3':
    'Fertilize lightly and at longer intervals while the tree keeps putting out new growth.',
  'equatorial-winter-4':
    'Give small pots and more sensitive species partial shade during the hottest hours.',
  'equatorial-winter-5':
    'Mist the foliage in the cool hours and look for spider mites under the leaves.',
  'semiarid-spring-1':
    'At the height of the dry season, water early in the morning and late in the afternoon, more than once a day if the pot dries out.',
  'semiarid-spring-2':
    'Provide partial shade in the hottest hours and choose light-colored pots, which heat up less than dark ones.',
  'semiarid-spring-3':
    'For small pots, cover the soil with sphagnum or set the pot inside a larger one to hold moisture.',
  'semiarid-spring-4':
    'Let the trees rest during the strong heat, with only pinching and light pruning and no repotting.',
  'semiarid-spring-5': 'Cut back on fertilizer while the plant is held back by the heat.',
  'semiarid-spring-6':
    'Mist the foliage in the cool hours and look for spider mites under the leaves, because dry air favors them.',
  'semiarid-summer-1':
    'When the rains arrive, take the chance to repot and prune hard, because the plant sprouts and recovers quickly.',
  'semiarid-summer-2': 'Resume fertilizing when new growth starts, in moderate, frequent doses.',
  'semiarid-summer-3':
    'Take cuttings and air layers during the wet period, when they root more easily.',
  'semiarid-summer-4':
    'Until the rains settle in, keep watering generously and keep partial shade in the hottest hours.',
  'semiarid-summer-5':
    'Inspect new shoots; caterpillars and aphids show up along with the new growth.',
  'semiarid-autumn-1':
    'Finish repotting while it is still raining; once the dry season comes, cut roots take a long time to recover.',
  'semiarid-autumn-2':
    'Wire and pinch the trees that grew during the rains, checking the wire every week.',
  'semiarid-autumn-3':
    'Do not fertilize on days of heavy rain, because the fertilizer washes out of the pot.',
  'semiarid-autumn-4':
    'As the rains taper off, step up watering again before the soil dries out completely.',
  'semiarid-winter-1':
    'In the dry season, check watering every day and do not be fooled by cooler nights; the days are still hot.',
  'semiarid-winter-2': 'Do only maintenance pruning and leave repotting for the next rains.',
  'semiarid-winter-3': 'Fertilize lightly, and only if the tree is putting out new growth.',
  'semiarid-winter-4': 'Shield recently worked trees and small pots from hot, dry wind.',
  'semiarid-winter-5':
    'Check for scale insects and spider mites, which multiply on plants weakened by drought.',
  'coastal-spring-1':
    'Start repotting tropical and subtropical species; in Southeast Brazil, the window runs from early September to mid-March.',
  'coastal-spring-2':
    'Resume fertilizing as new growth starts, in moderate doses at short intervals.',
  'coastal-spring-3':
    'Take cuttings and air layers; in most of Brazil, cuttings root from September to April.',
  'coastal-spring-4':
    'Pinch new shoots often, because in constant heat tropical species grow almost nonstop.',
  'coastal-spring-5':
    'Inspect leaves and branches every week; scale insects and fungi appear easily in humid heat.',
  'coastal-summer-1':
    'Water early in the morning or late in the afternoon, never under the midday sun.',
  'coastal-summer-2':
    'Shield cool-climate species such as maple and azalea from strong sun, which scorches their leaves.',
  'coastal-summer-3':
    'Repot tropical species such as jaboticaba, ficus and bougainvillea, which recover well in the heat.',
  'coastal-summer-4':
    'In early summer, defoliate only well-developed, vigorous trees, to renew the foliage or reduce leaf size.',
  'coastal-summer-5':
    'Leave space between pots for air to circulate, because with rain and heat fungi spread quickly.',
  'coastal-summer-6':
    'Right by the beach, shelter the trees from salty wind, which burns the leaf tips.',
  'coastal-autumn-1':
    'Wire tropical species such as bougainvillea, jaboticaba and ficus, now that growth is slowing down.',
  'coastal-autumn-2': 'Fertilize with less nitrogen and more phosphorus and potassium.',
  'coastal-autumn-3': 'Take hardwood cuttings in early autumn.',
  'coastal-autumn-4':
    'With no cold to trigger dormancy, tropical species keep growing; keep pinching and trimming long shoots.',
  'coastal-winter-1':
    'In Northeast Brazil, where the rains usually run from May to August, use this period for pruning and repotting.',
  'coastal-winter-2':
    'Where it rains hard at this time of year, do not fertilize during storms, because the fertilizer washes out of the pot.',
  'coastal-winter-3': 'With slower growth, wire: the wire takes longer to scar the bark.',
  'coastal-winter-4':
    'Fertilize moderately, without stopping, if the tree keeps putting out new growth.',
  'coastal-winter-5': 'On the Southeast coast, where winter is drier, do not neglect watering.',
  'highland-spring-1':
    'Repot temperate deciduous trees and mature fruit trees as soon as the buds swell, before the first leaves.',
  'highland-spring-2':
    'Open the repotting season for tropical and subtropical species, which runs from early September to mid-March.',
  'highland-spring-3':
    'Pay extra attention to watering in October and November, when the heat returns before the rains and trees are most often lost to dehydration.',
  'highland-spring-4':
    'Resume fertilizing as new growth starts; on flowering trees, stop while they are in bloom.',
  'highland-spring-5':
    'In late spring, take softwood tip cuttings and keep them in a shaded, humid spot.',
  'highland-spring-6': 'Avoid wiring now, because fast growth makes the wire scar the bark.',
  'highland-summer-1':
    'Repot any tropical trees still waiting; for them, the Brazilian summer is almost as good as autumn.',
  'highland-summer-2':
    'In early summer, defoliate only well-developed, vigorous trees, to renew the foliage or reduce leaf size.',
  'highland-summer-3': 'Take semi-hardwood cuttings in mid-January.',
  'highland-summer-4':
    'Pinch and trim long shoots often, because with rain and heat the tree grows very fast.',
  'highland-summer-5':
    'If a tree is wired, check it every week; during strong growth the wire can scar the bark within days.',
  'highland-summer-6':
    'On days of heavy rain, check that pots drain well, because standing water encourages fungi and rots roots.',
  'highland-autumn-1': 'Finish the last repotting of tropical species by mid-March.',
  'highland-autumn-2':
    'Fertilize with less nitrogen and more phosphorus and potassium, so the tree can store reserves.',
  'highland-autumn-3': 'Wire tropical species such as bougainvillea, jaboticaba and ficus.',
  'highland-autumn-4': 'Take hardwood cuttings in early autumn.',
  'highland-autumn-5':
    'Shelter newly repotted trees from the wind; in inland São Paulo state, it is windiest in late April and May.',
  'highland-winter-1':
    'Do not neglect watering, because the mild weather is deceptive and the dry air can kill a bonsai from thirst in midwinter.',
  'highland-winter-2': 'On the coldest days, water only in the morning.',
  'highland-winter-3':
    'To help maples go dormant, cut back on water without letting the root ball dry out.',
  'highland-winter-4':
    'Keep fertilizing moderately if the tree is still growing; if it has stopped, stop too.',
  'highland-winter-5':
    'Take advantage of slow growth to wire; the wire takes longer to scar the bark.',
  'highland-winter-6':
    'Mist the foliage in the cool hours and look for spider mites under the leaves, because dry air favors them.',
  'subtropical-spring-1':
    'Repot temperate species before the buds open, with moderate root pruning.',
  'subtropical-spring-2':
    'Start fertilizing when new growth appears; on freshly repotted trees, wait 60 to 90 days.',
  'subtropical-spring-3': 'Pinch shoot tips and remove water sprouts to keep the shape.',
  'subtropical-spring-4':
    'Take tip cuttings and air layers; sever the air layer while the plant is actively growing.',
  'subtropical-spring-5': 'Water more as it warms up, keeping the soil moist but not soggy.',
  'subtropical-spring-6': 'Avoid wiring now, because fast growth makes the wire scar the bark.',
  'subtropical-summer-1':
    'In the second half of January, defoliate only well-developed deciduous trees, to get smaller leaves or fresh foliage for autumn.',
  'subtropical-summer-2': 'Reduce fertilizing in midsummer, once the leaves have matured.',
  'subtropical-summer-3':
    'Water early in the morning or late in the afternoon, and give maples and azaleas afternoon shade.',
  'subtropical-summer-4': 'Take semi-hardwood cuttings in mid-January.',
  'subtropical-summer-5':
    'Take advantage of the loose bark for small touches to jin and shari, not to wire. Heavy deadwood work waits for winter, when the sap is slower.',
  'subtropical-summer-6':
    'Inspect the shoots every week; caterpillars, aphids and spider mites appear with the heat.',
  'subtropical-autumn-1':
    'Fertilize with less nitrogen and more phosphorus and potassium, so the tree stores reserves for winter.',
  'subtropical-autumn-2':
    'Wire now, because with slower growth the wire takes longer to scar the bark.',
  'subtropical-autumn-3': 'Take hardwood cuttings in early autumn.',
  'subtropical-autumn-4':
    'Repot citrus and flowering fruit trees such as plum and peach, but not tropical species, with the cold on its way.',
  'subtropical-autumn-5': 'Water less as the weather cools, without letting the soil dry out.',
  'subtropical-winter-1':
    'Bring tropical species under cover when it turns cold; Ficus benjamina dislikes temperatures below 16 °C and bougainvillea cannot take frost.',
  'subtropical-winter-2':
    'Keep temperate deciduous trees and conifers outdoors; they only need shelter below −5 °C.',
  'subtropical-winter-3':
    'On the coldest days, water only in the morning and only if the soil is drying out.',
  'subtropical-winter-4':
    'Stop fertilizing, or at least cut out nitrogen, while the tree is dormant.',
  'subtropical-winter-5':
    'Wire now, while the tree is resting; on deciduous trees, bend carefully on frosty days, when the wood is more brittle.',
  'subtropical-winter-6': 'At the end of winter, repot junipers and Japanese black pines.',
  'subtropical-spring-7':
    'Japanese black pine: in November, break back part of the strong candles (metsumi) and let the weak ones grow. Do not do it on a freshly repotted tree or on a branch you want to thicken.',
  'subtropical-spring-8':
    'Air-layer from October to December, once the new leaves are fully open. Sever when roots show in the bag and the new leaves have hardened.',
  'subtropical-spring-9': 'Graft evergreens in late spring, in November, as the heat approaches.',
  'subtropical-summer-7':
    "Strong, well-fed Japanese black pine: do the mekiri, cutting off the whole year's shoot. Large trees in December, small ones up to February; never in the year of repotting.",
  'subtropical-summer-8':
    "Satsuki: right after flowering, remove spent flowers with their stalks, then prune, wire and repot. Pruning later removes next year's buds.",
  'subtropical-autumn-6':
    'Japanese black pine: about a month after mekiri, keep two shoots at each point (mekaki) and thin the needles, more in the strong areas, starting from the bottom.',
  'subtropical-winter-7':
    'Japanese black pine: remove old needles, wire and prune thick branches, always leaving a stub.',
  'subtropical-winter-8':
    'In late winter, in August, graft deciduous trees as the buds begin to swell.',
  'highland-spring-7':
    'Japanese black pine: in November, break back part of the strong candles (metsumi) and let the weak ones grow. Do not do it on a freshly repotted tree or on a branch you want to thicken.',
  'highland-spring-8':
    'Air-layer from October to December, once the new leaves are fully open. Sever when roots show in the bag and the new leaves have hardened.',
  'highland-spring-9': 'Graft evergreens in late spring, in November, as the heat approaches.',
  'highland-summer-7':
    "Strong, well-fed Japanese black pine: do the mekiri, cutting off the whole year's shoot. Large trees in December, small ones up to February; never in the year of repotting.",
  'highland-summer-8':
    "Satsuki: right after flowering, remove spent flowers with their stalks, then prune, wire and repot. Pruning later removes next year's buds.",
  'highland-autumn-6':
    'Japanese black pine: about a month after mekiri, keep two shoots at each point (mekaki) and thin the needles, more in the strong areas, starting from the bottom.',
  'highland-winter-7':
    'In late winter, in August, graft deciduous trees as the buds begin to swell.',
  'coastal-spring-6':
    'Graft when the plant resumes strong growth, at the start of the rains, and avoid the hottest, driest period.',
  'equatorial-summer-6':
    'Graft when the plant resumes strong growth, at the start of the rains, and avoid the hottest, driest period.',
  'semiarid-summer-6':
    'Graft when the plant resumes strong growth, at the start of the rains, and avoid the hottest, driest period.',
  'highland-winter-8':
    "In August, with the buds swelling, do the structural pruning of deciduous and broadleaf trees. Also remove the conifer branches you don't need, while the tree is still dormant, leaving a small stub.",
  'subtropical-winter-9':
    "In August, with the buds swelling, do the structural pruning of deciduous and broadleaf trees. Also remove the conifer branches you don't need, while the tree is still dormant, leaving a small stub.",
  'highland-spring-10':
    'In September and October, with the tree already budding, make any drastic cut on conifers and other evergreens, always leaving foliage on every branch.',
  'subtropical-spring-10':
    'In September and October, with the tree already budding, make any drastic cut on conifers and other evergreens, always leaving foliage on every branch.',
  'coastal-spring-7':
    'Do the structural pruning at the start of the strongest growth period, while the tree is budding well.',
  'highland-winter-9':
    'Juniper: in August and early September, as the buds swell, do the structural wiring and the repotting, and clean the branches while you wire.',
  'subtropical-winter-10':
    'Juniper: in August and early September, as the buds swell, do the structural wiring and the repotting, and clean the branches while you wire. Spring comes later here: go by the buds.',
  'highland-spring-11':
    'Juniper: from October to March, pinch whatever grows past the outline of the canopy.',
  'subtropical-spring-11':
    'Juniper: from October to March, pinch whatever grows past the outline of the canopy.',
  'highland-summer-9':
    'Juniper: at the end of summer, do the second cleaning of the year, removing shoots that grow downward and those that grow straight up.',
  'subtropical-summer-9':
    'Juniper: at the end of summer, do the second cleaning of the year, removing shoots that grow downward and those that grow straight up.',
  'coastal-winter-6':
    'Juniper: repot in the mildest season, between May and July, and do the paper test often, because dry weather favours mites.',
  'highland-spring-12':
    'Flowering trees: do the main pruning right after flowering, and not after midsummer; those that flower on old wood are not pruned in winter.',
  'subtropical-spring-12':
    'Flowering trees: do the main pruning right after flowering, and not after midsummer; those that flower on old wood are not pruned in winter.',
  'highland-summer-10':
    'Fruiting trees: once the fruit has set, thin it: at most one fruit per branch, on the strongest branches.',
  'subtropical-summer-10':
    'Fruiting trees: once the fruit has set, thin it: at most one fruit per branch, on the strongest branches.',
  'equatorial-spring-5':
    'Tropical flowering trees can bloom in more than one flush a year: prune after each main flowering and keep the fertiliser low in nitrogen.',
  'coastal-spring-8':
    'Tropical flowering trees can bloom in more than one flush a year: prune after each main flowering and keep the fertiliser low in nitrogen.',
  'semiarid-summer-7':
    'Flowering trees: prune after each main flowering and, during flowering and fruiting, never let them go short of water.',
  'highland-winter-10':
    'Collecting (yamadori): from August to October, as soon as the buds swell, avoiding the frost weeks. Never in summer.',
  'subtropical-winter-11':
    'Collecting (yamadori): from August to October, as soon as the buds swell, avoiding the frost weeks. Never in summer.',
  'equatorial-summer-7':
    'Collecting (yamadori): at the start of the rainy season, when the plant resumes growth; never in the hottest, driest period.',
  'semiarid-summer-8':
    'Collecting (yamadori): only at the start of the rains, with everything prepared beforehand, because the window is short; never in the dry heat.',
  'coastal-spring-9':
    'Collecting (yamadori): at the start of the rainy season in your region, when the plant resumes growth; never in the hottest, driest period.',
  'highland-spring-13':
    'Trunk chop: the first cut on a thick trunk is made in spring, before budding, at an angle and just above a pair of buds.',
  'subtropical-spring-13':
    'Trunk chop: the first cut on a thick trunk is made in spring, before budding, at an angle and just above a pair of buds.',
  'highland-summer-11':
    'At the end of summer, in February, cut back the leader that grew freely to thicken the trunk, leaving a shoot to carry on the taper.',
  'subtropical-summer-11':
    'At the end of summer, in February, cut back the leader that grew freely to thicken the trunk, leaving a shoot to carry on the taper.',
};

export default calendar;
