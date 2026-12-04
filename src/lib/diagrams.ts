/**
 * Contrato entre <Diagram> (a moldura) e o desenho de cada diagrama de lição, que fica em
 * src/components/diagrams/<key-da-lição>/<nome>.astro. Ver o comentário de Diagram.astro.
 */
import type { DiagramText } from '../i18n/types';

/** O que todo desenho recebe da moldura: os textos do idioma da página. */
export interface DiagramDrawingProps extends DiagramText {
  /** Rótulos do desenho já no idioma da página (vazio se o diagrama não tiver). */
  labels: Record<string, string>;
}

/** Separa "wiring/anchor" em key da lição e nome do diagrama. */
export function parseDiagramId(id: string): { lesson: string; name: string } {
  const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(id);
  if (!match)
    throw new Error(
      `Diagrama com id inválido: "${id}". Use "<key-da-lição>/<nome>", como "wiring/anchor".`,
    );
  return { lesson: match[1], name: match[2] };
}
