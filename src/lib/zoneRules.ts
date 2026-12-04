/**
 * Converte a classe de Köppen-Geiger de um ponto em uma das cinco zonas do site.
 * `classify` vale para o Brasil e a vizinhança; `classifyWorld`, para o resto do mundo, onde a
 * zona é uma comparação e os climas frios ficam com nome próprio, sem dados no site.
 * Ver docs/decisions/0016-mapa-de-zonas.md.
 */
import { zones, type Zone } from './taxonomy';

/** Números das classes no mapa de Beck et al. (2023), conforme o legend.txt do conjunto de dados. */
export const koppen = {
  Af: 1,
  Am: 2,
  Aw: 3,
  BWh: 4,
  BWk: 5,
  BSh: 6,
  BSk: 7,
  Csa: 8,
  Csb: 9,
  Csc: 10,
  Cwa: 11,
  Cwb: 12,
  Cwc: 13,
  Cfa: 14,
  Cfb: 15,
  Cfc: 16,
  /** De Dsa (17) a Dfd (28): climas continentais, com inverno de neve. */
  firstD: 17,
  ET: 29,
  EF: 30,
} as const;

/** Climas que o mapa reconhece, mas para os quais o site ainda não tem dicas. */
export const otherClimates = ['coldArid', 'cold', 'polar'] as const;
export type OtherClimate = (typeof otherClimates)[number];
export type Climate = Zone | OtherClimate;
export const climates: readonly Climate[] = [...zones, ...otherClimates];
export const isZone = (climate: string | undefined): climate is Zone =>
  zones.includes(climate as Zone);

export interface ZoneGuess {
  zone: Climate;
  /** Segunda zona plausível, quando o ponto fica numa faixa de transição. */
  alt?: Zone;
}

/**
 * @param code  classe de Köppen (1 a 30; 0 = sem dado)
 * @param lat   latitude em graus (sul negativo)
 * @param lon   longitude em graus (oeste negativo)
 * @param coast distância até o mar, em graus (1° ≈ 111 km)
 */
export function classify(code: number, lat: number, lon: number, coast: number): ZoneGuess | null {
  const k = koppen;
  // Faixa litorânea quente: do Maranhão oriental ao litoral de São Paulo.
  const seaside = coast <= 0.4 && lat < -2 && lon > -49;

  if (code === k.Af || code === k.Am) {
    // Zona da Mata e sul da Bahia: chuva o ano todo, mesmo um pouco longe da praia.
    if (seaside || (lon >= -42 && lat < -5 && coast <= 1.2)) return { zone: 'coastal' };
    if (lat < -16) return coast <= 1 ? { zone: 'highland', alt: 'coastal' } : { zone: 'highland' };
    if (lon >= -44) return { zone: 'coastal', alt: 'semiarid' };
    return { zone: 'equatorial' };
  }

  if (code === k.Aw) {
    if (seaside) return lon < -43.5 ? { zone: 'coastal', alt: 'equatorial' } : { zone: 'coastal' };
    // Savanas da Amazônia (Roraima, sul do Pará, norte de Mato Grosso, oeste do Maranhão).
    if (lat > -2 || (lon < -50 && lat > -12) || (lon < -44.5 && lat > -8)) {
      if (lat < -9) return { zone: 'equatorial', alt: 'highland' };
      return lon > -46.5 ? { zone: 'equatorial', alt: 'semiarid' } : { zone: 'equatorial' };
    }
    // Interior do Nordeste e norte de Minas: seca longa e calor, sem as noites frescas do planalto.
    if (lon >= -44.5 && lat > -17.5)
      return coast <= 1 ? { zone: 'semiarid', alt: 'coastal' } : { zone: 'semiarid' };
    // Cerrado do oeste da Bahia e do sul do Piauí e do Maranhão: planalto, mas já perto do sertão.
    if (lon > -47 && lat > -17.5) return { zone: 'highland', alt: 'semiarid' };
    return coast <= 0.8 ? { zone: 'highland', alt: 'coastal' } : { zone: 'highland' };
  }

  if (code === k.BSh || code === k.BWh)
    return coast <= 0.2 ? { zone: 'semiarid', alt: 'coastal' } : { zone: 'semiarid' };

  // Verão ameno (letra b ou c): altitude. Ao sul de Belo Horizonte, o inverno já traz geada.
  if (code === k.Cfb || code === k.Cwb || code === k.Csb || code === k.Cfc) {
    if (lat >= -19.5) return { zone: 'highland' };
    return lat > -24 ? { zone: 'subtropical', alt: 'highland' } : { zone: 'subtropical' };
  }

  if (code === k.Cfa) {
    // Litoral de São Paulo: o mar segura o frio.
    if (coast <= 0.4 && lat > -25.3) return { zone: 'coastal', alt: 'subtropical' };
    if (lat <= -24 || (lat <= -23.1 && lon <= -49.3))
      return lat > -25 ? { zone: 'subtropical', alt: 'highland' } : { zone: 'subtropical' };
    return lat < -19 ? { zone: 'highland', alt: 'subtropical' } : { zone: 'highland' };
  }

  if (code === k.Cwa || code === k.Csa)
    return lat < -21.5 ? { zone: 'highland', alt: 'subtropical' } : { zone: 'highland' };

  return classifyWorld(code, lat, coast);
}

/**
 * Fora do Brasil não há ajuste por região: só a classe de Köppen, a latitude e a distância até
 * o mar. Entre os trópicos, clima "temperado" é clima de altitude (Bogotá, Nairóbi, Adis Abeba).
 */
export function classifyWorld(code: number, lat: number, coast: number): ZoneGuess | null {
  const k = koppen;
  const tropics = Math.abs(lat) < 23.5;
  const seaside = coast <= 0.4;

  if (code === k.Af || code === k.Am) {
    if (seaside && Math.abs(lat) > 10) return { zone: 'coastal', alt: 'equatorial' };
    return seaside ? { zone: 'equatorial', alt: 'coastal' } : { zone: 'equatorial' };
  }
  if (code === k.Aw)
    return seaside ? { zone: 'coastal', alt: 'highland' } : { zone: 'highland', alt: 'semiarid' };
  if (code === k.BSh || code === k.BWh)
    return coast <= 0.2 ? { zone: 'semiarid', alt: 'coastal' } : { zone: 'semiarid' };
  if (code === k.BSk || code === k.BWk) return { zone: 'coldArid' };

  if (code === k.Csc || code === k.Cwc || code === k.Cfc) return { zone: 'cold' };
  if (code === k.Cwa || code === k.Cwb)
    return tropics
      ? { zone: 'highland', alt: 'subtropical' }
      : { zone: 'subtropical', alt: 'highland' };
  if (code === k.Cfb || code === k.Csb)
    return tropics ? { zone: 'highland', alt: 'subtropical' } : { zone: 'subtropical' };
  if (code === k.Cfa || code === k.Csa)
    return tropics ? { zone: 'highland', alt: 'subtropical' } : { zone: 'subtropical' };

  if (code >= k.firstD && code < k.ET) return { zone: 'cold' };
  if (code === k.ET || code === k.EF) return { zone: 'polar' };
  return null;
}
