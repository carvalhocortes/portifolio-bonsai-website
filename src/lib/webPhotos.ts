import type { ImageMetadata } from 'astro';
import raw from '../data/web-photos.yaml?raw';
import { styleKeys } from './styles';
import { sizeKeys } from './sizes';
import { httpsUrl, loadData, text, z } from './data';

/** Foto de um exemplar de outra fonte (Commons, Flickr, sites), com crédito ao autor. */
export const webPhotoSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'deve ser kebab-case'),
  author: text,
  source: text,
  url: httpsUrl,
  /** Licença livre (ex.: "CC BY-SA 4.0"); ausente quando a foto entra por autorização do dono. */
  license: text.optional(),
  licenseUrl: httpsUrl.optional(),
  permission: z.enum(['granted', 'pending']).optional(),
  /** Onde pedir ou registrar a autorização (página de contato do dono ou outra via; não aparece no site). */
  contact: text.optional(),
  // inspiracao: campos opcionais, preenchidos só quando dá para afirmar.
  /** Estilo clássico (key de styles.yaml). */
  style: z.enum(styleKeys).optional(),
  /** Classe de tamanho (key de sizes.yaml). */
  size: z.enum(sizeKeys).optional(),
  /** Coleção ou exposição onde a árvore estava. */
  collection: text.optional(),
  /** Ano da foto. */
  year: z.number().int().min(1900).max(2100).optional(),
  /** Agrupa fotos da mesma árvore em anos diferentes. */
  progression: text.optional(),
  /**
   * `detail`: a espécie fora do vaso (flor, folha, broto, árvore adulta). Fica num bloco próprio da
   * galeria e não aparece como exemplar na ficha. Sem o campo, a foto é de um bonsai.
   */
  kind: z.literal('detail').optional(),
  /** Descrição da foto por idioma (texto alternativo); sem ela, a ficha usa o nome da espécie. */
  alt: z.strictObject({ pt: text.optional(), en: text.optional(), es: text.optional() }).optional(),
});

/** Fotos por `key` de espécie. */
export const webPhotosSchema = z.record(z.string(), z.array(webPhotoSchema)).default({});

export type WebPhoto = z.infer<typeof webPhotoSchema> & { image: ImageMetadata };

/** Foto de bonsai (exemplar), em oposição às de detalhe da espécie. */
export const isSpecimen = (p: Pick<WebPhoto, 'kind'>) => p.kind !== 'detail';

type Entry = Omit<WebPhoto, 'image'>;
const entries: Record<string, Entry[]> = loadData('web-photos.yaml', raw, webPhotosSchema);
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/web-photos/*.jpg', {
  eager: true,
});
const byId = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.jpg$/, ''),
    mod.default,
  ]),
);

const publishable = (e: Entry) =>
  Boolean(e.license || e.permission === 'granted') && Boolean(byId[e.id]);

/** Todas as fotos publicáveis, com a espécie (key), para os créditos nas Referências. */
export function allWebPhotos(): (Entry & { species: string })[] {
  return Object.entries(entries).flatMap(([species, list]) =>
    list.filter(publishable).map((e) => ({ ...e, species })),
  );
}

/** Âncora do crédito de um autor de fotos na página de Referências. */
export const photoAnchor = (author: string) =>
  `foto-${author
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;

/** Só entram fotos de licença livre ou autorizadas pelo dono. */
export function webPhotos(key: string): WebPhoto[] {
  return (entries[key] ?? [])
    .filter((e) => e.license || e.permission === 'granted')
    .flatMap((e) => (byId[e.id] ? [{ ...e, image: byId[e.id] }] : []));
}

/**
 * Separa as fotos de uma espécie em avulsas e progressões (a mesma árvore em anos diferentes,
 * em ordem cronológica). Uma progressão só vale com duas fotos ou mais; com uma só, a foto volta
 * para as avulsas.
 */
export function splitProgressions<T extends Pick<WebPhoto, 'progression' | 'year'>>(
  photos: T[],
): { single: T[]; progressions: { id: string; photos: T[] }[] } {
  const groups = new Map<string, T[]>();
  for (const p of photos) {
    if (p.progression) groups.set(p.progression, [...(groups.get(p.progression) ?? []), p]);
  }
  const progressions = [...groups]
    .filter(([, list]) => list.length >= 2)
    .map(([id, list]) => ({ id, photos: [...list].sort((a, b) => (a.year ?? 0) - (b.year ?? 0)) }));
  const inProgression = new Set(progressions.flatMap((g) => g.photos));
  return { single: photos.filter((p) => !inProgression.has(p)), progressions };
}
