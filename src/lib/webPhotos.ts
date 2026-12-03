import type { ImageMetadata } from 'astro';
import { parse } from 'yaml';
import raw from '../data/web-photos.yaml?raw';

/** Foto de um exemplar de outra fonte (Commons, Flickr, sites), com crédito ao autor. */
export interface WebPhoto {
  id: string;
  image: ImageMetadata;
  author: string;
  source: string;
  url: string;
  /** Licença livre (ex.: "CC BY-SA 4.0"); ausente quando a foto entra por autorização do dono. */
  license?: string;
  licenseUrl?: string;
  permission?: 'granted' | 'pending';
}

type Entry = Omit<WebPhoto, 'image'>;
const entries: Record<string, Entry[]> = parse(raw) ?? {};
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

/** Só entram fotos de licença livre ou autorizadas pelo dono. */
export function webPhotos(key: string): WebPhoto[] {
  return (entries[key] ?? [])
    .filter((e) => e.license || e.permission === 'granted')
    .flatMap((e) => (byId[e.id] ? [{ ...e, image: byId[e.id] }] : []));
}
