import type { ImageMetadata } from 'astro';
import type { Foliage } from './taxonomy';

/**
 * Imagens opcionais: aparecem assim que o arquivo existir.
 * - src/assets/foliage/<categoria>.jpg: ilustração de cada categoria na lista de espécies.
 * - src/assets/botany/<key>.jpg: prancha com folha, flor e fruto (ou cones) de cada espécie.
 */
type Glob = Record<string, { default: ImageMetadata }>;

function byName(files: Glob): Record<string, ImageMetadata> {
  return Object.fromEntries(
    Object.entries(files).map(([path, mod]) => [
      path
        .split('/')
        .pop()!
        .replace(/\.[^.]+$/, ''),
      mod.default,
    ]),
  );
}

const foliageFiles = byName(
  import.meta.glob<{ default: ImageMetadata }>('../assets/foliage/*.{jpg,jpeg,png,webp}', {
    eager: true,
  }),
);
const plateFiles = byName(
  import.meta.glob<{ default: ImageMetadata }>('../assets/botany/*.{jpg,jpeg,png,webp}', {
    eager: true,
  }),
);

export function foliageImage(foliage: Foliage): ImageMetadata | undefined {
  return foliageFiles[foliage];
}

export function botanyPlate(key: string): ImageMetadata | undefined {
  return plateFiles[key];
}
