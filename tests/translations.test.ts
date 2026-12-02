/**
 * Paridade entre idiomas. Roda no CI e no deploy: se um idioma não tiver algo
 * que os outros têm (texto de interface, rota, lição ou página), o deploy falha.
 */
import { describe, expect, it } from 'vitest';
import { defaultLocale, localeCodes, locales } from '../src/i18n';
import { pageSlugs } from '../src/i18n/routes';
import { collections, localeFolderExists, readCollection } from './helpers';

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

  it.each(localeCodes)('existe a pasta do idioma "%s"', (locale) => {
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

  it('traduções de lição mantêm nível, ordem e fontes do original', () => {
    if (collection !== 'lessons') return;
    for (const f of files.filter((f) => f.locale !== defaultLocale)) {
      const original = files.find(
        (o) => o.locale === defaultLocale && o.frontmatter.key === f.frontmatter.key,
      );
      if (!original) continue;
      for (const field of ['level', 'order', 'sources']) {
        expect(f.frontmatter[field], `${f.file}: ${field}`).toEqual(original.frontmatter[field]);
      }
    }
  });
});
