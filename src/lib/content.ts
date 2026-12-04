import { getCollection, type CollectionEntry } from 'astro:content';
import { levels } from './taxonomy';
import { defaultLocale, localeCodes, type Locale } from '../i18n';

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
export type Species = CollectionEntry<'species'>;
type Localized = 'lessons' | 'pages' | 'species' | 'projects';

/**
 * Itens de uma coleção num idioma, agrupados pela `key`. Os testes exigem todas as
 * traduções; se mesmo assim faltar alguma (no servidor local), entra o original, marcado.
 */
export async function getLocalized<C extends Localized>(collection: C, locale: Locale) {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];
  const byKey = new Map<string, Partial<Record<Locale, CollectionEntry<C>>>>();
  for (const entry of all) {
    const { locale: l } = splitId(entry.id);
    const key = (entry.data as { key: string }).key;
    byKey.set(key, { ...byKey.get(key), [l]: entry });
  }
  return [...byKey.values()].map((versions) => {
    const own = versions[locale];
    const entry = own ?? versions[defaultLocale];
    if (!entry) throw new Error(`Item de ${collection} sem versão em português.`);
    return { entry, slug: splitId(entry.id).slug, isFallback: !own, versions };
  });
}

/**
 * Minutos de leitura a partir do texto (≈ 200 palavras por minuto), sem contar
 * frontmatter, tags de componentes e URLs de links.
 */
export function readingMinutes(body: string | undefined): number {
  const text = (body ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_>\-|`]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Lições de um idioma, em ordem de nível e de lição. */
export async function getLessons(locale: Locale) {
  const items = await getLocalized('lessons', locale);
  return items
    .map(({ entry, ...rest }) => ({ lesson: entry, minutes: readingMinutes(entry.body), ...rest }))
    .sort(
      (a, b) =>
        levels.indexOf(a.lesson.data.level) - levels.indexOf(b.lesson.data.level) ||
        a.lesson.data.order - b.lesson.data.order,
    );
}

/** Espécies de um idioma, em ordem alfabética do nome popular. */
export async function getSpecies(locale: Locale) {
  const items = await getLocalized('species', locale);
  return items
    .map(({ entry, ...rest }) => ({ species: entry, ...rest }))
    .sort((a, b) => a.species.data.commonName.localeCompare(b.species.data.commonName, locale));
}

/** Página de conteúdo (ex.: "about") no idioma pedido, com o português como reserva. */
export async function getContentPage(key: string, locale: Locale) {
  const all = await getCollection('pages', (p) => p.data.key === key);
  const own = all.find((p) => splitId(p.id).locale === locale);
  const original = all.find((p) => splitId(p.id).locale === defaultLocale);
  const page = own ?? original;
  if (!page) throw new Error(`Página "${key}" não existe em português.`);
  return { page, isFallback: !own };
}
