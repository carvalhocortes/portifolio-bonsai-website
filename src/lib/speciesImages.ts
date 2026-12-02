import type { ImageMetadata } from 'astro';

/**
 * Retratos das espécies: src/assets/species/<key>.(jpg|png|webp).
 * Basta salvar o arquivo com a `key` da ficha para ele aparecer na ficha e na lista.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/species/*.{jpg,jpeg,png,webp}',
  {
    eager: true,
  },
);

const byKey = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

export function speciesImage(key: string): ImageMetadata | undefined {
  return byKey[key];
}
