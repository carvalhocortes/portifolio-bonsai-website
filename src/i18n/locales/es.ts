import type { LocaleDefinition } from '../types';

/** Espanhol. Precisa ter exatamente as mesmas chaves e rotas do português. */
const es: LocaleDefinition = {
  htmlLang: 'es',
  name: 'Español',
  /** Caminho das páginas fixas neste idioma (a página inicial é sempre a raiz do idioma). */
  routes: { path: 'ruta', references: 'referencias', about: 'acerca-de' },
  messages: {
    'site.name': 'Nebari Brasil',
    'site.tagline': 'Bonsái de principiante a avanzado, escrito desde Brasil',
    'site.description':
      'Guía de bonsái escrita en Brasil: paso a paso de principiante a avanzado, técnicas y especies, con fuentes citadas.',
    'nav.home': 'Inicio',
    'nav.path': 'Ruta',
    'nav.references': 'Referencias',
    'nav.about': 'Acerca de',
    'nav.language': 'Idioma',
    'nav.skip': 'Saltar al contenido',
    'home.cta': 'Empieza la ruta',
    'home.title': 'El bonsái empieza por la raíz',
    'home.text':
      'Nebari es la raíz visible en la base del tronco: el fundamento del árbol. Aquí aprendes bonsái desde la primera maceta hasta las técnicas avanzadas, con consejos pensados para las estaciones y los climas de Brasil.',
    'home.levels': 'Tres niveles, una ruta',
    'level.beginner': 'Principiante',
    'level.intermediate': 'Intermedio',
    'level.advanced': 'Avanzado',
    'level.beginner.text': 'Primer árbol, riego, luz, sustrato, poda y alambrado básicos.',
    'level.intermediate.text': 'Del vivero al prebonsái, ramificación, estilos, bosques y macetas.',
    'level.advanced.text': 'Madera muerta, recolección responsable, pinos, diseño y exposición.',
    'path.title': 'Ruta de aprendizaje',
    'path.intro':
      'Las lecciones están en orden: cada una parte de lo que enseñó la anterior. Se añaden nuevas poco a poco.',
    'path.comingSoon': 'Próximamente',
    'path.minutes': 'min de lectura',
    'path.lesson': 'Lección',
    'notice.title': 'Pensado para Brasil',
    'notice.text':
      'Estos consejos están pensados para el clima de Brasil y las estaciones del hemisferio sur. Si vives en el hemisferio norte, desplaza cada estación seis meses (la primavera brasileña va de septiembre a noviembre). Clima, altitud y microclima lo cambian todo: adapta a tu región y observa tu árbol.',
    'references.title': 'Referencias',
    'references.intro':
      'Obras consultadas para escribir el sitio. Los textos son nuestros: cuando una idea viene de una obra, se cita donde aparece. Ninguna obra se ofrece para descargar.',
    'references.citedIn': 'Citada en',
    'references.page': 'p.',
    'quote.translation': 'Traducción nuestra',
    'figure.source': 'Fuente',
    'zone.appliesTo': 'Vale para',
    'zone.equatorial': 'Ecuatorial húmeda',
    'zone.semiarid': 'Tropical semiárida',
    'zone.coastal': 'Tropical costera',
    'zone.highland': 'Tropical de altura / Cerrado',
    'zone.subtropical': 'Subtropical',
    'translation.pending':
      'Esta página aún no está traducida al español. Estás leyendo el original en portugués.',
    'comments.title': 'Comentarios y dudas',
    'footer.madeBy': 'Un proyecto de',
    'footer.sourceCode': 'Código en GitHub',
    'footer.rights':
      'Textos del sitio bajo CC BY-NC-SA 4.0. Las imágenes de obras citadas pertenecen a sus autores y editoriales.',
    'notFound.title': 'Página no encontrada',
    'notFound.text': 'Esta rama fue podada. Vuelve al inicio y sigue la ruta.',
  },
};

export default es;
