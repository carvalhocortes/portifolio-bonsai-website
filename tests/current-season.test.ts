import { describe, expect, it } from 'vitest';
import { currentSeason } from '../src/lib/currentSeason';

describe('currentSeason', () => {
  it('segue as estações do hemisfério sul, nos limites de cada uma', () => {
    const got = Array.from({ length: 12 }, (_, m) => currentSeason(m));
    expect(got).toEqual([
      'summer',
      'summer',
      'autumn',
      'autumn',
      'autumn',
      'winter',
      'winter',
      'winter',
      'spring',
      'spring',
      'spring',
      'summer',
    ]);
  });
});
