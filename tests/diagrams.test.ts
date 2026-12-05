/**
 * Diagramas das lições: textos em src/i18n/locales/<idioma>/diagrams/<key>.ts e desenho em
 * src/components/diagrams/<key>/<nome>.astro. A paridade entre idiomas fica em translations.test.ts.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { collectDiagrams } from '../src/i18n/diagrams';
import { localeCodes, locales } from '../src/i18n';
import { collections, readCollection, root } from './helpers';

describe('agregador dos textos de diagrama', () => {
  it('usa o nome do arquivo como key da lição e ignora o índice', () => {
    const texts = { anchor: { title: 'Ancoragem', desc: 'O arame entra no substrato.' } };
    expect(
      collectDiagrams({
        './wiring.ts': texts,
        './maintenance-pruning.ts': {},
        './index.ts': { ignored: { title: 'x', desc: 'x' } },
      }),
    ).toEqual({ wiring: texts, 'maintenance-pruning': {} });
  });

  it('recusa nome de arquivo que não é key de lição', () => {
    expect(() => collectDiagrams({ './Wiring.ts': {} })).toThrow(/nome inválido/);
  });

  it.each(localeCodes)('o índice de "%s" carrega os arquivos da pasta', (locale) => {
    const dir = join(root, 'src/i18n/locales', locale, 'diagrams');
    const files = readdirSync(dir)
      .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
      .map((f) => f.replace(/\.ts$/, ''));
    expect(Object.keys(locales[locale].diagrams).sort()).toEqual(files.sort());
  });
});

describe('desenhos e textos', () => {
  const componentsDir = join(root, 'src/components/diagrams');
  const drawn = existsSync(componentsDir)
    ? readdirSync(componentsDir, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .flatMap((d) =>
          readdirSync(join(componentsDir, d.name))
            .filter((f) => f.endsWith('.astro'))
            .map((f) => `${d.name}/${f.replace(/\.astro$/, '')}`),
        )
    : [];
  const texts = Object.entries(locales.pt.diagrams).flatMap(([lesson, byName]) =>
    Object.keys(byName).map((name) => `${lesson}/${name}`),
  );

  it('todo desenho tem texto (title, desc) e todo texto tem desenho', () => {
    expect(
      drawn.filter((id) => !texts.includes(id)),
      'desenho sem texto',
    ).toEqual([]);
    expect(
      texts.filter((id) => !drawn.includes(id)),
      'texto sem desenho',
    ).toEqual([]);
  });

  it('todo <Diagram id> e diagram: do MDX aponta para um desenho existente', () => {
    const used = collections
      .flatMap((c) => readCollection(c))
      .flatMap((f) =>
        [...f.body.matchAll(/\b(?:<Diagram\b[^>]*?\bid|diagram\s*:)\s*=?\s*["']([^"']+)["']/g)].map(
          (m) => [f.file, m[1]] as const,
        ),
      );
    for (const [file, id] of used) expect(drawn, `${file}: diagrama "${id}"`).toContain(id);
  });
});
