import { describe, expect, it } from 'vitest';
import { messages } from '../src/i18n';
import {
  buildPath,
  isTextPage,
  lessonUrl,
  pageMessages,
  pageSlugs,
  pageUrl,
  type Page,
} from '../src/i18n/routes';
import { excludedFromSitemap, lastModified } from '../src/lib/sitemap';

describe('rotas', () => {
  it('português fica na raiz, os outros idiomas com prefixo', () => {
    expect(pageUrl('pt', 'home')).toBe('/');
    expect(pageUrl('en', 'home')).toBe('/en/');
    expect(pageUrl('es', 'path')).toBe('/es/ruta/');
    expect(pageUrl('pt', 'about')).toBe('/sobre/');
  });

  it('lições ficam dentro da trilha de cada idioma', () => {
    expect(lessonUrl('pt', 'o-que-e-bonsai')).toBe('/trilha/o-que-e-bonsai/');
    expect(lessonUrl('en', 'what-is-bonsai')).toBe('/en/path/what-is-bonsai/');
  });

  it('caminho sempre começa e termina com barra', () => {
    expect(buildPath('es', 'a/b')).toBe('/es/a/b/');
  });
});

describe('sitemap', () => {
  it('busca e 404 ficam de fora', () => {
    const excluded = excludedFromSitemap();
    expect(excluded).toContain('/buscar/');
    expect(excluded).toContain('/en/search/');
    expect(excluded).toContain('/404/');
  });

  it('lições e páginas de texto levam a data de `updated`', () => {
    const dates = lastModified();
    expect(dates.get(lessonUrl('pt', 'o-que-e-bonsai'))).toBeInstanceOf(Date);
    expect(dates.get(pageUrl('en', 'about'))).toBeInstanceOf(Date);
    expect(dates.has(pageUrl('pt', 'search'))).toBe(false);
  });
});

describe('páginas fixas', () => {
  it('toda página fixa tem texto na coleção ou título e descrição nos textos de interface', () => {
    for (const page of Object.keys(pageSlugs) as Page[]) {
      if (isTextPage(page)) continue;
      const { title, description } = pageMessages[page];
      expect(messages.pt[title], page).toBeTruthy();
      expect(messages.pt[description], page).toBeTruthy();
    }
  });
});
