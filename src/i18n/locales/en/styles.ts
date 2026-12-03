import type { LocaleDefinition } from '../../types';

/** Nome e descrição de cada estilo (chaves de src/lib/styles.ts).
 * Grafia japonesa e referências ficam em src/data/styles.yaml. */
const styles: LocaleDefinition['styles'] = {
  chokkan: {
    name: 'Formal upright',
    description:
      'The trunk is straight and vertical, tapering evenly from base to apex, with alternating branches that get shorter and closer together as they rise, plus a back branch that gives depth. In nature, this is the tree that grew in the open, with no strong wind or competition for light, like many pines and cypresses. It suits conifers such as pines and junipers; fruit trees and species with a naturally irregular crown look forced in it. It seems like the easiest style, but it demands near-perfect symmetry and taper, and the most common mistake is a trunk that does not taper and ends up looking like a lamp post.',
  },
  moyogi: {
    name: 'Informal upright',
    description:
      'The trunk is upright overall but has curves, and the apex comes back over the base, leaning slightly toward the viewer. It is the shape of most trees in parks, streets and fields, bent by wind, shade and competition for light. It suits almost every species; Morales considers it the most natural style for tropical trees, and Noronha recommends it for beginners. A common mistake is letting branches grow from the inside of the curves, or having curves that point at the viewer; branches should come from the outside of each curve, and the curves should run to the sides.',
  },
  shakan: {
    name: 'Slanting',
    description:
      'The trunk, straight or gently curved, leans up to about 45° from vertical, starting at one side of the pot and heading toward the other. It depicts a tree pushed by the wind or reaching for light out of the shade, yet still firmly anchored in the ground. Almost any species can be trained this way. The most common mistake is a tree that looks about to fall over; strong roots on the side opposite the lean and a branch that counterbalances the weight give the sense of stability the style calls for.',
  },
  fukinagashi: {
    name: 'Windswept',
    description:
      'The trunk leans and every branch points the same way, as if a steady wind were blowing over the tree. It imitates trees on clifftops, open fields and rocky shores, where strong winds blow almost all year. Noronha sees it as a version of the slanting style without the branches that grow against the lean, and conifers and species with flexible branches look convincing in it. The most common mistake is making just a tree with branches on one side; the effect of the wind has to show in everything, starting at the base of the trunk.',
  },
  bunjin: {
    name: 'Literati',
    description:
      'The trunk is thin, long and full of movement, with a little foliage concentrated at the top and almost no branches below. It draws on old pines that have shed their lower branches and on the slender trees in the paintings of Chinese scholars, which give the style its name; Noronha calls it the minimalist style. It suits conifers and rugged deciduous trees, and small round pots balance the sparse crown. The most common mistake is letting the crown fill out, because dense foliage pads destroy the lightness that defines the style.',
  },
  hokidachi: {
    name: 'Broom',
    description:
      'A straight trunk with no curves, from which the branches emerge at about the same height and keep forking into ever finer twigs until they form a domed crown, like an upturned broom. It comes from the natural habit of the zelkova and other fine-twigged deciduous trees such as elms and maples, and Chaddad suggests Brazilian options such as jequitibá-rosa (Cariniana legalis), ipê (Handroanthus), jaboticaba and uvaia. The simple, perfect crown has a quiet beauty that newcomers sometimes find dull. The most common mistake is rushing it, because the transition from trunk to fine twigs must be gradual, and wire is usually avoided so it does not scar the trunk.',
  },
  'han-kengai': {
    name: 'Semi-cascade',
    description:
      'The trunk grows sideways, almost horizontally, and drops below the rim of the pot without going past its base. It depicts trees on banks, cliff faces and riversides, bent by their own weight and by the search for light. Most species work, except those with strongly upright growth, such as ginkgo and cryptomeria. The most common mistake is confusing it with the cascade, because once the tip goes below the base of the pot the style is kengai.',
  },
  kengai: {
    name: 'Cascade',
    description:
      'Most of the tree hangs downward, with the tip below the base of the pot, which is tall and equal-sided. It recalls trees clinging to cliffs, bent by snow, wind and rockfalls. Junipers, especially creeping ones, and other small-leaved species with flexible branches are the best choices. It is one of the hardest styles, because the plant tends to grow upward and weaken the hanging part; the top and upper branches must be held back so that vigor reaches the tip.',
  },
  sokan: {
    name: 'Twin trunk',
    description:
      'Two trunks rising from the same base, one clearly taller and thicker than the other, a form also called father and son. It is common in nature when a shoot or low branch develops into a second trunk. Almost any species works. The most common mistakes are trunks of the same size, which look like a slingshot, and a fork that is too high; the smaller trunk should sit slightly behind or in front of the larger one, with the fork at soil level.',
  },
  kabudachi: {
    name: 'Clump',
    description:
      'Several trunks, usually an odd number, growing from the same roots or from a short stump. In nature it appears when a cut or broken tree resprouts from the base, and Noronha recommends it for thick-trunked nursery stock, because it gives good results quickly. Since all the trunks share the same roots, they do not compete for water and fertilizer as separate trees in a forest do. The most common mistake is making trunks of the same thickness and height, or trunks that cross; they should vary in size, share a similar movement and not hide one another.',
  },
  'yose-ue': {
    name: 'Forest',
    description:
      'Several separate trees, preferably of one species and in odd numbers, planted together in a shallow tray to represent a woodland; Noronha calls sets of up to nine a group planting and larger ones a forest. The tallest, thickest tree sits near the center, the smaller ones go toward the back and the edges, and the gaps between them are never equal. Small-leaved species look more convincing, and trees that are weak on their own can work well in a group. The most common mistake is planting in a row or at equal distances; seen from the front, no three trunks should line up and no trunk should hide another.',
  },
  ikadabuki: {
    name: 'Raft',
    description:
      'A tree laid on its side whose branches become the trunks of a small grove, joined by the old trunk, which is buried or partly exposed; when that horizontal trunk is sinuous, the style is called netsuranari. It imitates a tree that fell and kept growing, rooting wherever it touched the ground. It is a good use for material with branches on one side only, and species that root and resprout easily are the simplest to work with. The most common mistake is leaving the trunks lined up like a fence; bringing some branches forward or back before training them upward breaks that line.',
  },
  ishitsuki: {
    name: 'Rock planting',
    description:
      'The tree grows clinging to a rock that takes the place of the pot, with its roots in cracks and hollows and no other soil to reach; the rock is usually set in a shallow tray of sand or water. It depicts trees on rocky slopes and mountains, and species with strong roots that look natural on stone are the best choices. When the roots wrap over the rock and reach down into the soil of a pot, the style is called sekijoju (root over rock), which is easier to keep. With so little soil, the plant dries out very fast in hot climates, and Noronha considers it unsuitable for beginners.',
  },
  neagari: {
    name: 'Exposed root',
    description:
      'Thick roots are exposed above the soil and lift the trunk like legs. It imitates trees on eroded banks or in mangroves, where the soil was washed away and the roots kept holding the tree up. Ficus, jequitibá (Cariniana), silk floss tree (Ceiba) and schefflera are among the species that form exposed roots most easily. Exposure should be gradual, removing a little soil each year; uncovering everything at once or leaving a crown too heavy for the roots are the most common mistakes.',
  },
};

export default styles;
