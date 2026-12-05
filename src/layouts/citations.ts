/**
 * Citações numeradas por página (ADR 0017).
 *
 * Cada obra citada numa página recebe um número, na ordem em que aparece pela primeira vez. A chamada no texto
 * (`<Ref>`) mostra só o número; a página da obra vai no rótulo acessível, na dica e na lista de fontes do fim da
 * página (`SourceList`), que tem um link de volta para cada página citada.
 *
 * A view monta a lista antes de renderizar o corpo (lendo as tags `<Ref>`, `<Quote>` e `<Figure>` do texto-fonte
 * e somando as referências que ela mesma imprime) e a guarda em `Astro.locals`. Assim a numeração não depende da
 * ordem em que o Astro renderiza os componentes e tudo funciona sem JavaScript.
 */

export interface CitationRef {
  source: string;
  page?: string | number;
}

export interface CitedWork {
  key: string;
  n: number;
  /** Páginas citadas, na ordem em que aparecem ('' = obra citada sem página). */
  pages: string[];
}

export interface Citations {
  works: CitedWork[];
  /** Quantas chamadas de cada (obra, página) já foram impressas, para dar um id único a cada uma. */
  printed: Map<string, number>;
}

const LOCALS_KEY = 'nebariCitations';

/** Referências das tags com `source="…"` no texto-fonte de um MDX, na ordem em que aparecem. */
export function refsInMdx(body: string | undefined): CitationRef[] {
  const refs: CitationRef[] = [];
  for (const [, attrs] of (body ?? '').matchAll(/<(?:Ref|Quote|Figure)\b([^>]*?)\/?>/g)) {
    const source = attrs.match(/\bsource=(?:"([^"]+)"|'([^']+)'|\{\s*['"]([^'"]+)['"]\s*\})/);
    if (!source) continue;
    const page = attrs.match(/\bpage=(?:"([^"]*)"|'([^']*)'|\{\s*(?:['"]([^'"]*)['"]|(\d+))\s*\})/);
    refs.push({
      source: source[1] ?? source[2] ?? source[3],
      page: page ? (page[1] ?? page[2] ?? page[3] ?? page[4]) : undefined,
    });
  }
  return refs;
}

export function createCitations(refs: CitationRef[]): Citations {
  const works: CitedWork[] = [];
  for (const { source, page } of refs) {
    let work = works.find((w) => w.key === source);
    if (!work) {
      work = { key: source, n: works.length + 1, pages: [] };
      works.push(work);
    }
    const p = pageText(page);
    if (!work.pages.includes(p)) work.pages.push(p);
  }
  return { works, printed: new Map() };
}

/** Guarda as citações da página para os `<Ref>` e a `SourceList` da mesma renderização. */
export function provideCitations(locals: object, refs: CitationRef[]): Citations {
  const citations = createCitations(refs);
  (locals as Record<string, unknown>)[LOCALS_KEY] = citations;
  return citations;
}

export function pageCitations(locals: object): Citations | undefined {
  return (locals as Record<string, Citations | undefined>)[LOCALS_KEY];
}

export function pageText(page: string | number | undefined) {
  return page === undefined ? '' : String(page).trim();
}

/**
 * Página como aparece ao leitor: "p. 15" para número ou intervalo; o resto ("n. 2, p. 66", "v. 2, p. 55",
 * "n. 19") já traz a própria abreviação e sai como está. `abbr` é a abreviação do idioma ("p.").
 */
export function pageLabel(page: string, abbr: string) {
  return /^\d/.test(page) ? `${abbr} ${page}` : page;
}

const slug = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Âncora do item da obra na lista de fontes. */
export const workAnchor = (n: number) => `ref-${n}`;

/** Âncora da primeira chamada de uma (obra, página); a lista de fontes volta para ela. */
export function citeAnchor(n: number, page: string, occurrence = 1) {
  const p = page ? `-${slug(page)}` : '';
  return `cite-${n}${p}${occurrence > 1 ? `-${occurrence}` : ''}`;
}

/** Registra mais uma chamada impressa e devolve o número da obra e a âncora desta chamada. */
export function nextCite(citations: Citations, source: string, page: string | number | undefined) {
  const work = citations.works.find((w) => w.key === source);
  if (!work) return undefined;
  const p = pageText(page);
  const id = `${source}|${p}`;
  const occurrence = (citations.printed.get(id) ?? 0) + 1;
  citations.printed.set(id, occurrence);
  return { n: work.n, anchor: citeAnchor(work.n, p, occurrence) };
}
