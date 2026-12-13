import type { Season } from './calendar';

/** A mesma época no outro hemisfério: o verão daqui é o inverno de lá. */
export const oppositeSeason: Record<Season, Season> = {
  spring: 'autumn',
  summer: 'winter',
  autumn: 'spring',
  winter: 'summer',
};

/** Estação do hemisfério sul pelo mês (0 = janeiro), na mesma divisão do calendário. */
export function currentSeason(month = new Date().getMonth()): Season {
  if (month >= 8 && month <= 10) return 'spring';
  if (month === 11 || month <= 1) return 'summer';
  if (month <= 4) return 'autumn';
  return 'winter';
}
