import { describe, expect, it } from 'vitest';
import { fold } from '../src/lib/fold';

describe('fold', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(fold('Ipê-Amarelo')).toBe('ipe-amarelo');
    expect(fold('JABUTICABEIRA')).toContain(fold('jabuticá'.slice(0, 7)));
  });
});
