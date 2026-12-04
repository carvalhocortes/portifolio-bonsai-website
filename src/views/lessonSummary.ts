/**
 * Dados do índice da trilha tirados do texto-fonte de cada lição (sem mudar o schema):
 * a primeira imagem e as lições citadas na seção "Antes de começar".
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

/** Título da seção de pré-requisitos nos três idiomas ("Antes de começar", "Before you start"…). */
const BEFORE =
  /^##\s+(?:antes|before|o que (?:você )?precisa saber|what you need to know|lo que necesitas saber)/im;

/** Links internos da seção "Antes de começar" (vazio se a lição não tiver essa seção), com barra no fim. */
export function prerequisiteLinks(body: string | undefined): string[] {
  const text = body ?? '';
  const start = text.search(BEFORE);
  if (start < 0) return [];
  const rest = text.slice(start).replace(/^.*\n/, '');
  const end = rest.search(/^##\s/m);
  const section = end >= 0 ? rest.slice(0, end) : rest;
  const links = [...section.matchAll(/\]\((\/[^)#?\s]*)/g)].map(([, href]) =>
    href.endsWith('/') ? href : `${href}/`,
  );
  return [...new Set(links)];
}
