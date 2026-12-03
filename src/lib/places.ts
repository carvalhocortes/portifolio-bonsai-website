import { parse } from 'yaml';
import raw from '../data/places.yaml?raw';
import { locales, type Locale } from '../i18n';
import { zones, type Zone } from './taxonomy';

/** Tipos de lugar, na ordem do filtro. */
export const placeKinds = ['association', 'club', 'nursery', 'shop', 'school'] as const;
export type PlaceKind = (typeof placeKinds)[number];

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

export interface Place {
  id: string;
  name: string;
  kind: PlaceKind;
  state: StateCode;
  city: string;
  zone: Zone;
  url?: string;
  instagram?: string;
  email?: string;
  /** Data da última conferência, AAAA-MM-DD. */
  checked: string;
}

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
  const errors: string[] = [];
  const text = (field: string) => {
    const value = place[field];
    return typeof value === 'string' && value.trim() !== '';
  };
  for (const field of ['id', 'name', 'kind', 'state', 'city', 'zone', 'checked']) {
    if (!text(field)) errors.push(`falta "${field}"`);
  }
  if (!text('url') && !text('instagram')) errors.push('precisa de "url" ou "instagram"');
  if (text('id') && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(place.id as string))
    errors.push('"id" deve ser kebab-case');
  if (text('kind') && !placeKinds.includes(place.kind as PlaceKind))
    errors.push(`"kind" inválido: ${place.kind}`);
  if (text('state') && !(String(place.state) in brazilianStates))
    errors.push(`UF inválida: ${place.state}`);
  if (text('zone') && !zones.includes(place.zone as Zone))
    errors.push(`"zone" inválida: ${place.zone}`);
  if (text('url') && !/^https:\/\//.test(place.url as string))
    errors.push('"url" deve começar com https://');
  if (text('instagram') && !/^[a-z0-9._]+$/i.test(place.instagram as string))
    errors.push('"instagram" deve ser só o nome do perfil, sem @ nem URL');
  if (text('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(place.email as string))
    errors.push('"email" inválido');
  if (place.meetings !== undefined)
    errors.push('"meetings" é texto: vai em src/i18n/locales/<idioma>/places.ts');
  if (text('checked')) {
    const checked = parseDate(place.checked as string);
    if (!checked) errors.push(`"checked" não é uma data AAAA-MM-DD: ${place.checked}`);
    else if ((place.checked as string) > now) errors.push(`"checked" no futuro: ${place.checked}`);
  }
  return errors;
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

/** Todos os itens do arquivo, como estão (os testes validam). */
export const allPlaces: Place[] = (parse(raw) ?? []).map((p: Place) => ({
  ...p,
  checked: String(p.checked),
}));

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
