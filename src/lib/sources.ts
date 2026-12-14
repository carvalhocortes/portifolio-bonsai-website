import raw from '../data/sources.yaml?raw';
import { locales, type Locale } from '../i18n';
import { httpsUrl, loadData, text, z } from './data';

const wikipediaLinksSchema = z.strictObject({
  pt: text.optional(),
  en: text.optional(),
  es: text.optional(),
});
export type WikipediaLinks = z.infer<typeof wikipediaLinksSchema>;

export const sourceSchema = z.strictObject({
  citation: text,
  author: text,
  title: text,
  /**
   * Obra sem autor, com entrada pelo título (ABNT): `author` é a primeira palavra (ou o começo) do título, em
   * maiúsculas, e `title` o resto. Sai "ÁGUA: como, quanto, quando molhar", sem negrito.
   */
  entry: z.literal('title').optional(),
  subtitle: text.optional(),
  edition: text.optional(),
  place: text.optional(),
  publisher: text.optional(),
  year: z.number().int().min(1000).max(2100).optional(),
  /** Artigo de revista (ABNT): `title` é o do artigo; o periódico sai em negrito, com `issue`, `pages` e `year`. */
  periodical: text.optional(),
  issue: z.union([z.number().int().positive(), text]).optional(),
  pages: text.optional(),
  language: z.enum(['pt', 'en', 'es', 'fr', 'it']),
  url: httpsUrl.optional(),
  /**
   * Artigos da Wikipédia, por idioma (título do artigo, como aparece na URL).
   * A chave é o trecho exato do campo `author` que vira link (ex.: "NAKA, John Yoshio"),
   * ou `title` para a própria obra.
   */
  wikipedia: z.record(z.string(), wikipediaLinksSchema).optional(),
});
export type Source = z.infer<typeof sourceSchema>;

/** Uma obra por chave (a usada em <Ref source="...">). */
const sourcesSchema = z.record(z.string().regex(/^[a-z0-9-]+$/), sourceSchema);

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

export const sources: Record<string, Source> = loadData('sources.yaml', raw, sourcesSchema);

export function getSource(key: string): Source {
  const source = sources[key];
  if (!source)
    throw new Error(`Fonte desconhecida: "${key}". Cadastre-a em src/data/sources.yaml.`);
  return source;
}

/** Edição, local, editora e ano que existem, sem marcador para o que falta ("" se não há nenhum). */
export function briefImprint(s: Pick<Source, 'edition' | 'place' | 'publisher' | 'year'>) {
  const where = [s.place, s.publisher].filter(Boolean).join(': ');
  const text = [s.edition, [where, s.year].filter(Boolean).join(', ')].filter(Boolean).join(' ');
  return !text || text.endsWith('.') ? text : `${text}.`;
}

/** Local, "n. X", "p. Y" e ano que existem, separados por vírgula ("n. 18, p. 18-25, 1992."). */
export function articleImprint(s: Pick<Source, 'place' | 'issue' | 'pages' | 'year'>) {
  const parts = [s.place, s.issue != null && `n. ${s.issue}`, s.pages && `p. ${s.pages}`, s.year];
  return `${parts.filter(Boolean).join(', ')}.`;
}

/** "Bonsai Today, n. 18": o periódico e o número, para os créditos. */
export function periodicalLabel(key: string) {
  const s = getSource(key);
  return [s.periodical ?? s.title, s.issue != null && `n. ${s.issue}`].filter(Boolean).join(', ');
}

/** "." só quando o texto ainda não termina em ponto, "!" ou "?" (evita "palmé!." e "Josep M..").  */
export function endDot(text: string) {
  return /[.!?]$/.test(text) ? '' : '.';
}

/** Referência no padrão ABNT, em partes (o título vai em negrito no HTML). */
export function abntParts(key: string, locale: Locale) {
  const s = getSource(key);
  const title = s.subtitle ? `${s.title}: ${s.subtitle}` : s.title;
  // Ex.: "6. ed. São Paulo: Escrituras, 2010."
  const imprint = `${s.place ?? '[S. l.]'}: ${s.publisher ?? '[s. n.]'}, ${s.year ?? '[s. d.]'}.`;
  return {
    author: s.author,
    titleEntry: s.entry === 'title',
    title,
    periodical: s.periodical,
    imprint: s.periodical ? articleImprint(s) : s.edition ? `${s.edition} ${imprint}` : imprint,
    /** Sem os marcadores [S. l.], [s. n.] e [s. d.]: é a forma das fontes no fim de cada página. */
    brief: s.periodical ? articleImprint(s) : briefImprint(s),
    note: (locales[locale].sources as Record<string, string>)[key],
    url: s.url,
  };
}

/** Âncora usada na página de Referências. */
export function sourceAnchor(key: string) {
  return `source-${key}`;
}
