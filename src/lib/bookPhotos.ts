import type { ImageMetadata } from 'astro';
import raw from '../data/book-photos.yaml?raw';
import { loadData, text, z } from './data';

/** Foto de uma espécie publicada numa obra do acervo, com a página citada. */
export interface BookPhoto {
  image: ImageMetadata;
  source: string;
  page?: number;
}

/** Uma foto por `key` de espécie: a obra (chave de sources.yaml) e a página impressa. */
export const bookPhotosSchema = z
  .record(
    z.string(),
    z.strictObject({ source: text, page: z.number().int().positive().optional() }),
  )
  .default({});

const entries = loadData('book-photos.yaml', raw, bookPhotosSchema);
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/book-photos/*.jpg', {
  eager: true,
});
const byKey = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.jpg$/, ''),
    mod.default,
  ]),
);

export function bookPhoto(key: string): BookPhoto | undefined {
  const entry = entries[key];
  const image = byKey[key];
  if (!entry || !image) return undefined;
  return { image, ...entry };
}
