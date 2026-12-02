import { parse } from 'yaml';
import raw from '../data/sources.yaml?raw';

export interface Source {
  citation: string;
  author: string;
  title: string;
  subtitle?: string;
  edition?: string;
  place?: string;
  publisher?: string;
  year?: number;
  language: 'pt' | 'en' | 'es' | 'fr' | 'it';
  note?: string;
  url?: string;
}

export const sources: Record<string, Source> = parse(raw);

export function getSource(key: string): Source {
  const source = sources[key];
  if (!source)
    throw new Error(`Fonte desconhecida: "${key}". Cadastre-a em src/data/sources.yaml.`);
  return source;
}

/** Referência no padrão ABNT, em partes (o título vai em negrito no HTML). */
export function abntParts(s: Source) {
  const title = s.subtitle ? `${s.title}: ${s.subtitle}` : s.title;
  // Ex.: "6. ed. São Paulo: Escrituras, 2010."
  const imprint = `${s.place ?? '[S. l.]'}: ${s.publisher ?? '[s. n.]'}, ${s.year ?? '[s. d.]'}.`;
  return {
    author: s.author,
    title,
    imprint: s.edition ? `${s.edition} ${imprint}` : imprint,
    note: s.note,
    url: s.url,
  };
}

/** Âncora usada na página de Referências. */
export function sourceAnchor(key: string) {
  return `source-${key}`;
}
