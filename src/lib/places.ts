import raw from '../data/places.yaml?raw';
import { loadData, text, z } from './data';
import { locales, type Locale } from '../i18n';
import { zones } from './taxonomy';

/** Tipos de lugar, na ordem do filtro. */
export const placeKinds = ['association', 'club', 'nursery', 'shop', 'school', 'ceramist'] as const;

/** As 27 unidades da federação, com o nome usado na página (igual nos três idiomas). */
export const brazilianStates = {
  AC: 'Acre',
  AL: 'Alagoas',
  AM: 'Amazonas',
  AP: 'Amapá',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  ES: 'Espírito Santo',
  GO: 'Goiás',
  MA: 'Maranhão',
  MG: 'Minas Gerais',
  MS: 'Mato Grosso do Sul',
  MT: 'Mato Grosso',
  PA: 'Pará',
  PB: 'Paraíba',
  PE: 'Pernambuco',
  PI: 'Piauí',
  PR: 'Paraná',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RO: 'Rondônia',
  RR: 'Roraima',
  RS: 'Rio Grande do Sul',
  SC: 'Santa Catarina',
  SE: 'Sergipe',
  SP: 'São Paulo',
  TO: 'Tocantins',
} as const;
export type StateCode = keyof typeof brazilianStates;

/** Um item de places.yaml. Ver os comentários no topo do arquivo. */
export const placeSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, '"id" deve ser kebab-case'),
    name: text,
    kind: z.enum(placeKinds, { error: (i) => `"kind" inválido: ${String(i.input)}` }),
    state: z.enum(Object.keys(brazilianStates) as [StateCode, ...StateCode[]], {
      error: (i) => `UF inválida: ${String(i.input)}`,
    }),
    city: text,
    zone: z.enum(zones, { error: (i) => `"zone" inválida: ${String(i.input)}` }),
    url: z.url({ protocol: /^https$/, error: '"url" deve começar com https://' }).optional(),
    instagram: z
      .string()
      .regex(/^[a-z0-9._]+$/i, '"instagram" deve ser só o nome do perfil, sem @ nem URL')
      .optional(),
    email: z.email({ error: '"email" inválido' }).optional(),
    /** Data da última conferência, AAAA-MM-DD. */
    checked: z
      .union([z.string(), z.date().transform((d) => d.toISOString().slice(0, 10))])
      .refine((v) => parseDate(v), {
        error: (i) => `"checked" não é uma data AAAA-MM-DD: ${String(i.input)}`,
      }),
    meetings: z
      .never({ error: '"meetings" é texto: vai em src/i18n/locales/<idioma>/places.ts' })
      .optional(),
  })
  .refine((p) => p.url || p.instagram, { error: 'precisa de "url" ou "instagram"' });

export type Place = Omit<z.infer<typeof placeSchema>, 'meetings'>;

/**
 * "Quando as coisas costumam acontecer": mês típico (1 a 12) de eventos que se repetem nos lugares
 * da lista, visto nos perfis na data de `agendaChecked`. O texto de cada linha fica em
 * src/i18n/locales/<idioma>/agenda.ts, com o `place` como chave (ADR 0014). Só entra o que a
 * pesquisa viu publicado; nada de data inventada.
 */
export const agenda = [
  { month: 2, place: 'bonsai-mizuno-sp' },
  { month: 5, place: 'museu-do-bonsai-mg' },
  { month: 7, place: 'associacao-paranaense-de-bonsai-pr' },
  { month: 8, place: 'associacao-maringaense-de-bonsai-pr' },
  { month: 10, place: 'confraria-bonsai-de-brasilia-df' },
  { month: 11, place: 'clube-nipon-bonsai-sc' },
  { month: 11, place: 'yamadory-sp' },
  { month: 12, place: 'o-bonsai-pr' },
] as const;
export type AgendaPlace = (typeof agenda)[number]['place'];
export const agendaChecked = '2026-12-13';

/** Um item sem conferência há mais que isso sai da página. */
export const maxAgeMonths = 12;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function parseDate(value: string): Date | undefined {
  if (!datePattern.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value
    ? undefined
    : date;
}

/** Data de hoje (UTC) no mesmo formato de `checked`. */
export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Lista os problemas de um item. Lista vazia = item válido. */
export function validatePlace(place: Record<string, unknown>, now = today()): string[] {
  const result = placeSchema.safeParse(place);
  if (!result.success) {
    return result.error.issues.map((issue) =>
      issue.code === 'invalid_type' && issue.input === undefined
        ? `falta "${issue.path.join('.')}"`
        : issue.message,
    );
  }
  return result.data.checked > now ? [`"checked" no futuro: ${result.data.checked}`] : [];
}

/** true quando a última conferência tem mais de 12 meses. */
export function isStale(place: Pick<Place, 'checked'>, now = today()): boolean {
  const limit = parseDate(now)!;
  limit.setUTCMonth(limit.getUTCMonth() - maxAgeMonths);
  return place.checked < limit.toISOString().slice(0, 10);
}

/** Texto sobre os encontros do lugar (src/i18n/locales/<idioma>/places.ts), se houver. */
export function placeMeetings(id: string, locale: Locale): string | undefined {
  return (locales[locale].places as Record<string, string>)[id];
}

/** Todos os itens do arquivo, validados (um item inválido quebra o build dizendo qual e por quê). */
export const allPlaces: Place[] = loadData('places.yaml', raw, z.array(placeSchema).default([]));

let warned = false;

/**
 * Itens publicados: sem os que passaram de 12 meses sem conferência (o build avisa quais),
 * em ordem de estado (pelo nome) e, dentro dele, de nome.
 */
export function publishedPlaces(now = today()): Place[] {
  const stale = allPlaces.filter((p) => isStale(p, now));
  if (stale.length && !warned) {
    warned = true;
    console.warn(
      `[places] ${stale.length} item(ns) sem conferência há mais de ${maxAgeMonths} meses ficaram fora da página: ${stale.map((p) => `${p.id} (${p.checked})`).join(', ')}`,
    );
  }
  const collator = new Intl.Collator('pt-BR');
  return allPlaces
    .filter((p) => !isStale(p, now))
    .sort(
      (a, b) =>
        collator.compare(brazilianStates[a.state], brazilianStates[b.state]) ||
        collator.compare(a.name, b.name),
    );
}

/** Agrupa por estado, mantendo a ordem de `publishedPlaces`. */
export function placesByState(list: Place[]): { state: StateCode; places: Place[] }[] {
  const groups = new Map<StateCode, Place[]>();
  for (const p of list) groups.set(p.state, [...(groups.get(p.state) ?? []), p]);
  return [...groups].map(([state, places]) => ({ state, places }));
}
