/**
 * Dados do índice da trilha tirados do texto-fonte de cada lição (sem mudar o schema):
 * a primeira imagem.
 */
import type { ImageMetadata } from 'astro';

/**
 * Primeira imagem usada no texto (`src={img}` ou `img={img}`), resolvida pelo import do topo do MDX.
 * `images` vem de um import.meta.glob de '../assets/**' feito na view.
 */
export function firstImage(
  body: string | undefined,
  images: Record<string, { default: ImageMetadata }>,
): ImageMetadata | undefined {
  const text = body ?? '';
  const used = text.match(/\b(?:src|img)=\{(\w+)\}/)?.[1];
  if (!used) return undefined;
  const from = text.match(new RegExp(`import\\s+${used}\\s+from\\s+['"]([^'"]+)['"]`))?.[1];
  const path = from?.match(/assets\/(.+)$/)?.[1];
  return path ? images[`../assets/${path}`]?.default : undefined;
}
