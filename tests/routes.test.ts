import { describe, expect, it } from 'vitest';
import { buildPath, lessonUrl, pageUrl } from '../src/i18n/routes';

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
