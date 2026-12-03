import { parse } from 'yaml';
import raw from '../data/identify.yaml?raw';
import type { Locale } from '../i18n';

/**
 * Textos do identificador de árvore e da caixa "Não confunda com" (src/data/identify.yaml).
 * Os traços de cada espécie ficam no frontmatter das fichas.
 */
type Texts = Record<Locale, string>;
interface IdentifyData {
  species: Record<string, Texts>;
  pairs: ({ species: [string, string] } & Texts)[];
}

export const identifyData: IdentifyData = parse(raw);

/** Chave do par, independente da ordem. */
export const pairKey = (a: string, b: string) => [a, b].sort().join('|');

const pairs = new Map(identifyData.pairs.map((p) => [pairKey(...p.species), p]));

/** Como reconhecer a espécie, em uma frase. */
export function howToTell(key: string, locale: Locale): string | undefined {
  return identifyData.species[key]?.[locale];
}

/** A diferença entre duas espécies parecidas, em uma frase. */
export function lookalikeText(a: string, b: string, locale: Locale): string | undefined {
  return pairs.get(pairKey(a, b))?.[locale];
}
