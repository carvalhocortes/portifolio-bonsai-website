import type { DiagramTexts } from '../../../types';

export default {
  'four-types': {
    title: 'The four kinds of deadwood',
    desc: 'Four trunks side by side. Live bark is filled in; deadwood is a pale outline with grain: a dead apex and branch (jin), a bark-free strip on the trunk that stops short of the soil (shari), a split and hollowed trunk (sabamiki) and a rounded hollow (uro).',
    legend: [
      'Jin: a dead branch or apex, stripped of bark',
      'Shari: a strip of trunk without bark, ending above the soil',
      'Sabamiki: a trunk split open and hollowed out',
      'Uro: a rounded hollow where a branch fell and the wood rotted',
    ],
  },
  'live-vein': {
    title: 'Live vein: every branch linked to the roots',
    desc: 'A juniper trunk that is almost all deadwood, with three strips of live bark. Each one starts at the base of a branch or the apex and runs down to the roots; the apex vein twists around the trunk and passes behind it.',
    legend: [
      'Vein of the low branch: runs down to the roots on the same side',
      'Vein of the apex: twists around the trunk; the dashed stretch passes behind',
      'Vein of the high branch',
      'Vein width: at least as wide as the base of the branch it feeds',
      'Band of live bark at the base: the shari stops above the soil',
    ],
  },
  'shari-widening': {
    title: 'Widening the shari over the years',
    desc: 'The same trunk in cross-section, three times: first with a narrow strip of exposed wood, then with a wider strip, and finally the mature shari, still with live bark around more than half the trunk and thickened edges.',
    legend: [
      'First opening: a narrow strip',
      'One or two years later, with the tree strong: the strip is widened a little',
      'Mature shari: live bark still covers more than half the way around the trunk',
      'Edge of the live vein (callus), thickening and rolling over the wood',
    ],
  },
  'jin-tip-first': {
    title: 'Jin thinned from the tip',
    desc: 'A jin that leaves the trunk thick at the base and tapers gradually to an irregular point of torn fibres.',
  },
  'jin-pencil': {
    title: 'Jin thinned at the base',
    desc: 'A jin whose base has been whittled as thin as the tip, which ends smooth and conical, like a sharpened pencil.',
  },
} satisfies DiagramTexts;
