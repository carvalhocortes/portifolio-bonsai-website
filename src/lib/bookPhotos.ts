import type { ImageMetadata } from 'astro';
import { parse } from 'yaml';
import raw from '../data/book-photos.yaml?raw';

/** Foto de uma espécie publicada numa obra do acervo, com a página citada. */
export interface BookPhoto {
  image: ImageMetadata;
  source: string;
  page?: number;
}

const entries: Record<string, { source: string; page?: number }> = parse(raw) ?? {};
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
