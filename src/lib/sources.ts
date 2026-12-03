import { parse } from 'yaml';
import raw from '../data/sources.yaml?raw';
import { locales, type Locale } from '../i18n';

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
  url?: string;
  /**
   * Artigos da Wikipédia, por idioma (título do artigo, como aparece na URL).
   * A chave é o trecho exato do campo `author` que vira link (ex.: "NAKA, John Yoshio"),
   * ou `title` para a própria obra.
   */
  wikipedia?: Record<string, WikipediaLinks>;
}

export type WikipediaLinks = Partial<Record<'pt' | 'en' | 'es', string>>;

/** Link da Wikipédia no idioma da página; sem artigo nesse idioma, usa inglês, português ou espanhol. */
export function wikipediaUrl(links: WikipediaLinks | undefined, locale: 'pt' | 'en' | 'es') {
  if (!links) return undefined;
  const lang = ([locale, 'en', 'pt', 'es'] as const).find((l) => links[l]);
  if (!lang) return undefined;
  const title = links[lang]!.replace(/ /g, '_');
  return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title).replace(/%2C/g, ',')}`;
}

/**
 * Divide o campo `author` em pedaços, marcando os que têm artigo na Wikipédia.
 * Ex.: "NAKA, John Y.; OTA, Richard K." -> [{ text: "NAKA, John Y.", href }, { text: "; OTA, Richard K." }]
 */
export function authorParts(s: Source, locale: 'pt' | 'en' | 'es') {
  const parts: { text: string; href?: string }[] = [{ text: s.author }];
  for (const [name, links] of Object.entries(s.wikipedia ?? {})) {
    if (name === 'title') continue;
    const href = wikipediaUrl(links, locale);
    const i = parts.findIndex((p) => !p.href && p.text.includes(name));
    if (i < 0 || !href) continue;
    const [before, ...rest] = parts[i].text.split(name);
    parts.splice(i, 1, { text: before }, { text: name, href }, { text: rest.join(name) });
  }
  return parts.filter((p) => p.text);
}

export const sources: Record<string, Source> = parse(raw);

export function getSource(key: string): Source {
  const source = sources[key];
  if (!source)
    throw new Error(`Fonte desconhecida: "${key}". Cadastre-a em src/data/sources.yaml.`);
  return source;
}

/** Referência no padrão ABNT, em partes (o título vai em negrito no HTML). */
export function abntParts(key: string, locale: Locale) {
  const s = getSource(key);
  const title = s.subtitle ? `${s.title}: ${s.subtitle}` : s.title;
  // Ex.: "6. ed. São Paulo: Escrituras, 2010."
  const imprint = `${s.place ?? '[S. l.]'}: ${s.publisher ?? '[s. n.]'}, ${s.year ?? '[s. d.]'}.`;
  return {
    author: s.author,
    title,
    imprint: s.edition ? `${s.edition} ${imprint}` : imprint,
    note: (locales[locale].sources as Record<string, string>)[key],
    url: s.url,
  };
}

/** Âncora usada na página de Referências. */
export function sourceAnchor(key: string) {
  return `source-${key}`;
}
