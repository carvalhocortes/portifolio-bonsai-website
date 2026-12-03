/**
 * Identificador de árvore: toda ficha tem os traços da folha, as espécies parecidas existem
 * e formam pares simétricos, e todo par e toda espécie têm texto (src/i18n/locales/<idioma>/identify.ts).
 * A paridade entre idiomas fica em translations.test.ts.
 */
import { describe, expect, it } from 'vitest';
import { locales } from '../src/i18n';
import {
  foliages,
  leafArrangements,
  leafMargins,
  leafSizes,
  leafTypes,
  marks,
} from '../src/lib/taxonomy';
import { readCollection } from './helpers';

const files = readCollection('species');
const original = files.filter((f) => f.locale === 'pt');
const keys = new Set(original.map((f) => String(f.frontmatter.key)));
const texts = locales.pt.identify;
const pairKey = (a: string, b: string) => [a, b].sort().join('|');

interface Leaf {
  type: string[];
  arrangement: string[];
  size: string[];
  margin: string[];
}

describe.each(files.map((f) => [f.file, f] as const))('%s', (_, { frontmatter: fm }) => {
  it('tem foliage, leaf e marks com valores válidos', () => {
    expect(foliages).toContain(fm.foliage);
    const leaf = fm.leaf as Leaf | undefined;
    expect(leaf, 'falta leaf').toBeTruthy();
    const allowed = {
      type: leafTypes,
      arrangement: leafArrangements,
      size: leafSizes,
      margin: leafMargins,
    } as const;
    for (const [field, values] of Object.entries(allowed)) {
      const list = leaf![field as keyof Leaf];
      expect(Array.isArray(list) && list.length > 0, `leaf.${field}`).toBe(true);
      for (const v of list) expect(values, `leaf.${field}`).toContain(v);
    }
    expect(Array.isArray(fm.marks), 'falta marks').toBe(true);
    for (const m of fm.marks as string[]) expect(marks).toContain(m);
  });

  it('as espécies parecidas existem e não repetem a própria ficha', () => {
    expect(Array.isArray(fm.lookalikes), 'falta lookalikes').toBe(true);
    for (const k of fm.lookalikes as string[]) {
      expect(keys.has(k), `lookalike "${k}" não é key de ficha`).toBe(true);
      expect(k).not.toBe(fm.key);
    }
  });
});

describe('pares de espécies parecidas', () => {
  const byKey = new Map(original.map((f) => [String(f.frontmatter.key), f.frontmatter]));
  const fromFiles = new Set<string>();
  for (const [key, fm] of byKey) {
    for (const other of fm.lookalikes as string[]) fromFiles.add(pairKey(key, other));
  }

  it('são simétricos: se A lista B, B lista A', () => {
    const missing: string[] = [];
    for (const [key, fm] of byKey) {
      for (const other of fm.lookalikes as string[]) {
        if (!((byKey.get(other)?.lookalikes as string[] | undefined) ?? []).includes(key)) {
          missing.push(`${other} não lista ${key}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('todo par das fichas tem frase, e toda frase é de um par das fichas', () => {
    const fromTexts = Object.keys(texts.pairs);
    for (const key of fromTexts) {
      const [a, b] = key.split('|');
      expect(key, 'chave "a|b" com as keys em ordem alfabética').toBe(pairKey(a, b ?? ''));
    }
    expect([...fromTexts].sort()).toEqual([...fromFiles].sort());
  });
});

describe('como reconhecer', () => {
  it('toda espécie tem frase, e não há frase sem ficha', () => {
    expect(Object.keys(texts.species).sort()).toEqual([...keys].sort());
  });
});
