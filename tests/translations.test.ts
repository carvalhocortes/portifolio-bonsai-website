/**
 * Paridade entre idiomas. Roda no CI e no deploy: se um idioma não tiver algo
 * que os outros têm (texto de interface, rota, lição ou página), o deploy falha.
 */
import { describe, expect, it } from 'vitest';
import { defaultLocale, localeCodes, locales } from '../src/i18n';
import { pageSlugs } from '../src/i18n/routes';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { collections, localeFolderExists, readCollection, readYaml, root } from './helpers';
import { styleKeys } from '../src/lib/styles';
import { sizeKeys } from '../src/lib/sizes';
import { seasons } from '../src/lib/calendar';
import { zones } from '../src/lib/taxonomy';

const base = locales[defaultLocale];

describe('textos de interface', () => {
  it.each(localeCodes)('"%s" tem exatamente as mesmas chaves que o português', (locale) => {
    const missing = Object.keys(base.messages).filter((k) => !(k in locales[locale].messages));
    const extra = Object.keys(locales[locale].messages).filter((k) => !(k in base.messages));
    expect({ missing, extra }).toEqual({ missing: [], extra: [] });
  });

  it.each(localeCodes)('"%s" não tem texto vazio', (locale) => {
    const empty = Object.entries(locales[locale].messages)
      .filter(([, text]) => !text.trim())
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });

  it.each(localeCodes)('"%s" define o caminho de todas as páginas', (locale) => {
    expect(Object.keys(locales[locale].routes).sort()).toEqual(Object.keys(base.routes).sort());
    for (const slug of Object.values(locales[locale].routes)) expect(slug.trim()).not.toBe('');
  });

  it.each(localeCodes)('"%s" não repete caminho de página', (locale) => {
    const slugs = Object.values(pageSlugs).map((p) => p[locale]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe.each(collections)('conteúdo: %s', (collection) => {
  const files = readCollection(collection);
  const keysIn = (locale: string) =>
    new Set(files.filter((f) => f.locale === locale).map((f) => f.frontmatter.key as string));
  const allKeys = new Set(files.map((f) => f.frontmatter.key as string));

  it.each(localeCodes)('existe a pasta do idioma "%s" (se a coleção já tem itens)', (locale) => {
    if (files.length === 0) return;
    expect(localeFolderExists(collection, locale)).toBe(true);
  });

  it.each(localeCodes)('"%s" tem todos os itens que os outros idiomas têm', (locale) => {
    const own = keysIn(locale);
    const missing = [...allKeys].filter((k) => !own.has(k));
    expect(missing, `faltam em ${collection}/${locale}/`).toEqual([]);
  });

  it('não há pasta de idioma que não esteja registrado em src/i18n', () => {
    for (const f of files) expect(localeCodes).toContain(f.locale);
  });

  it('a mesma chave não aparece duas vezes no mesmo idioma', () => {
    const seen = new Set<string>();
    for (const f of files) {
      const id = `${f.locale}:${f.frontmatter.key}`;
      expect(seen.has(id), `${f.file} repete a chave`).toBe(false);
      seen.add(id);
    }
  });

  /** Campos que são fatos, não texto: precisam ser iguais em todas as traduções. */
  const sharedFields: Record<string, string[]> = {
    lessons: ['level', 'order', 'sources'],
    species: [
      'scientificName',
      'family',
      'native',
      'zones',
      'light',
      'difficulty',
      'foliage',
      'sources',
      // identificador
      'leaf',
      'marks',
      'lookalikes',
    ],
    // projetos
    projects: ['kind', 'species', 'zone', 'sources', 'source', 'artist', 'photographer'],
  };

  /** `artist` é uma lista de nomes: só a conjunção antes do último se traduz (e, and, y). */
  const fact = (field: string, v: unknown) =>
    field === 'artist' && typeof v === 'string' ? v.split(/, | (?:e|and|y) /) : v;

  it('traduções mantêm os mesmos dados factuais do original', () => {
    const fields = sharedFields[collection];
    if (!fields) return;
    for (const f of files.filter((f) => f.locale !== defaultLocale)) {
      const original = files.find(
        (o) => o.locale === defaultLocale && o.frontmatter.key === f.frontmatter.key,
      );
      if (!original) continue;
      for (const field of fields) {
        expect(fact(field, f.frontmatter[field]), `${f.file}: ${field}`).toEqual(
          fact(field, original.frontmatter[field]),
        );
      }
    }
  });
});

/** Todas as folhas de texto de um objeto, com o caminho (ex.: "glossary.akadama.term"). */
function leaves(value: unknown, path = ''): [string, unknown][] {
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [[path, value]];
}

describe('textos de dados (glossário, estilos, tamanhos, calendário, fontes, identificador, lugares, diagramas)', () => {
  const sections = [
    'glossary',
    'styles',
    'sizes',
    'calendar',
    'sources',
    'identify',
    'places',
    // diagramas das lições (locales/<idioma>/diagrams/<key>.ts)
    'diagrams',
  ] as const;

  it.each(localeCodes)('"%s" tem exatamente os mesmos textos que o português', (locale) => {
    for (const section of sections) {
      const own = leaves(locales[locale][section], section).map(([p]) => p);
      const original = leaves(base[section], section).map(([p]) => p);
      expect(
        own.filter((p) => !original.includes(p)),
        `${locale}: sobrando`,
      ).toEqual([]);
      expect(
        original.filter((p) => !own.includes(p)),
        `${locale}: faltando`,
      ).toEqual([]);
    }
  });

  it.each(localeCodes)('"%s" não tem texto de dados vazio', (locale) => {
    const empty = sections
      .flatMap((section) => leaves(locales[locale][section], section))
      .filter(([, text]) => typeof text !== 'string' || !text.trim())
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it('src/data não guarda texto traduzido (ele fica em src/i18n/locales)', () => {
    const translated = new Set([
      ...localeCodes,
      'term',
      'definition',
      'name',
      'description',
      'height',
      'handling',
      'alt',
      'note',
      'meetings',
    ]);
    for (const file of [
      'glossary.yaml',
      'styles.yaml',
      'sizes.yaml',
      'calendar.yaml',
      'sources.yaml',
      'places.yaml',
    ]) {
      const found = leaves(readYaml(file))
        .map(([path]) => path)
        // O nome de um lugar do diretório é nome próprio, igual em todos os idiomas.
        .filter((path) => !(file === 'places.yaml' && /^\d+\.name$/.test(path)))
        // Links da Wikipédia por idioma são endereços, não tradução.
        .filter((path) => !path.includes('.wikipedia.'))
        .filter((path) => path.split('.').some((part) => translated.has(part)));
      expect(found, file).toEqual([]);
    }
  });
});

describe('glossário', () => {
  const facts = readYaml('glossary.yaml');
  const keys = Object.keys(base.glossary);

  it('os fatos de src/data/glossary.yaml são de termos que existem', () => {
    expect(Object.keys(facts).filter((k) => !keys.includes(k))).toEqual([]);
  });

  it('termos relacionados existem', () => {
    for (const [key, entry] of Object.entries(facts)) {
      for (const related of (entry.related as string[] | undefined) ?? []) {
        expect(keys, `${key} → ${related}`).toContain(related);
      }
    }
  });
});

describe('estilos', () => {
  it('todo estilo desenhado tem dados e texto, e não há sobra', () => {
    expect(Object.keys(readYaml('styles.yaml')).sort()).toEqual([...styleKeys].sort());
    expect(Object.keys(base.styles).sort()).toEqual([...styleKeys].sort());
  });
});

describe('tamanhos', () => {
  it('toda classe da lista tem dados e texto, e não há sobra', () => {
    expect(Object.keys(readYaml('sizes.yaml')).sort()).toEqual([...sizeKeys].sort());
    expect(Object.keys(base.sizes).sort()).toEqual([...sizeKeys].sort());
  });
});

describe('calendário', () => {
  const calendar = readYaml('calendar.yaml') as Record<string, Record<string, { id: string }[]>>;
  const ids = Object.values(calendar).flatMap((bySeason) =>
    Object.values(bySeason).flatMap((tasks) => (tasks ?? []).map((t) => t.id)),
  );

  it.each([...zones])('"%s" tem as quatro estações', (zone) => {
    expect(Object.keys(calendar[zone] ?? {}).sort()).toEqual([...seasons].sort());
  });

  it('toda tarefa tem id único', () => {
    expect(ids.filter((id) => !id)).toEqual([]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('toda tarefa tem texto, e não há texto sem tarefa', () => {
    expect([...ids].sort()).toEqual(Object.keys(base.calendar).sort());
  });
});

describe('fontes', () => {
  it('observações são de obras cadastradas em src/data/sources.yaml', () => {
    const sources = readYaml('sources.yaml');
    for (const key of Object.keys(base.sources)) expect(sources, key).toHaveProperty(key);
  });
});

// projetos
describe('diários de projeto', () => {
  const projects = readCollection('projects');
  const lessonKeys = new Set(readCollection('lessons').map((f) => f.frontmatter.key));
  const speciesKeys = new Set(readCollection('species').map((f) => f.frontmatter.key));
  const sources = readYaml('sources.yaml');
  const prompts = readFileSync(join(root, 'docs/prompts-de-imagem.md'), 'utf8');
  type Photo = { file: string; page: number };
  type Stage = {
    year: number;
    season: string;
    lessons?: string[];
    images?: string[];
    photos?: Photo[];
  };
  /** O que é fato numa etapa (o título, o `when` e os alts são texto e se traduzem). */
  const skeleton = (stages: Stage[], demo: boolean) =>
    demo
      ? stages.map(({ lessons, photos }) => ({
          lessons,
          photos: photos!.map(({ file, page }) => ({ file, page })),
        }))
      : stages.map(({ year, season, lessons, images }) => ({ year, season, lessons, images }));

  it.each(projects.map((f) => [f.file, f] as const))('%s', (_, f) => {
    const stages = f.frontmatter.stages as Stage[];
    const demo = f.frontmatter.kind === 'demo';
    expect(speciesKeys, `${f.file}: espécie`).toContain(f.frontmatter.species);
    if (demo) {
      // O artigo da demonstração é uma referência de revista completa.
      const source = sources[f.frontmatter.source as string];
      expect(source, `${f.file}: fonte "${f.frontmatter.source}"`).toBeDefined();
      expect(source.periodical, `${f.file}: periodical`).toBeTruthy();
      expect(source.issue, `${f.file}: issue`).toBeTruthy();
    }
    for (const [i, s] of stages.entries()) {
      for (const key of s.lessons ?? []) expect(lessonKeys, `etapa ${i + 1}`).toContain(key);
      for (const { file } of s.photos ?? []) {
        expect(
          existsSync(join(root, `src/assets/magazine-photos/${file}.jpg`)),
          `etapa ${i + 1}: falta src/assets/magazine-photos/${file}.jpg`,
        ).toBe(true);
      }
      for (const id of s.images ?? []) {
        // a imagem já entregue sai do arquivo de prompts, que só guarda as que faltam
        if (existsSync(join(root, `src/assets/generated/${id}.jpg`))) continue;
        expect(prompts, `${id} sem imagem e sem prompt em docs/prompts-de-imagem.md`).toContain(
          `### ${id} `,
        );
      }
      // Cada etapa do frontmatter tem o seu <Stage n={…}> no corpo, e vice-versa.
      expect(f.body, `etapa ${i + 1} sem <Stage>`).toContain(
        `<Stage n={${i + 1}} of={frontmatter}>`,
      );
    }
    expect(f.body.match(/<Stage\b/g)?.length, 'número de <Stage>').toBe(stages.length);
    // As etapas do projeto-modelo andam para a frente no tempo (a demonstração segue o artigo).
    const order = (s: Stage) => s.year * 4 + seasons.indexOf(s.season as (typeof seasons)[number]);
    for (let i = 1; i < stages.length && !demo; i++) {
      expect(order(stages[i]), `etapa ${i + 1} antes da anterior`).toBeGreaterThanOrEqual(
        order(stages[i - 1]),
      );
    }
    if (f.locale !== defaultLocale) {
      const original = projects.find(
        (o) => o.locale === defaultLocale && o.frontmatter.key === f.frontmatter.key,
      )!;
      expect(skeleton(stages, demo)).toEqual(
        skeleton(original.frontmatter.stages as Stage[], demo),
      );
    }
  });

  /** Os blocos <Photos> de cada etapa: `[etapa][bloco] = ['10', '11']`. */
  const photoBlocks = (body: string) => {
    const stages: string[][][] = [];
    for (const [, n, text] of body.matchAll(
      /<Stage n=\{(\d+)\} of=\{frontmatter\}>([\s\S]*?)<\/Stage>/g,
    )) {
      stages[Number(n) - 1] = [
        ...text.matchAll(/<Photos of=\{frontmatter\} n=\{\[([^\]]*)\]\} \/>/g),
      ].map(([, ids]) => ids.split(',').map((id) => id.trim().replace(/^'|'$/g, '')));
    }
    return stages;
  };
  const demos = projects.filter((f) => f.frontmatter.kind === 'demo');

  it.each(demos.map((f) => [f.file, f] as const))('%s: fotos junto do texto', (_, f) => {
    const blocks = photoBlocks(f.body);
    // Todo <Photos> do corpo está dentro de uma etapa e na forma que o teste lê.
    expect(f.body.match(/<Photos\b/g)?.length ?? 0, '<Photos> fora do formato').toBe(
      blocks.flat().length,
    );
    if (f.locale !== defaultLocale) {
      const original = demos.find(
        (o) => o.locale === defaultLocale && o.frontmatter.key === f.frontmatter.key,
      )!;
      expect(blocks, 'blocos de fotos diferentes do PT').toEqual(photoBlocks(original.body));
    }
    // shortcut: só confere a colocação das fotos nas demonstrações que já usam <Photos>; o `if` sai
    // quando as 5 demonstrações estiverem convertidas.
    if (!f.body.includes('<Photos')) return;
    for (const [i, s] of (f.frontmatter.stages as Stage[]).entries()) {
      // Cada foto da etapa num bloco só, na ordem do frontmatter, sem foto de outra etapa.
      expect(blocks[i].flat(), `etapa ${i + 1}`).toEqual(
        s.photos!.map((p) => p.file.split('/').at(-1)),
      );
      for (const b of blocks[i]) expect(b.length, `etapa ${i + 1}: ${b}`).toBeLessThanOrEqual(3);
    }
  });
});
