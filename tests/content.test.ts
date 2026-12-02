import { describe, expect, it } from 'vitest';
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
  it('estilos e calendário só citam obras cadastradas', () => {
    const styles = readYaml('styles.yaml');
    const calendar = readYaml('calendar.yaml') as Record<string, Record<string, unknown[]>>;
    const keys = [
      ...Object.values(styles).flatMap((s) =>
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
});
