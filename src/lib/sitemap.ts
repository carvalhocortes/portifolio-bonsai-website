/**
 * Dados do sitemap (usados em astro.config.mjs, fora do Astro: nada de `astro:content` aqui).
 * - `lastModified`: data de `updated` do frontmatter de cada lição, ficha, projeto e página de
 *   texto, pela URL publicada; vira o <lastmod> do sitemap.
 * - `excludedFromSitemap`: páginas que não devem ser indexadas (busca e 404).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { localeCodes, type Locale } from '../i18n';
import { buildPath, pageSlugs, pageUrl, type Page } from '../i18n/routes';

/** Coleção → página fixa que é a "pasta" dos seus itens (lições ficam dentro da trilha etc.). */
const parents = { lessons: 'path', species: 'species', projects: 'projects' } as const;

function frontmatter(file: string): Record<string, unknown> {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'));
  return match ? ((parse(match[1]) as Record<string, unknown>) ?? {}) : {};
}

function entries(root: string, collection: string) {
  return localeCodes.flatMap((locale) => {
    const dir = join(root, 'src/content', collection, locale);
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => ({ locale, slug: f.replace(/\.mdx$/, ''), data: frontmatter(join(dir, f)) }));
  });
}

const asDate = (value: unknown) => {
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? undefined : date;
};

/** Caminho publicado ("/trilha/rega/") → data da última atualização do conteúdo. */
export function lastModified(root = process.cwd()): Map<string, Date> {
  const dates = new Map<string, Date>();
  for (const [collection, parent] of Object.entries(parents)) {
    for (const { locale, slug, data } of entries(root, collection)) {
      const date = asDate(data.updated);
      if (date) dates.set(buildPath(locale, `${pageSlugs[parent][locale]}/${slug}`), date);
    }
  }
  // Páginas de texto: a `key` é o nome da página fixa.
  for (const { locale, data } of entries(root, 'pages')) {
    const date = asDate(data.updated);
    const page = String(data.key) as Page;
    if (date && page in pageSlugs) dates.set(pageUrl(locale as Locale, page), date);
  }
  return dates;
}

/** Caminhos que ficam fora do sitemap: a busca de cada idioma e a página 404. */
export function excludedFromSitemap(): Set<string> {
  return new Set(['/404/', '/404.html', ...localeCodes.map((l) => pageUrl(l, 'search'))]);
}
