import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fold } from '../src/lib/fold';
import { collections, readCollection, readSources, readYaml } from './helpers';

const sources = readSources();
const files = collections.flatMap((c) => readCollection(c));

describe('bibliografia', () => {
  it('toda obra tem citação, autor, título e idioma', () => {
    for (const [key, s] of Object.entries(sources)) {
      expect(s.citation, key).toBeTruthy();
      expect(s.author, key).toBeTruthy();
      expect(s.title, key).toBeTruthy();
      expect(['pt', 'en', 'es', 'fr', 'it'], key).toContain(s.language);
    }
  });

  it('todo link da Wikipédia aponta para um trecho do autor (ou para a obra) e tem idioma válido', () => {
    for (const [key, s] of Object.entries(sources)) {
      for (const [name, links] of Object.entries((s.wikipedia ?? {}) as Record<string, object>)) {
        if (name !== 'title') expect(String(s.author), `${key}: ${name}`).toContain(name);
        const langs = Object.keys(links);
        expect(langs.length, key).toBeGreaterThan(0);
        for (const l of langs) expect(['pt', 'en', 'es'], `${key}: ${l}`).toContain(l);
      }
    }
  });
});

describe.each(files.map((f) => [f.file, f] as const))('%s', (_, { body, frontmatter }) => {
  const cited = [...body.matchAll(/<(?:Ref|Quote|Figure)\b[^>]*\bsource="([^"]+)"/g)].map(
    (m) => m[1],
  );

  it('toda citação aponta para uma obra cadastrada', () => {
    for (const key of [...cited, ...((frontmatter.sources as string[]) ?? [])]) {
      expect(sources, `obra "${key}" não está em src/data/sources.yaml`).toHaveProperty(key);
    }
  });

  it('as obras citadas no texto constam no frontmatter (alimenta "Citada em")', () => {
    if (!frontmatter.sources) return;
    for (const key of cited) expect(frontmatter.sources as string[]).toContain(key);
  });

  it('toda imagem tirada de uma obra tem crédito', () => {
    for (const figure of body.match(/<Figure\b[^>]*>/g) ?? []) {
      if (/\bsource="/.test(figure)) expect(figure).toMatch(/\bcredit="[^"]+"/);
    }
  });

  it('o bloco social cabe num carrossel do Instagram', () => {
    const social = frontmatter.social as { slides: unknown[]; caption: string } | undefined;
    if (!social) return;
    expect(social.slides.length).toBeLessThanOrEqual(8);
    expect(social.caption.length).toBeLessThanOrEqual(2200);
  });
});

describe('referências nos dados', () => {
  it('estilos, tamanhos e calendário só citam obras cadastradas', () => {
    const styles = readYaml('styles.yaml');
    const sizes = readYaml('sizes.yaml');
    const calendar = readYaml('calendar.yaml') as Record<string, Record<string, unknown[]>>;
    const keys = [
      ...Object.values(styles).flatMap((s) =>
        ((s.refs as { source: string }[]) ?? []).map((r) => r.source),
      ),
      ...Object.values(sizes).flatMap((s) =>
        ((s.refs as { source: string }[]) ?? []).map((r) => r.source),
      ),
      ...Object.values(calendar).flatMap((bySeason) =>
        Object.values(bySeason).flatMap((tasks) =>
          ((tasks ?? []) as { source?: string }[]).map((t) => t.source).filter(Boolean),
        ),
      ),
    ];
    for (const key of keys) expect(sources, `obra "${key}"`).toHaveProperty(key as string);
  });

  it('guia de vasos: toda espécie tem vaso indicado, só espécies que existem e só obras cadastradas', () => {
    const pots = readYaml('pots.yaml') as {
      shapes: Record<string, { refs?: { source: string }[] }>;
      species: Record<string, { refs?: { source: string }[] }>;
    };
    const speciesKeys = new Set(readCollection('species').map((f) => String(f.frontmatter.key)));
    const potKeys = new Set(Object.keys(pots.species));
    for (const key of speciesKeys) expect(potKeys.has(key), `vaso para "${key}"`).toBe(true);
    for (const key of potKeys) expect(speciesKeys.has(key), `espécie "${key}"`).toBe(true);
    const refs = [...Object.values(pots.shapes), ...Object.values(pots.species)].flatMap(
      (e) => e.refs ?? [],
    );
    for (const r of refs) expect(sources, `obra "${r.source}"`).toHaveProperty(r.source);
  });

  it('tarefas do calendário só ligam para lições que existem', () => {
    const calendar = readYaml('calendar.yaml') as Record<string, Record<string, unknown[]>>;
    const lessonKeys = new Set(readCollection('lessons').map((f) => String(f.frontmatter.key)));
    const linked = Object.values(calendar).flatMap((bySeason) =>
      Object.values(bySeason).flatMap((tasks) =>
        ((tasks ?? []) as { id: string; lesson?: string }[]).filter((t) => t.lesson),
      ),
    );
    expect(linked.length).toBeGreaterThan(0);
    for (const task of linked)
      expect(lessonKeys.has(task.lesson!), `${task.id}: ${task.lesson}`).toBe(true);
  });
});

