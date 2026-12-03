/**
 * Identificador de árvore: toda ficha tem os traços da folha, as espécies parecidas existem
 * e formam pares simétricos, e todo par e toda espécie têm texto nos três idiomas.
 */
import { describe, expect, it } from 'vitest';
import { localeCodes } from '../src/i18n';
import {
  foliages,
  leafArrangements,
  leafMargins,
  leafSizes,
  leafTypes,
  marks,
} from '../src/lib/taxonomy';
import { readCollection, readYaml } from './helpers';

const files = readCollection('species');
const original = files.filter((f) => f.locale === 'pt');
const keys = new Set(original.map((f) => String(f.frontmatter.key)));
const data = readYaml('identify.yaml') as unknown as {
  species: Record<string, Record<string, string>>;
  pairs: ({ species: string[] } & Record<string, string>)[];
};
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

  it('todo par das fichas tem frase em identify.yaml, e toda frase é de um par das fichas', () => {
    const fromYaml = data.pairs.map((p) => pairKey(p.species[0], p.species[1]));
    expect(new Set(fromYaml).size, 'par repetido em identify.yaml').toBe(fromYaml.length);
    expect([...fromYaml].sort()).toEqual([...fromFiles].sort());
  });

  it('toda frase de par existe nos três idiomas', () => {
    for (const p of data.pairs) {
      expect(p.species.length).toBe(2);
      for (const l of localeCodes) expect(p[l]?.trim(), `${p.species}.${l}`).toBeTruthy();
    }
  });
});

describe('como reconhecer', () => {
  it('toda espécie tem frase nos três idiomas, e não há frase sem ficha', () => {
    expect(Object.keys(data.species).sort()).toEqual([...keys].sort());
    for (const [key, texts] of Object.entries(data.species)) {
      for (const l of localeCodes) expect(texts[l]?.trim(), `${key}.${l}`).toBeTruthy();
    }
  });
});
