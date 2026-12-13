import { describe, expect, it } from 'vitest';
import { articleImprint, sourceSchema } from '../src/lib/sources';

describe('artigo de revista', () => {
  it('monta número, páginas e ano', () => {
    expect(articleImprint({ issue: 18, pages: '18-25', year: 1992 })).toBe(
      'n. 18, p. 18-25, 1992.',
    );
  });
  it('omite o que falta', () => {
    expect(articleImprint({ issue: 45 })).toBe('n. 45.');
  });
  it('aceita os campos de periódico no schema', () => {
    const ok = sourceSchema.safeParse({
      citation: 'KIMURA, 1992',
      author: 'KIMURA, Masahiko',
      title: 'T',
      periodical: 'Bonsai Today',
      issue: 18,
      pages: '18-25',
      year: 1992,
      language: 'en',
    });
    expect(ok.success).toBe(true);
  });
});
