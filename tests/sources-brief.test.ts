import { describe, expect, it } from 'vitest';
import { briefImprint } from '../src/lib/sources';

describe('briefImprint', () => {
  it('mantém só o que existe, sem marcadores ABNT', () => {
    expect(
      briefImprint({ edition: '6. ed.', place: 'São Paulo', publisher: 'Escrituras', year: 2010 }),
    ).toBe('6. ed. São Paulo: Escrituras, 2010.');
    expect(briefImprint({ publisher: 'Escrituras', year: 2010 })).toBe('Escrituras, 2010.');
    expect(briefImprint({ year: 2010 })).toBe('2010.');
    expect(briefImprint({ edition: '2. ed.' })).toBe('2. ed.');
    expect(briefImprint({})).toBe('');
  });
});
