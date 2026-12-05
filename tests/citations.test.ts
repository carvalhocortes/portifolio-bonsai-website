import { describe, expect, it } from 'vitest';
import { pageLabel } from '../src/layouts/citations';

describe('página nas citações', () => {
  it('prefixa "p." só quando a página começa por número', () => {
    expect(pageLabel('15', 'p.')).toBe('p. 15');
    expect(pageLabel('86-107', 'p.')).toBe('p. 86-107');
    expect(pageLabel('n. 2, p. 66', 'p.')).toBe('n. 2, p. 66');
    expect(pageLabel('v. 2, p. 55', 'p.')).toBe('v. 2, p. 55');
    expect(pageLabel('n. 19', 'p.')).toBe('n. 19');
    expect(pageLabel('p. 12', 'p.')).toBe('p. 12');
  });
});
