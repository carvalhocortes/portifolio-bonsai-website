import type { ImageMetadata } from 'astro';
import raw from '../data/photo-sets.yaml?raw';
import { httpsUrl, loadData, text, z } from './data';

/**
 * Grupos de fotos reais de terceiros (Wikimedia Commons, e do Instagram com autorização do autor), mostrados lado
 * a lado pelo componente PhotoSet: pragas e doenças (chave = o id que a figura tinha como imagem pendente,
 * IMG-326…), as artes relacionadas (suiseki, kusamono, shitakusa, kokedama), vasos e exposição.
 */
export const photoSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'deve ser kebab-case'),
    /** Descrição da foto por idioma (texto alternativo), obrigatória nos três. */
    alt: z.strictObject({ pt: text, en: text, es: text }),
    author: text,
    source: text,
    url: httpsUrl,
    /** Licença livre ("CC BY 4.0", "CC0", "Public domain"). */
    license: text.optional(),
    licenseUrl: httpsUrl.optional(),
    /** Sem licença livre: o dono autorizou o uso no site. */
    permission: z.literal('granted').optional(),
  })
  .refine((p) => Boolean(p.license) !== Boolean(p.permission), {
    message:
      'cada foto precisa de `license` (licença livre) ou de `permission: granted`, não dos dois',
  });

export const photoSetsSchema = z
  .record(
    z.string().regex(/^(IMG-\d{3}|[a-z]+(-[a-z]+)*)$/, 'deve ser um id IMG-000 ou kebab-case'),
    z.array(photoSchema).min(1),
  )
  .default({});

export type SetPhoto = z.infer<typeof photoSchema> & { image: ImageMetadata };

const entries = loadData('photo-sets.yaml', raw, photoSetsSchema);

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photo-sets/*.jpg', {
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
export function photoSet(set: string): SetPhoto[] {
  const list = entries[set];
  if (!list) throw new Error(`photo-sets.yaml não tem o grupo ${set}.`);
  return list.map((p) => {
    const image = byId[p.id];
    if (!image) throw new Error(`Falta src/assets/photo-sets/${p.id}.jpg (grupo ${set}).`);
    return { ...p, image };
  });
}

/** Todos os grupos, para os testes e os créditos. */
export const allPhotoSets = (): Record<string, z.infer<typeof photoSchema>[]> => entries;
