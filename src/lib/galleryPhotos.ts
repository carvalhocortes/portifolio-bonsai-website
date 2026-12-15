import type { ImageMetadata } from 'astro';
import raw from '../data/gallery-photos.yaml?raw';
import { loadData, text, z } from './data';

/** Foto da seção Gallery da Bonsai Today n.º 8, numa ficha de espécie. */
export const galleryPhotoSchema = z.strictObject({
  id: z.string().regex(/^G\d\d$/, 'deve ser G00–G41'),
  /** Página impressa da revista. */
  page: z.number().int().positive(),
  /** Nome científico como a legenda da revista traz. */
  latin: text,
  /** Altura da legenda, em polegadas (largura, com `width`). */
  inches: z.number().positive(),
  /** A revista dá a largura da árvore, não a altura. */
  width: z.boolean().optional(),
  /** Variedade ou cultivar da espécie da ficha: a legenda avisa. */
  variety: z.boolean().optional(),
});

export const galleryPhotosSchema = z.record(z.string(), z.array(galleryPhotoSchema)).default({});

export type GalleryPhoto = z.infer<typeof galleryPhotoSchema> & { image: ImageMetadata };

const entries = loadData('gallery-photos.yaml', raw, galleryPhotosSchema);
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery-photos/bonsai-today-08/*.jpg',
  { eager: true },
);
const byId = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.jpg$/, ''),
    mod.default,
  ]),
);

/** Fotos da Gallery de uma espécie (`key`), na ordem do YAML; sem imagem, a entrada é ignorada. */
export function galleryPhotos(key: string): GalleryPhoto[] {
  return (entries[key] ?? []).flatMap((e) => (byId[e.id] ? [{ ...e, image: byId[e.id] }] : []));
}
