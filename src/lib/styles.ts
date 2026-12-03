import { parse } from 'yaml';
import raw from '../data/styles.yaml?raw';
import { locales, type Locale } from '../i18n';

/** Estilos clássicos na ordem em que aparecem na página de estilos. */
export const styleKeys = [
  'chokkan',
  'moyogi',
  'shakan',
  'fukinagashi',
  'bunjin',
  'hokidachi',
  'han-kengai',
  'kengai',
  'sokan',
  'kabudachi',
  'yose-ue',
  'ikadabuki',
  'ishitsuki',
  'neagari',
] as const;
export type StyleKey = (typeof styleKeys)[number];

/** Uma referência a uma obra de src/data/sources.yaml, com página opcional. */
export interface SourceRef {
  source: string;
  page?: string | number;
}

/** Fatos de cada estilo; nome e descrição ficam em src/i18n/locales/<idioma>/styles.ts. */
export interface StyleEntry {
  japanese: string;
  refs?: SourceRef[];
}

export const styles: Record<StyleKey, StyleEntry> = parse(raw);

export function stylesFor(locale: Locale) {
  return styleKeys.map((key) => ({
    key,
    japanese: styles[key].japanese,
    refs: styles[key].refs ?? [],
    ...locales[locale].styles[key],
  }));
}
