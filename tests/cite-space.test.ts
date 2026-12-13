import { describe, expect, it } from 'vitest';
import { mdxToMdast } from 'satteri';
import { NARROW_NBSP, citeSpace } from '../src/lib/citeSpace';

describe('citeSpace', () => {
  it('troca o espaço antes de <Ref /> por espaço fino e não mexe nos outros', async () => {
    const tree = await mdxToMdast('No clima <Ref source="a" />. Veja <Glossary term="b" />.', {
      mdastPlugins: [citeSpace],
    });
    const text = JSON.stringify(tree);
    expect(text).toContain(`No clima${NARROW_NBSP}`);
    expect(text).toContain('. Veja ');
  });
});
