import type { DiagramTexts } from '../../../types';

export default {
  decision: {
    title: 'How to choose your first species',
    desc: 'Decision tree. The first question is whether the outdoor spot gets four or more hours of direct sun; if not, the way out is a ficus and rethinking the spot. If so, the second question is the climate zone, which leads to four lists of species.',
    legend: [
      'Does the outdoor spot get 4 or more hours of direct sun?',
      'No: a ficus, near a bright window and taken out into the sun now and then; and rethink the spot',
      'Yes: what is your zone?',
      'Hot all year (equatorial, coastal): ficus, carmona, serissa, bougainvillea, Surinam cherry, jaboticaba',
      'Semi-arid: bougainvillea and ficus; native trees in partial shade',
      'Highlands: almost all of them, including Chinese elm and juniper',
      'South (subtropical): Chinese elm and juniper; tropical trees sheltered from the cold',
    ],
  },
} satisfies DiagramTexts;
