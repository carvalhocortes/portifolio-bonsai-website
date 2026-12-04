/**
 * Formato de lição (docs/guia-de-escrita.md, "Formato de uma lição"). Os testes em `describe.skip`
 * valem a partir da Onda 2 do plano de melhorias (docs/plano-melhorias.md): até lá as lições ainda
 * estão sendo reescritas em paralelo e quebrariam o build.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { findPendingIds, pendingIdPattern } from '../src/lib/pendingImages';
import { collections, readCollection, root } from './helpers';

const lessons = readCollection('lessons');

/** Lições que não ensinam uma técnica manual e por isso não precisam de passo a passo. */
const notTechnical = new Set([
  'what-is-bonsai',
  'choosing-species',
  'buying-a-bonsai',
  'hidaka-method',
  'design-and-aesthetics',
  'display',
]);

describe('imagens pendentes', () => {
  it('acha o id em <Figure>, <Step> e nos quadros de <Compare>', () => {
    const mdx = `<Figure pending="IMG-204" alt="a" />
<Step pending='IMG-205' alt="b">x</Step>
<Compare good={{ pending: 'IMG-206', alt: 'c' }} bad={{ img: img207, alt: 'd' }} />`;
    expect(findPendingIds(mdx)).toEqual(['IMG-204', 'IMG-205', 'IMG-206']);
  });

  it('todo id pendente segue o padrão IMG-000', () => {
    for (const f of collections.flatMap((c) => readCollection(c)))
      for (const id of findPendingIds(f.body)) expect(id, f.file).toMatch(pendingIdPattern);
  });

  // ativar na Onda 2: as frentes escrevem os prompts em paralelo.
  it.skip('todo id pendente tem prompt', () => {
    const dir = join(root, 'docs/prompts-pendentes');
    const files = [
      ...(existsSync(dir)
        ? readdirSync(dir)
            .filter((f) => f.endsWith('.md') && f !== 'README.md')
            .map((f) => join(dir, f))
        : []),
      join(root, 'docs/prompts-melhorias.md'),
      join(root, 'docs/prompts-de-imagem.md'),
    ].filter((f) => existsSync(f));
    const prompts = files.map((f) => readFileSync(f, 'utf8')).join('\n');
    for (const f of collections.flatMap((c) => readCollection(c)))
      for (const id of findPendingIds(f.body))
        expect(prompts, `${f.file}: ${id} sem prompt`).toContain(`### ${id} `);
  });
});

// ativar na Onda 2: hoje nenhuma figura de lição tem legenda e as lições ainda não têm <Steps>.
describe.skip('formato de lição (ativar na Onda 2)', () => {
  it.each(lessons.map((f) => [f.file, f] as const))('%s: toda <Figure> tem caption', (_, f) => {
    for (const figure of f.body.match(/<Figure\b[\s\S]*?\/>/g) ?? [])
      expect(figure, 'Figure sem caption').toMatch(/\bcaption=/);
  });

  it.each(
    lessons
      .filter((f) => !notTechnical.has(String(f.frontmatter.key)))
      .map((f) => [f.file, f] as const),
  )('%s: lição técnica tem passo a passo em <Steps>', (_, f) => {
    expect(f.body).toMatch(/<Steps\b/);
    expect(f.body).toMatch(/<Step\b/);
  });
});
