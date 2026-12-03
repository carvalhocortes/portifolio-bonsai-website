import { parse } from 'yaml';
import raw from '../data/calendar.yaml?raw';
import type { Zone } from './taxonomy';
import { locales, type Locale } from '../i18n';
import type { CalendarTaskKey } from '../i18n/types';
import type { SourceRef } from './styles';

export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof seasons)[number];

/** Uma tarefa; o texto fica em src/i18n/locales/<idioma>/calendar.ts, na chave `id`. */
export interface CalendarTask extends Partial<SourceRef> {
  id: CalendarTaskKey;
}

/** Tarefas por zona e por estação (hemisfério sul). */
export const calendar: Record<Zone, Record<Season, CalendarTask[]>> = parse(raw);

export function tasksFor(zone: Zone, season: Season, locale: Locale) {
  return (calendar[zone]?.[season] ?? []).map((t) => ({
    text: locales[locale].calendar[t.id],
    source: t.source,
    page: t.page,
  }));
}
