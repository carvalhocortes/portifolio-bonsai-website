import raw from '../data/glossary.yaml?raw';
import { loadData, text, z } from './data';
import { locales, type Locale } from '../i18n';
import type { GlossaryKey } from '../i18n/types';

/** Fatos de cada termo; o texto (termo e definição) fica em src/i18n/locales/<idioma>/glossary.ts. */
export const glossarySchema = z
  .record(
    z.string(),
    z.strictObject({
      japanese: text.optional(),
      related: z.array(text).optional(),
    }),
  )
  .default({});

const facts = loadData('glossary.yaml', raw, glossarySchema) as Partial<
  Record<GlossaryKey, { japanese?: string; related?: GlossaryKey[] }>
>;

/** Chaves de todos os termos (as do português, que é o original). */
export const glossaryKeys = Object.keys(locales.pt.glossary) as GlossaryKey[];

export function isGlossaryKey(key: string): key is GlossaryKey {
  return key in locales.pt.glossary;
}

/** Termos de um idioma, em ordem alfabética. */
export function glossaryFor(locale: Locale) {
  return glossaryKeys
    .map((key) => ({
      key,
      japanese: facts[key]?.japanese,
      related: facts[key]?.related ?? [],
      ...locales[locale].glossary[key],
    }))
    .sort((a, b) => a.term.localeCompare(b.term, locale));
}

export function glossaryAnchor(key: string) {
  return `term-${key}`;
}
