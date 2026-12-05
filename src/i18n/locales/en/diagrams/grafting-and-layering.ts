import type { DiagramTexts } from '../../../types';

export default {
  approach: {
    title: 'Approach graft, side view and cross-section',
    desc: 'The branch of a potted seedling runs in a shallow groove in the trunk, in the same direction as the trunk, and is tied with tape. In the cross-section, the cambium of the branch touches the cambium of the trunk with no gap.',
    legend: [
      'Shallow groove in the trunk, down to the cambium',
      'Branch of the donor seedling, bark scraped where it lies in the groove',
      'Cross-section: branch cambium against trunk cambium',
      'Trunk and branch growing in the same direction',
      'Grafting tape wrapped tight',
      'Separation cut, only once the graft has taken',
    ],
  },
  'side-graft': {
    title: 'Side graft in three stages',
    desc: 'First, a slanting cut in the trunk makes a flap still attached at the bottom. Then the scion gets an uneven V cut. Finally it goes between the trunk and the flap, long face against the trunk, and is tied.',
    legend: [
      'Cut of about 1.5 cm, slanting toward the core',
      'Flap of bark and wood, still attached at the bottom',
      'Long face of the scion: against the trunk',
      'Short face: on the flap side',
      'Tape wrapped tight over everything',
    ],
  },
  cleft: {
    title: 'Cleft graft (top graft)',
    desc: 'Side view: the trunk cut flat, with a split in the top and the wedge-shaped scion set at the edge. Top view: the scion at the end of the split, its cambium against the trunk cambium.',
    legend: [
      'Trunk cut flat',
      'Split in the middle of the top',
      'Scion cut to a wedge',
      'Scion bark lined up with the trunk bark',
      'Top view: the scion sits at the edge, cambium to cambium',
    ],
  },
  thread: {
    title: 'Thread graft',
    desc: 'A long shoot from the same tree is passed through a hole drilled across the trunk and comes out on the other side, where the new branch is wanted. In cross-section, the shallow tunnel, with wedges and sealant at both openings.',
    legend: [
      'Long shoot from the same tree, leafless where it enters',
      'Tunnel drilled with a bit slightly wider than the shoot',
      'The exit sets the position and angle of the new branch',
      'Wedge and sealing paste at both openings',
      'Cut at the entrance once the outside part grows thicker',
    ],
  },
  'root-graft': {
    title: 'Root graft for the nebari',
    desc: 'A seedling planted beside the rootless side goes through a shallow, slanting hole in the trunk base. Once it takes, the top of the seedling is cut off and the stretch between the trunk and the soil becomes a surface root.',
    legend: [
      'Seedling about two years old, rooted in the soil',
      'Shallow, slanting hole in the trunk base',
      'Top of the seedling: remove only after at least two years',
      'Stretch between the trunk and the soil: becomes the new root',
      'Roots the trunk already had: the new one completes the spread',
    ],
  },
  'double-cut': {
    title: 'Changing juniper foliage',
    desc: 'A juniper with fine foliage, in its own pot tied to the trunk, gives a branch that goes into a deep cut in the trunk with poor foliage. In cross-section, the scion with two opposite cuts touches cambium at three points.',
    legend: [
      'Donor juniper in its own pot, tied to the trunk',
      'Deep cut in the trunk that will receive the new foliage',
      'Scion with two opposite cuts, leafless at the base',
      'Cross-section: three points of cambium contact',
      'Two months later: cut halfway through the branch, below the union',
      'Separation from the donor, months later',
    ],
  },
} satisfies DiagramTexts;
