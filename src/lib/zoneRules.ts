/**
 * Converte a classe de Köppen-Geiger de um ponto em uma das cinco zonas do site.
 * As regras valem para o Brasil e vizinhança; fora dali o resultado é só uma comparação.
 * Ver docs/decisions/0016-mapa-de-zonas.md.
 */
import type { Zone } from './taxonomy';

/** Números das classes no mapa de Beck et al. (2023), conforme o legend.txt do conjunto de dados. */
export const koppen = {
  Af: 1,
  Am: 2,
  Aw: 3,
  BWh: 4,
  BSh: 6,
  Csa: 8,
  Csb: 9,
  Cwa: 11,
  Cwb: 12,
  Cfa: 14,
  Cfb: 15,
  Cfc: 16,
} as const;

export interface ZoneGuess {
  zone: Zone;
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

  return null;
}
