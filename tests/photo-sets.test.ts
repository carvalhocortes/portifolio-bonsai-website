/** Grupos de fotos reais (src/data/photo-sets.yaml) e o uso deles em lições e páginas (<PhotoSet>). */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { allPhotoSets, photoSet } from '../src/lib/photoSets';

const root = process.cwd();
const sets = allPhotoSets();
const ids = Object.values(sets).flatMap((list) => list.map((p) => p.id));
const lessonFiles = ['lessons', 'pages'].flatMap((collection) =>
  ['pt', 'en', 'es'].flatMap((lang) =>
    readdirSync(join(root, 'src/content', collection, lang)).map((f) =>
      join(root, 'src/content', collection, lang, f),
    ),
  ),
);
const used = lessonFiles.flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/<PhotoSet\s+set="([^"]+)"/g)].map((m) => ({
    file,
    set: m[1],
  })),
);

describe('grupos de fotos reais', () => {
  it('cada foto tem o arquivo em src/assets/photo-sets', () => {
    for (const id of ids)
      expect(existsSync(join(root, 'src/assets/photo-sets', `${id}.jpg`)), id).toBe(true);
  });

  it('nenhum arquivo sobra sem entrada no YAML', () => {
    const files = readdirSync(join(root, 'src/assets/photo-sets')).map((f) =>
      f.replace(/\.jpg$/, ''),
    );
    expect(files.sort()).toEqual([...ids].sort());
  });

  it('ids únicos', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('todo <PhotoSet> de lições e páginas aponta para um grupo que existe', () => {
    expect(used.length).toBeGreaterThan(0);
    for (const u of used) expect(() => photoSet(u.set), `${u.file}: ${u.set}`).not.toThrow();
  });

  it('cada grupo é usado nos três idiomas', () => {
    for (const set of Object.keys(sets))
      expect(
        used.filter((u) => u.set === set),
        set,
      ).toHaveLength(3);
  });

  it('licença com link, exceto domínio público', () => {
    for (const p of Object.values(sets).flat())
      if (p.license && p.license !== 'Public domain') expect(p.licenseUrl, p.id).toBeTruthy();
  });

  it('sem licença livre, só com autorização do dono e sem link de licença', () => {
    for (const p of Object.values(sets).flat())
      if (!p.license) {
        expect(p.permission, p.id).toBe('granted');
        expect(p.licenseUrl, p.id).toBeUndefined();
      }
  });
});
