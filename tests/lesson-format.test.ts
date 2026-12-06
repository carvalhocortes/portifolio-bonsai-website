/**
 * Formato de lição (docs/guia-de-escrita.md, "Formato de uma lição") e os critérios de "Pronto quando" do plano
 * de melhorias (docs/plano-melhorias.md): legenda nas figuras, passo a passo nas lições técnicas, prompt para
 * toda imagem pendente, densidade de referências e a ordem da trilha do PLANO.md, seção 7.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { findPendingIds, pendingIdPattern } from '../src/lib/pendingImages';
import { collections, readCollection, root } from './helpers';

const lessons = readCollection('lessons');

/** Lições que não ensinam uma técnica manual e por isso não precisam de passo a passo. */
// Lições de decisão, não de técnica: choosing-species tem o passo a passo no fluxo <SpeciesDecision>.
const notTechnical = new Set(['what-is-bonsai', 'choosing-species']);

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

  it('todo id pendente tem prompt', () => {
    const prompts = ['docs/prompts-melhorias.md', 'docs/prompts-de-imagem.md']
      .map((f) => join(root, f))
      .filter((f) => existsSync(f))
      .map((f) => readFileSync(f, 'utf8'))
      .join('\n');
    for (const f of collections.flatMap((c) => readCollection(c)))
      for (const id of findPendingIds(f.body))
        expect(prompts, `${f.file}: ${id} sem prompt`).toMatch(new RegExp(`^#{3,4} ${id} `, 'm'));
  });
});

describe('formato de lição', () => {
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

/**
 * Palavras que o leitor lê no corpo: o texto do MDX sem frontmatter, imports e marcação de componentes, mais os
 * títulos de passo e as legendas (`title=`, `caption=`), que também são texto corrido na página.
 */
function bodyWords(body: string): number {
  const mdx = body.split(/^---$/m).slice(2).join('---');
  const visible = [...mdx.matchAll(/\b(?:title|caption)=(?:"([^"]*)"|'([^']*)')/g)]
    .map((m) => m[1] ?? m[2])
    .join(' ');
  const text = mdx
    .replace(/^import .*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_>\-|`]/g, ' ');
  return `${text} ${visible}`.split(/\s+/).filter(Boolean).length;
}

describe('densidade de referências', () => {
  it.each(lessons.map((f) => [f.file, f] as const))(
    '%s: menos de 2 <Ref> por 100 palavras',
    (_, f) => {
      const refs = (f.body.match(/<Ref\b/g) ?? []).length;
      expect((refs * 100) / bodyWords(f.body)).toBeLessThan(2);
    },
  );
});

describe('ordem da trilha (PLANO.md, seção 7)', () => {
  const levelNames: Record<string, string> = {
    Iniciante: 'beginner',
    Intermediário: 'intermediate',
    Avançado: 'advanced',
  };
  const section =
    readFileSync(join(root, 'PLANO.md'), 'utf8').split('### Ordem da trilha')[1] ?? '';
  const table = [
    ...section.matchAll(
      /^\|\s*(Iniciante|Intermediário|Avançado)\s*\|\s*(\d+)\s*\|[^|]*\|\s*`([a-z-]+)`/gm,
    ),
  ].map(([, level, order, key]) => ({ level: levelNames[level], order: Number(order), key }));

  it('a tabela tem 35 lições, numeradas sem buraco nem repetição em cada nível', () => {
    expect(table).toHaveLength(35);
    expect(new Set(table.map((r) => r.key)).size).toBe(table.length);
    for (const level of Object.values(levelNames)) {
      const orders = table.filter((r) => r.level === level).map((r) => r.order);
      expect(orders, level).toEqual(orders.map((_, i) => i + 1));
    }
  });

  it.each(lessons.map((f) => [f.file, f] as const))(
    '%s: level e order batem com a tabela',
    (_, f) => {
      const row = table.find((r) => r.key === f.frontmatter.key);
      expect(row, String(f.frontmatter.key)).toBeDefined();
      expect({ level: f.frontmatter.level, order: f.frontmatter.order }).toEqual({
        level: row!.level,
        order: row!.order,
      });
    },
  );

  it('toda lição da tabela existe em cada idioma', () => {
    for (const locale of ['pt', 'en', 'es'])
      expect(
        lessons
          .filter((f) => f.locale === locale)
          .map((f) => f.frontmatter.key)
          .sort(),
        locale,
      ).toEqual(table.map((r) => r.key).sort());
  });
});
