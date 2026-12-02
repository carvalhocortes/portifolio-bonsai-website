import { getCollection, type CollectionEntry } from 'astro:content';
import { levels } from '../content.config';
import { localeCodes, type Locale } from '../i18n';

/** "pt/o-que-e-bonsai" → { locale: 'pt', slug: 'o-que-e-bonsai' } */
export function splitId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  if (!localeCodes.includes(locale as Locale)) {
    throw new Error(`Conteúdo fora de uma pasta de idioma: "${id}"`);
  }
  return { locale: locale as Locale, slug: rest.join('/') };
}

export type Lesson = CollectionEntry<'lessons'>;
export type ContentPage = CollectionEntry<'pages'>;

/**
 * Lições de um idioma, em ordem. Os testes exigem todas as traduções; se mesmo assim
 * faltar alguma (por exemplo no servidor local), entra o original em português, marcado.
 */
export async function getLessons(locale: Locale) {
  const all = await getCollection('lessons');
  const byKey = new Map<string, Partial<Record<Locale, Lesson>>>();
  for (const lesson of all) {
    const { locale: l } = splitId(lesson.id);
    byKey.set(lesson.data.key, { ...byKey.get(lesson.data.key), [l]: lesson });
  }
  return [...byKey.values()]
    .map((versions) => {
      const own = versions[locale];
      const lesson = own ?? versions.pt;
      if (!lesson) throw new Error('Toda lição precisa existir em português.');
      return { lesson, slug: splitId(lesson.id).slug, isFallback: !own, versions };
    })
    .sort(
      (a, b) =>
        levels.indexOf(a.lesson.data.level) - levels.indexOf(b.lesson.data.level) ||
        a.lesson.data.order - b.lesson.data.order,
    );
}

/** Página de conteúdo (ex.: "about") no idioma pedido, com o português como reserva. */
export async function getContentPage(key: string, locale: Locale) {
  const all = await getCollection('pages', (p) => p.data.key === key);
  const own = all.find((p) => splitId(p.id).locale === locale);
  const pt = all.find((p) => splitId(p.id).locale === 'pt');
  const page = own ?? pt;
  if (!page) throw new Error(`Página "${key}" não existe em português.`);
  return { page, isFallback: !own };
}
