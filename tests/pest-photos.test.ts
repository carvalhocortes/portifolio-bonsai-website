/** Fotos reais de pragas e doenças (src/data/pest-photos.yaml) e o uso delas nas lições (<PhotoSet>). */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { allPestPhotoSets, pestPhotos } from '../src/lib/pestPhotos';

const root = process.cwd();
const sets = allPestPhotoSets();
const ids = Object.values(sets).flatMap((list) => list.map((p) => p.id));
const lessonFiles = ['pt', 'en', 'es'].flatMap((lang) =>
  readdirSync(join(root, 'src/content/lessons', lang)).map((f) =>
    join(root, 'src/content/lessons', lang, f),
  ),
);
const used = lessonFiles.flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/<PhotoSet\s+set="([^"]+)"/g)].map((m) => ({
    file,
    set: m[1],
  })),
);

describe('fotos de pragas e doenças', () => {
  it('cada foto tem o arquivo em src/assets/pest-photos', () => {
    for (const id of ids)
      expect(existsSync(join(root, 'src/assets/pest-photos', `${id}.jpg`)), id).toBe(true);
  });

  it('nenhum arquivo sobra sem entrada no YAML', () => {
    const files = readdirSync(join(root, 'src/assets/pest-photos')).map((f) =>
      f.replace(/\.jpg$/, ''),
    );
    expect(files.sort()).toEqual([...ids].sort());
  });

  it('ids únicos', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('todo <PhotoSet> das lições aponta para um grupo que existe', () => {
    expect(used.length).toBeGreaterThan(0);
    for (const u of used) expect(() => pestPhotos(u.set), `${u.file}: ${u.set}`).not.toThrow();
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
      if (p.license !== 'Public domain') expect(p.licenseUrl, p.id).toBeTruthy();
  });
});
