import {
  defaultLocale,
  localeCodes,
  locales,
  type Locale,
  type MessageKey,
  type RoutedPage,
} from './index';

export type Page = 'home' | RoutedPage;

/** Caminho de cada página fixa em cada idioma ('' = página inicial). */
export const pageSlugs = Object.fromEntries(
  (['home', ...Object.keys(locales.pt.routes)] as Page[]).map((page) => [
    page,
    Object.fromEntries(
      localeCodes.map((l) => [l, page === 'home' ? '' : locales[l].routes[page]]),
    ) as Record<Locale, string>,
  ]),
) as Record<Page, Record<Locale, string>>;

/** Páginas fixas cujo título e descrição vêm da coleção `pages` (key = nome da página). */
export const textPages = [
  'about',
  'zones',
  'problems',
  'display',
  'faq',
  // artes
  'arts',
  'suiseki',
  'kusamono',
  'kokedama',
] as const satisfies readonly Page[];
export type TextPage = (typeof textPages)[number];

export function isTextPage(page: Page): page is TextPage {
  return (textPages as readonly Page[]).includes(page);
}

/**
 * Páginas fixas cujo título vem dos textos de interface. Toda página fixa está aqui ou em
 * `textPages`: página nova que não entrar em nenhum dos dois quebra a checagem de tipos.
 * Usada pela rota única e pelas imagens de compartilhamento (src/pages/og).
 */
export const pageMessages: Record<Exclude<Page, TextPage>, { title: MessageKey }> = {
  home: { title: 'home.title' },
  path: { title: 'path.title' },
  references: { title: 'references.title' },
  species: { title: 'species.title' },
  glossary: { title: 'glossary.title' },
  styles: { title: 'styles.title' },
  sizes: { title: 'sizes.title' },
  calendar: { title: 'calendar.title' },
  search: { title: 'search.title' },
  start: { title: 'start.title' },
  places: { title: 'places.title' },
  identify: { title: 'identify.title' },
  projects: { title: 'projects.title' },
};

/** Prefixo do idioma: o português fica na raiz. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? '' : locale;
}

/** Junta prefixo e caminho em uma URL absoluta do site, terminada em "/". */
export function buildPath(locale: Locale, rest = ''): string {
  const joined = [localePrefix(locale), rest].filter(Boolean).join('/');
  return joined ? `/${joined}/` : '/';
}

export function pageUrl(locale: Locale, page: Page): string {
  return buildPath(locale, pageSlugs[page][locale]);
}

/** As lições ficam dentro da trilha: /trilha/<slug>/, /en/path/<slug>/ … */
export function lessonUrl(locale: Locale, slug: string): string {
  return buildPath(locale, `${pageSlugs.path[locale]}/${slug}`);
}

/** Fichas de espécie: /especies/<slug>/, /en/species/<slug>/ … */
export function speciesUrl(locale: Locale, slug: string): string {
  return buildPath(locale, `${pageSlugs.species[locale]}/${slug}`);
}

// projetos
/** Diários de projeto: /projetos/<slug>/, /en/projects/<slug>/ … */
export function projectUrl(locale: Locale, slug: string): string {
  return buildPath(locale, `${pageSlugs.projects[locale]}/${slug}`);
}
