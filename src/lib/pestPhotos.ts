import type { ImageMetadata } from 'astro';
import raw from '../data/pest-photos.yaml?raw';
import { httpsUrl, loadData, text, z } from './data';

/**
 * Fotos reais de pragas e doenças (Wikimedia Commons), agrupadas pelo id que a figura tinha como
 * imagem pendente (IMG-326…). Usadas na lição de pragas pelo componente PhotoSet.
 */
export const pestPhotoSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'deve ser kebab-case'),
  /** Descrição da foto por idioma (texto alternativo), obrigatória nos três. */
  alt: z.strictObject({ pt: text, en: text, es: text }),
  author: text,
  source: text,
  url: httpsUrl,
  /** Licença livre ("CC BY 4.0", "CC0", "Public domain"). */
  license: text,
  licenseUrl: httpsUrl.optional(),
});

export const pestPhotosSchema = z
  .record(
    z.string().regex(/^IMG-\d{3}$/, 'deve ser um id IMG-000'),
    z.array(pestPhotoSchema).min(1),
  )
  .default({});

export type PestPhoto = z.infer<typeof pestPhotoSchema> & { image: ImageMetadata };

const entries = loadData('pest-photos.yaml', raw, pestPhotosSchema);

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/pest-photos/*.jpg', {
  eager: true,
});
const byId: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.jpg$/, ''),
    mod.default,
  ]),
);

/** Fotos de um grupo (IMG-326…); erro se o grupo não existe ou falta o arquivo de alguma foto. */
export function pestPhotos(set: string): PestPhoto[] {
  const list = entries[set];
  if (!list) throw new Error(`pest-photos.yaml não tem o grupo ${set}.`);
  return list.map((p) => {
    const image = byId[p.id];
    if (!image) throw new Error(`Falta src/assets/pest-photos/${p.id}.jpg (grupo ${set}).`);
    return { ...p, image };
  });
}

/** Todos os grupos, para os testes e os créditos. */
export const allPestPhotoSets = (): Record<string, z.infer<typeof pestPhotoSchema>[]> => entries;
