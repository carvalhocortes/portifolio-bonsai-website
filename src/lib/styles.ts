import raw from '../data/styles.yaml?raw';
import { loadData, sourceRefSchema, text, z } from './data';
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

export type { SourceRef } from './data';

/** Fatos de cada estilo; nome e descrição ficam em src/i18n/locales/<idioma>/styles.ts. */
export const styleEntrySchema = z.strictObject({
  japanese: text,
  refs: z.array(sourceRefSchema).optional(),
});
export type StyleEntry = z.infer<typeof styleEntrySchema>;

/** Um estilo por chave de `styleKeys`, nem mais nem menos. */
export const stylesSchema = z.strictObject(
  Object.fromEntries(styleKeys.map((k) => [k, styleEntrySchema])) as Record<
    StyleKey,
    typeof styleEntrySchema
  >,
);

export const styles: Record<StyleKey, StyleEntry> = loadData('styles.yaml', raw, stylesSchema);

export function stylesFor(locale: Locale) {
  return styleKeys.map((key) => ({
    key,
    japanese: styles[key].japanese,
    refs: styles[key].refs ?? [],
    ...locales[locale].styles[key],
  }));
}
