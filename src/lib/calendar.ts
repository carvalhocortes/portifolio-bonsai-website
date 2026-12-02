import { parse } from 'yaml';
import raw from '../data/calendar.yaml?raw';
import type { Zone } from './taxonomy';
import type { Locale } from '../i18n';
import type { SourceRef } from './styles';

export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof seasons)[number];

export interface CalendarTask extends Partial<SourceRef> {
  pt: string;
  en: string;
  es: string;
}

/** Tarefas por zona e por estação (hemisfério sul). */
export const calendar: Record<Zone, Record<Season, CalendarTask[]>> = parse(raw);

export function tasksFor(zone: Zone, season: Season, locale: Locale) {
  return (calendar[zone]?.[season] ?? []).map((t) => ({
    text: t[locale],
    source: t.source,
    page: t.page,
  }));
}
