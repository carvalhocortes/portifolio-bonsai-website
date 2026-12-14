import { describe, expect, it } from 'vitest';
import { projectSchema } from '../src/lib/contentSchemas';

const model = {
  key: 'ficus-from-cutting',
  title: 'Ficus de estaca',
  description: 'Uma estaca até a forma inicial.',
  species: 'ficus',
  zone: 'equatorial',
  stages: [{ year: 1, season: 'spring', title: 'A estaca' }],
  updated: '2026-12-01',
};

const demo = {
  key: 'kimura-juniper',
  title: 'Kimura reestiliza um junípero abandonado',
  description: 'Um junípero esquecido por trinta anos.',
  species: 'juniper',
  kind: 'demo',
  source: 'kimura1992',
  artist: 'Masahiko Kimura',
  stages: [
    {
      title: 'Recuperar a árvore',
      photos: [{ file: 'kimura-juniper/01', page: 18, alt: 'O junípero antes do trabalho.' }],
    },
  ],
  updated: '2026-12-13',
};

const withPhotos = (photos: unknown[]) => ({
  ...demo,
  stages: [{ ...demo.stages[0], photos }],
});

describe('schema dos projetos', () => {
  it('arquivo de projeto-modelo sem `kind` sai como modelo', () => {
    const r = projectSchema.safeParse(model);
    expect(r.success).toBe(true);
    expect(r.data?.kind).toBe('model');
  });

  it('projeto-modelo sem `zone` falha', () => {
    const { zone: _, ...noZone } = model;
    expect(projectSchema.safeParse(noZone).success).toBe(false);
  });

  it('demonstração válida sai como demo', () => {
    const r = projectSchema.safeParse(demo);
    expect(r.success).toBe(true);
    expect(r.data?.kind).toBe('demo');
  });

  it('demonstração sem `source` falha', () => {
    const { source: _, ...noSource } = demo;
    expect(projectSchema.safeParse(noSource).success).toBe(false);
  });

  it('etapa de demonstração sem foto falha', () => {
    expect(projectSchema.safeParse(withPhotos([])).success).toBe(false);
  });

  it('foto de demonstração com página 0 falha', () => {
    const photo = { ...demo.stages[0].photos[0], page: 0 };
    expect(projectSchema.safeParse(withPhotos([photo])).success).toBe(false);
  });
});