describe('fotos das obras nas fichas', () => {
  const photos = readYaml('book-photos.yaml') as Record<string, { source: string; page?: number }>;
  const speciesKeys = new Set(readCollection('species').map((f) => String(f.frontmatter.key)));
  it.each(Object.entries(photos))('%s tem ficha, obra cadastrada e imagem', (key, photo) => {
    expect(speciesKeys.has(key), key).toBe(true);
    expect(sources[photo.source], photo.source).toBeTruthy();
    expect(existsSync(join(process.cwd(), 'src/assets/book-photos', `${key}.jpg`)), key).toBe(true);
  });
});

describe('fotos da Gallery da Bonsai Today n.º 8', () => {
  const gallery = readYaml('gallery-photos.yaml') as unknown as Record<string, { id: string }[]>;
  const speciesKeys = new Set(readCollection('species').map((f) => String(f.frontmatter.key)));
  it('a obra está cadastrada', () => expect(sources['bonsai-today']).toBeTruthy());
  it.each(Object.entries(gallery))('%s tem ficha e imagem em cada foto', (key, list) => {
    expect(speciesKeys.has(key), key).toBe(true);
    for (const { id } of list)
      expect(
        existsSync(join(process.cwd(), 'src/assets/gallery-photos/bonsai-today-08', `${id}.jpg`)),
        id,
      ).toBe(true);
  });
  it('nenhuma foto aparece em duas fichas', () => {
    const ids = Object.values(gallery).flatMap((l) => l.map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('fotos de exemplares de outras fontes', () => {
  const photos = readYaml('web-photos.yaml') as unknown as Record<
    string,
    { id: string; author: string; url: string; license?: string; permission?: string }[]
  >;
  const speciesKeys = new Set(readCollection('species').map((f) => String(f.frontmatter.key)));
  const all = Object.entries(photos).flatMap(([key, list]) => list.map((p) => [key, p] as const));
  it.each(all.map(([key, p]) => [p.id, key, p] as const))(
    '%s tem ficha, crédito, licença ou permissão e imagem',
    (_, key, p) => {
      expect(speciesKeys.has(key), key).toBe(true);
      expect(p.author, p.id).toBeTruthy();
      expect(p.url, p.id).toMatch(/^https:\/\//);
      expect(
        Boolean(p.license) || p.permission === 'granted' || p.permission === 'pending',
        p.id,
      ).toBe(true);
      expect(existsSync(join(process.cwd(), 'src/assets/web-photos', `${p.id}.jpg`)), p.id).toBe(
        true,
      );
    },
  );
});

describe('textos alternativos', () => {
  const photos = readYaml('web-photos.yaml') as unknown as Record<
    string,
    { id: string; alt?: Record<string, string> }[]
  >;
  it.each(Object.values(photos).flatMap((list) => list.map((p) => [p.id, p] as const)))(
    '%s tem alt em pt, en e es',
    (_, p) => {
      for (const locale of ['pt', 'en', 'es'])
        expect(p.alt?.[locale]?.trim(), `${p.id}: alt.${locale}`).toBeTruthy();
    },
  );

  it.each(readCollection('projects').map((f) => [f.file, f] as const))(
    '%s: um alt por imagem (ou foto de revista) em cada etapa',
    (_, f) => {
      const stages = (f.frontmatter.stages ?? []) as {
        title: string;
        images?: unknown[];
        alts?: unknown[];
        photos?: { file: string; alt?: string }[];
      }[];
      for (const stage of stages) {
        if (f.frontmatter.kind === 'demo') {
          for (const p of stage.photos ?? []) expect(p.alt?.trim(), p.file).toBeTruthy();
        } else expect((stage.alts ?? []).length, stage.title).toBe((stage.images ?? []).length);
      }
    },
  );
});

describe('outros nomes das fichas (otherNames)', () => {
  const species = readCollection('species');
  const names = (f: (typeof species)[number]) =>
    ((f.frontmatter.otherNames ?? []) as string[]).map(fold);

  it.each(species.map((f) => [f.file, f] as const))(
    '%s: sem nome repetido nem o próprio nome popular',
    (_, f) => {
      expect(new Set(names(f)).size).toBe(names(f).length);
      expect(names(f)).not.toContain(fold(String(f.frontmatter.commonName)));
    },
  );

  it('ficha com outros nomes em português tem outros nomes também nas traduções', () => {
    for (const f of species.filter((s) => s.locale !== 'pt')) {
      const pt = species.find((s) => s.locale === 'pt' && s.frontmatter.key === f.frontmatter.key);
      expect(names(f).length > 0, f.file).toBe(names(pt!).length > 0);
    }
  });
});
