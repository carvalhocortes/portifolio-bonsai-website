import type { DiagramTexts } from '../../../types';

export default {
  'ring-position': {
    title: 'Where the ring goes and how wide it is',
    desc: 'Trunk with an air-layer ring: the top edge of the ring matches the future base of the trunk, it is ragged, and the bare band is about one and a half times the trunk diameter.',
    legend: [
      'Future trunk base: the ring starts just below it',
      'Ragged top edge: the roots grow from it',
      'Band width: about 1.5 times the diameter',
      'Bare wood, no bark and no cambium',
      'Trunk diameter at the layering point',
    ],
  },
  'ring-vs-tourniquet': {
    title: 'Ring or tourniquet',
    desc: 'On the left, the ring: a band of bark removed, with roots growing from its top edge. On the right, the tourniquet: a tightly twisted wire, with a swelling just above it where the roots emerge.',
    legend: [
      'Ring: bark and cambium removed down to the wood',
      'Roots grow from the top edge of the ring',
      'Tourniquet: thick wire twisted tight, bark left uncut',
      'Swelling just above the wire, where the roots grow',
      'Cut to separate: just below the roots with a ring; at the wire line with a tourniquet',
    ],
  },
  'split-pot': {
    title: 'Air layer in a split pot',
    desc: 'Cross-section of an air layer made with a plastic pot split in half and closed around the trunk, filled with sphagnum, with the ring in the lower half and the pot tied to the trunk.',
    legend: [
      'Plastic pot split in half and closed around the trunk',
      'Moist sphagnum filling the pot',
      'Ring in the lower half: the roots grow up through the moss',
      'Holes in the bottom so water drains',
      'String or wire holding the pot to the trunk',
    ],
  },
} satisfies DiagramTexts;
