import { describe, expect, it } from 'vitest';
import { collections, readCollection, readSources } from './helpers';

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

  it('toda figura tem crédito', () => {
    for (const figure of body.match(/<Figure\b[^>]*>/g) ?? []) {
      expect(figure).toMatch(/\bcredit="[^"]+"/);
    }
  });

  it('o bloco social cabe num carrossel do Instagram', () => {
    const social = frontmatter.social as { slides: unknown[]; caption: string } | undefined;
    if (!social) return;
    expect(social.slides.length).toBeLessThanOrEqual(8);
    expect(social.caption.length).toBeLessThanOrEqual(2200);
  });
});
