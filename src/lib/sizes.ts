import type { ImageMetadata } from 'astro';
import { parse } from 'yaml';
import raw from '../data/sizes.yaml?raw';
import type { Locale } from '../i18n';
import type { SourceRef } from './styles';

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

interface SizeText {
  name: string;
  height: string;
  handling: string;
  alt: string;
  description: string;
}

export interface SizeEntry {
  japanese: string;
  /** Nome do arquivo em src/assets/generated/, sem extensão. */
  image?: string;
  refs?: SourceRef[];
  pt: SizeText;
  en: SizeText;
  es: SizeText;
}

export const sizes: Record<SizeKey, SizeEntry> = parse(raw);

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
    ...sizes[key][locale],
  }));
}
