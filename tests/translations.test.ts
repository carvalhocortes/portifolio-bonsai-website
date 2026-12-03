/**
 * Paridade entre idiomas. Roda no CI e no deploy: se um idioma não tiver algo
 * que os outros têm (texto de interface, rota, lição ou página), o deploy falha.
 */
import { describe, expect, it } from 'vitest';
import { defaultLocale, localeCodes, locales } from '../src/i18n';
import { pageSlugs } from '../src/i18n/routes';
import { collections, localeFolderExists, readCollection, readGlossary, readYaml } from './helpers';
import { styleKeys } from '../src/lib/styles';
import { sizeKeys } from '../src/lib/sizes';
import { seasons } from '../src/lib/calendar';
import { zones } from '../src/lib/taxonomy';

const base = locales[defaultLocale];

describe('textos de interface', () => {
  it.each(localeCodes)('"%s" tem exatamente as mesmas chaves que o português', (locale) => {
    const missing = Object.keys(base.messages).filter((k) => !(k in locales[locale].messages));
    const extra = Object.keys(locales[locale].messages).filter((k) => !(k in base.messages));
    expect({ missing, extra }).toEqual({ missing: [], extra: [] });
  });

  it.each(localeCodes)('"%s" não tem texto vazio', (locale) => {
    const empty = Object.entries(locales[locale].messages)
      .filter(([, text]) => !text.trim())
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });

  it.each(localeCodes)('"%s" define o caminho de todas as páginas', (locale) => {
    expect(Object.keys(locales[locale].routes).sort()).toEqual(Object.keys(base.routes).sort());
    for (const slug of Object.values(locales[locale].routes)) expect(slug.trim()).not.toBe('');
  });

  it.each(localeCodes)('"%s" não repete caminho de página', (locale) => {
    const slugs = Object.values(pageSlugs).map((p) => p[locale]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe.each(collections)('conteúdo: %s', (collection) => {
  const files = readCollection(collection);
  const keysIn = (locale: string) =>
    new Set(files.filter((f) => f.locale === locale).map((f) => f.frontmatter.key as string));
  const allKeys = new Set(files.map((f) => f.frontmatter.key as string));

  it.each(localeCodes)('existe a pasta do idioma "%s" (se a coleção já tem itens)', (locale) => {
    if (files.length === 0) return;
    expect(localeFolderExists(collection, locale)).toBe(true);
  });

  it.each(localeCodes)('"%s" tem todos os itens que os outros idiomas têm', (locale) => {
    const own = keysIn(locale);
    const missing = [...allKeys].filter((k) => !own.has(k));
    expect(missing, `faltam em ${collection}/${locale}/`).toEqual([]);
  });

  it('não há pasta de idioma que não esteja registrado em src/i18n', () => {
    for (const f of files) expect(localeCodes).toContain(f.locale);
  });

  it('a mesma chave não aparece duas vezes no mesmo idioma', () => {
    const seen = new Set<string>();
    for (const f of files) {
      const id = `${f.locale}:${f.frontmatter.key}`;
      expect(seen.has(id), `${f.file} repete a chave`).toBe(false);
      seen.add(id);
    }
  });

  /** Campos que são fatos, não texto: precisam ser iguais em todas as traduções. */
  const sharedFields: Record<string, string[]> = {
    lessons: ['level', 'order', 'sources'],
    species: [
      'scientificName',
      'family',
      'native',
      'zones',
      'light',
      'difficulty',
      'foliage',
      'sources',
      // identificador
      'leaf',
      'marks',
      'lookalikes',
    ],
  };

  it('traduções mantêm os mesmos dados factuais do original', () => {
    const fields = sharedFields[collection];
    if (!fields) return;
    for (const f of files.filter((f) => f.locale !== defaultLocale)) {
      const original = files.find(
        (o) => o.locale === defaultLocale && o.frontmatter.key === f.frontmatter.key,
      );
      if (!original) continue;
      for (const field of fields) {
        expect(f.frontmatter[field], `${f.file}: ${field}`).toEqual(original.frontmatter[field]);
      }
    }
  });
});

describe('glossário', () => {
  const glossary = readGlossary();

  it.each(Object.keys(glossary))('"%s" tem termo e definição em todos os idiomas', (key) => {
    for (const locale of localeCodes) {
      const entry = glossary[key][locale] as { term?: string; definition?: string } | undefined;
      expect(entry?.term?.trim(), `${key}.${locale}.term`).toBeTruthy();
      expect(entry?.definition?.trim(), `${key}.${locale}.definition`).toBeTruthy();
    }
  });

  it('termos relacionados existem', () => {
    for (const [key, entry] of Object.entries(glossary)) {
      for (const related of (entry.related as string[] | undefined) ?? []) {
        expect(glossary, `${key} → ${related}`).toHaveProperty(related);
      }
    }
  });
});

describe('estilos', () => {
  const styles = readYaml('styles.yaml');

  it('todo estilo desenhado tem texto, e não há texto sem desenho', () => {
    expect(Object.keys(styles).sort()).toEqual([...styleKeys].sort());
  });

  it.each([...styleKeys])('"%s" tem nome e descrição em todos os idiomas', (key) => {
    for (const locale of localeCodes) {
      const entry = styles[key]?.[locale] as { name?: string; description?: string } | undefined;
      expect(entry?.name?.trim(), `${key}.${locale}.name`).toBeTruthy();
      expect(entry?.description?.trim(), `${key}.${locale}.description`).toBeTruthy();
    }
  });
});

describe('tamanhos', () => {
  const sizes = readYaml('sizes.yaml');

  it('toda classe da lista tem texto, e não há texto sem classe', () => {
    expect(Object.keys(sizes).sort()).toEqual([...sizeKeys].sort());
  });

  it.each([...sizeKeys])('"%s" tem todos os campos em todos os idiomas', (key) => {
    for (const locale of localeCodes) {
      const entry = sizes[key]?.[locale] as Record<string, string | undefined> | undefined;
      for (const field of ['name', 'height', 'handling', 'alt', 'description']) {
        expect(entry?.[field]?.trim(), `${key}.${locale}.${field}`).toBeTruthy();
      }
    }
  });
});

describe('calendário', () => {
  const calendar = readYaml('calendar.yaml') as Record<string, Record<string, unknown[]>>;

  it.each([...zones])('"%s" tem as quatro estações', (zone) => {
    expect(Object.keys(calendar[zone] ?? {}).sort()).toEqual([...seasons].sort());
  });

  it('toda tarefa tem texto em todos os idiomas', () => {
    for (const [zone, bySeason] of Object.entries(calendar)) {
      for (const [season, tasks] of Object.entries(bySeason)) {
        for (const task of (tasks ?? []) as Record<string, string>[]) {
          for (const locale of localeCodes) {
            expect(task[locale]?.trim(), `${zone}.${season}: ${task.pt}`).toBeTruthy();
          }
        }
      }
    }
  });
});
