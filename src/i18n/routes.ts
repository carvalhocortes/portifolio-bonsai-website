import { defaultLocale, localeCodes, locales, type Locale, type RoutedPage } from './index';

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

// inspiracao
/** Galeria de inspiração de uma espécie: /inspiracao/<slug-da-ficha>/, /en/inspiration/<slug>/ … */
export function inspirationUrl(locale: Locale, slug: string): string {
  return buildPath(locale, `${pageSlugs.inspiration[locale]}/${slug}`);
}

// projetos
/** Diários de projeto: /projetos/<slug>/, /en/projects/<slug>/ … */
export function projectUrl(locale: Locale, slug: string): string {
  return buildPath(locale, `${pageSlugs.projects[locale]}/${slug}`);
}
