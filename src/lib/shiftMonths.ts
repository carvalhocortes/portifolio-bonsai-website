import type { Locale } from '../i18n';

const tags: Record<Locale, string> = { pt: 'pt-BR', en: 'en', es: 'es' };

/** Os doze meses por extenso no idioma ("janeiro", "January", "enero"). */
function monthNames(locale: Locale) {
  const format = new Intl.DateTimeFormat(tags[locale], { month: 'long', timeZone: 'UTC' });
  return Array.from({ length: 12 }, (_, m) => format.format(Date.UTC(2020, m, 15)));
}

export type MonthSegment = string | { south: string; north: string };

/**
 * Parte o texto nos meses citados e dá a cada um o mês seis meses depois, para o leitor do
 * hemisfério norte ("em agosto" vira "em fevereiro"). Mantém a maiúscula de início de frase.
 */
export function monthSegments(text: string, locale: Locale): MonthSegment[] {
  const names = monthNames(locale);
  const lower = names.map((n) => n.toLowerCase());
  const pattern = new RegExp(`(?<![\\p{L}])(${names.join('|')})(?![\\p{L}])`, 'giu');
  const out: MonthSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const south = match[0];
    const shifted = names[(lower.indexOf(south.toLowerCase()) + 6) % 12];
    const capital = south[0] !== south[0].toLowerCase();
    const north = capital ? shifted[0].toUpperCase() + shifted.slice(1) : shifted;
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push({ south, north });
    last = match.index + south.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** O texto com os meses já trocados para o hemisfério norte. */
export function toNorth(text: string, locale: Locale): string {
  return monthSegments(text, locale)
    .map((part) => (typeof part === 'string' ? part : part.north))
    .join('');
}
