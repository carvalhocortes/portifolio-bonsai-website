import type { LocaleDefinition } from '../types';

/** Inglês. Precisa ter exatamente as mesmas chaves e rotas do português. */
const en: LocaleDefinition = {
  htmlLang: 'en',
  name: 'English',
  /** Caminho das páginas fixas neste idioma (a página inicial é sempre a raiz do idioma). */
  routes: {
    path: 'path',
    references: 'references',
    about: 'about',
    species: 'species',
    glossary: 'glossary',
    zones: 'zones',
  },
  messages: {
    'site.name': 'Nebari Brasil',
    'site.tagline': 'Bonsai from beginner to advanced, written from Brazil',
    'site.description':
      'A bonsai guide written in Brazil: step by step from beginner to advanced, techniques and species, with cited sources.',
    'nav.home': 'Home',
    'nav.path': 'Learning path',
    'nav.references': 'References',
    'nav.about': 'About',
    'nav.language': 'Language',
    'nav.skip': 'Skip to content',
    'home.cta': 'Start the learning path',
    'home.title': 'Bonsai starts at the roots',
    'home.text':
      'Nebari is the root flare at the base of the trunk: the foundation of the tree. Here you learn bonsai from your first pot to advanced techniques, with advice written for Brazilian seasons and climates.',
    'home.levels': 'Three levels, one path',
    'level.beginner': 'Beginner',
    'level.intermediate': 'Intermediate',
    'level.advanced': 'Advanced',
    'level.beginner.text': 'First tree, watering, light, soil, basic pruning and wiring.',
    'level.intermediate.text':
      'From nursery stock to pre-bonsai, ramification, styles, forests and pots.',
    'level.advanced.text': 'Deadwood, responsible collecting, pines, design and display.',
    'path.title': 'Learning path',
    'path.intro':
      'Lessons are in order: each one builds on the previous. New lessons are added over time.',
    'path.comingSoon': 'Coming soon',
    'path.minutes': 'min read',
    'path.lesson': 'Lesson',
    'notice.title': 'Written for Brazil',
    'notice.text':
      'This advice was written for the Brazilian climate and Southern Hemisphere seasons. If you live in the Northern Hemisphere, shift every season by six months (Brazilian spring is September to November). Climate, altitude and microclimate change everything: adapt to where you live and watch your tree.',
    'references.title': 'References',
    'references.intro':
      'Works consulted to write this site. The texts are our own: when an idea comes from a work, it is cited where it appears. No work is offered for download.',
    'references.citedIn': 'Cited in',
    'references.page': 'p.',
    'quote.translation': 'Our translation',
    'figure.source': 'Source',
    'zone.appliesTo': 'Applies to',
    'zone.equatorial': 'Humid equatorial',
    'zone.semiarid': 'Semi-arid tropical',
    'zone.coastal': 'Coastal tropical',
    'zone.highland': 'Highland tropical / Cerrado',
    'zone.subtropical': 'Subtropical',
    'translation.pending':
      'This page has not been translated into English yet. You are reading the Portuguese original.',
    'comments.title': 'Comments and questions',
    'footer.madeBy': 'A project by',
    'footer.sourceCode': 'Source on GitHub',
    'footer.rights':
      'Site text under CC BY-NC-SA 4.0. Images from cited works belong to their authors and publishers.',
    'notFound.title': 'Page not found',
    'notFound.text': 'This branch has been pruned. Go back home and follow the path.',
    'nav.species': 'Species',
    'nav.glossary': 'Glossary',
    'notice.findZone': 'Which climate zone am I in?',
    'species.title': 'Species',
    'species.intro':
      'Care sheets for the species most grown in Brazil, native and exotic. Each sheet shows which climate zones suit the species.',
    'species.filterZone': 'My zone',
    'species.allZones': 'All zones',
    'species.nativeOnly': 'Brazilian natives only',
    'species.origin': 'Origin',
    'species.native': 'Native to Brazil',
    'species.exotic': 'Exotic',
    'species.empty': 'No species match these filters.',
    'species.family': 'Family',
    'species.synonyms': 'Synonyms',
    'species.light': 'Light',
    'species.difficulty': 'Difficulty',
    'species.zonesGood': 'Thrives',
    'species.zonesCareful': 'With care',
    'species.zonesPoor': 'Not recommended',
    'difficulty.easy': 'Easy',
    'difficulty.medium': 'Medium',
    'difficulty.hard': 'Hard',
    'light.fullSun': 'Full sun',
    'light.sunOrPartialShade': 'Sun or partial shade',
    'light.partialShade': 'Partial shade',
    'glossary.title': 'Glossary',
    'glossary.intro':
      'Japanese and botanical terms used on this site, with their equivalents in each language.',
    'glossary.japanese': 'Japanese',
  },
};

export default en;
