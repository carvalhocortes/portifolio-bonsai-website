/** Inspiração na ficha da espécie: dados das fotos em web-photos.yaml. */
import { describe, expect, it } from 'vitest';
import { readYaml } from './helpers';
import { styleKeys } from '../src/lib/styles';
import { sizeKeys } from '../src/lib/sizes';

interface Entry {
  id: string;
  style?: string;
  size?: string;
  collection?: string;
  year?: number;
  progression?: string;
  kind?: string;
}

const photos = readYaml('web-photos.yaml') as unknown as Record<string, Entry[]>;
const all = Object.values(photos).flat();
const thisYear = new Date().getFullYear();

describe('campos de inspiração em web-photos.yaml', () => {
  it.each(all.filter((p) => p.style).map((p) => [p.id, p.style!]))(
    '%s: estilo "%s" existe em styles.yaml',
    (_, style) => expect(styleKeys as readonly string[]).toContain(style),
  );

  it.each(all.filter((p) => p.size).map((p) => [p.id, p.size!]))(
    '%s: tamanho "%s" existe em sizes.yaml',
    (_, size) => expect(sizeKeys as readonly string[]).toContain(size),
  );

  it.each(all.filter((p) => p.year !== undefined).map((p) => [p.id, p.year!]))(
    '%s: ano %s é um ano válido',
    (_, year) => {
      expect(Number.isInteger(year)).toBe(true);
      expect(year).toBeGreaterThanOrEqual(1850);
      expect(year).toBeLessThanOrEqual(thisYear);
    },
  );

  it('coleção, quando existe, não é vazia', () => {
    for (const p of all) if ('collection' in p) expect(p.collection?.trim(), p.id).toBeTruthy();
  });

  const progressions = new Map<string, { species: string; photo: Entry }[]>();
  for (const [species, list] of Object.entries(photos)) {
    for (const photo of list) {
      if (!photo.progression) continue;
      progressions.set(photo.progression, [
        ...(progressions.get(photo.progression) ?? []),
        { species, photo },
      ]);
    }
  }

  it.each([...progressions])(
    'progressão %s tem pelo menos duas fotos da mesma espécie, todas com ano',
    (_, items) => {
      expect(items.length).toBeGreaterThanOrEqual(2);
      expect(new Set(items.map((i) => i.species)).size).toBe(1);
      for (const { photo } of items) expect(photo.year, photo.id).toBeTypeOf('number');
    },
  );
});

describe('tipo da foto', () => {
  it('kind, quando existe, é "detail" (sem o campo, a foto é de um bonsai)', () => {
    for (const p of all) if ('kind' in p) expect(p.kind, p.id).toBe('detail');
  });
});
