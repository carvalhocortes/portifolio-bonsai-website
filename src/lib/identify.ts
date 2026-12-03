import { locales, type Locale } from '../i18n';

/**
 * Textos do identificador de árvore e da caixa "Não confunda com"
 * (src/i18n/locales/<idioma>/identify.ts). Os traços de cada espécie ficam no frontmatter das fichas.
 */

/** Chave do par, independente da ordem. */
export const pairKey = (a: string, b: string) => [a, b].sort().join('|');

/** Como reconhecer a espécie, em uma frase. */
export function howToTell(key: string, locale: Locale): string | undefined {
  return (locales[locale].identify.species as Record<string, string>)[key];
}

/** A diferença entre duas espécies parecidas, em uma frase. */
export function lookalikeText(a: string, b: string, locale: Locale): string | undefined {
  return (locales[locale].identify.pairs as Record<string, string>)[pairKey(a, b)];
}
