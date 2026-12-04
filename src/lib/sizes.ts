import type { ImageMetadata } from 'astro';
import raw from '../data/sizes.yaml?raw';
import { locales, type Locale } from '../i18n';
import { loadData, sourceRefSchema, text, z } from './data';

/** Classes de tamanho, da menor para a maior, na ordem da página de tamanhos. */
export const sizeKeys = [
  'keshitsubu',
  'mame',
  'shohin',
  'katade-mochi',
  'chumono',
  'omono',
  'hachi-uye',
] as const;
export type SizeKey = (typeof sizeKeys)[number];

/** Fatos de cada classe; os textos ficam em src/i18n/locales/<idioma>/sizes.ts. */
export const sizeEntrySchema = z.strictObject({
  japanese: text,
  /** Nome do arquivo em src/assets/generated/, sem extensão. */
  image: z
    .string()
    .regex(/^IMG-\d{3}$/, 'deve ser um id de ilustração (IMG-000)')
    .optional(),
  refs: z.array(sourceRefSchema).optional(),
});
export type SizeEntry = z.infer<typeof sizeEntrySchema>;

/** Uma classe por chave de `sizeKeys`, nem mais nem menos. */
export const sizesSchema = z.strictObject(
  Object.fromEntries(sizeKeys.map((k) => [k, sizeEntrySchema])) as Record<
    SizeKey,
    typeof sizeEntrySchema
  >,
);

export const sizes: Record<SizeKey, SizeEntry> = loadData('sizes.yaml', raw, sizesSchema);

/** Ilustrações geradas. Uma classe só mostra imagem quando o arquivo já existe. */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/generated/*.{jpg,jpeg,png,webp}',
  { eager: true },
);
const images = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

export function generatedImage(name: string | undefined): ImageMetadata | undefined {
  return name ? images[name] : undefined;
}

/** Imagem geral que compara todos os tamanhos. */
export const sizesOverviewImage = 'IMG-050';

export function sizesFor(locale: Locale) {
  return sizeKeys.map((key) => ({
    key,
    japanese: sizes[key].japanese,
    image: generatedImage(sizes[key].image),
    refs: sizes[key].refs ?? [],
    ...locales[locale].sizes[key],
  }));
}
