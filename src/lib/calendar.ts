import raw from '../data/calendar.yaml?raw';
import { zones, type Zone } from './taxonomy';
import { locales, type Locale } from '../i18n';
import type { CalendarTaskKey } from '../i18n/types';
import { loadData, pageRef, text, z } from './data';

export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof seasons)[number];

/** Uma tarefa; o texto fica em src/i18n/locales/<idioma>/calendar.ts, na chave `id`. */
const calendarTaskSchema = z.strictObject({
  id: text,
  source: text.optional(),
  page: pageRef.optional(),
  /** Key da lição que ensina a tarefa (PLANO.md, seção 7); o calendário liga para ela. */
  lesson: text.optional(),
});
export type CalendarTask = Omit<z.infer<typeof calendarTaskSchema>, 'id'> & {
  id: CalendarTaskKey;
};

const seasonsSchema = z.strictObject({
  spring: z.array(calendarTaskSchema),
  summer: z.array(calendarTaskSchema),
  autumn: z.array(calendarTaskSchema),
  winter: z.array(calendarTaskSchema),
} satisfies Record<Season, unknown>);

/** Toda zona, com as quatro estações. */
const calendarSchema = z.strictObject(
  Object.fromEntries(zones.map((zone) => [zone, seasonsSchema])) as Record<
    Zone,
    typeof seasonsSchema
  >,
);

/** Tarefas por zona e por estação (hemisfério sul). */
export const calendar = loadData('calendar.yaml', raw, calendarSchema) as Record<
  Zone,
  Record<Season, CalendarTask[]>
>;

export function tasksFor(zone: Zone, season: Season, locale: Locale) {
  return (calendar[zone]?.[season] ?? []).map((t) => ({
    text: locales[locale].calendar[t.id],
    source: t.source,
    page: t.page,
    lesson: t.lesson,
  }));
}
