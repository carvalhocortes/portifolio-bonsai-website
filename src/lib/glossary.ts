import { parse } from 'yaml';
import raw from '../data/glossary.yaml?raw';
import type { Locale } from '../i18n';

export interface GlossaryEntry {
  japanese?: string;
  related?: string[];
  pt: { term: string; definition: string };
  en: { term: string; definition: string };
  es: { term: string; definition: string };
}

export const glossary: Record<string, GlossaryEntry> = parse(raw);

/** Termos de um idioma, em ordem alfabética. */
export function glossaryFor(locale: Locale) {
  return Object.entries(glossary)
    .map(([key, e]) => ({ key, japanese: e.japanese, related: e.related ?? [], ...e[locale] }))
    .sort((a, b) => a.term.localeCompare(b.term, locale));
}

export function glossaryAnchor(key: string) {
  return `term-${key}`;
}
