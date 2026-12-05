/**
 * Imagens previstas que ainda não foram geradas. Uma lição pode marcar o lugar de uma ilustração
 * com `pending="IMG-204"` (em <Figure>, <Step> ou num quadro de <Compare>); o site mostra um
 * marcador discreto até o arquivo existir. Quando a imagem chegar em src/assets/generated/,
 * troca-se `pending="IMG-204"` por `src={img204}` (ou `img={img204}`) com o import no topo do MDX.
 */

/** Id de ilustração do site: IMG- seguido de três ou mais dígitos. */
export const pendingIdPattern = /^IMG-\d{3,}$/;

/** Proporção "largura:altura" (ex.: "4:5") em CSS `aspect-ratio` ("4 / 5"). */
export function aspectRatio(ratio: string): string {
  const match = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(ratio.trim());
  if (!match) throw new Error(`Proporção inválida: "${ratio}". Use "largura:altura", como "4:5".`);
  return `${match[1]} / ${match[2]}`;
}

/** Confere o id pendente e devolve-o; erro claro no build se vier fora do padrão. */
export function checkPendingId(id: string): string {
  if (!pendingIdPattern.test(id))
    throw new Error(
      `Imagem pendente com id inválido: "${id}". Use o id do prompt, como "IMG-204".`,
    );
  return id;
}

/** Ids pendentes citados num texto MDX: `pending="IMG-204"` ou `pending: 'IMG-204'`. */
export function findPendingIds(mdx: string): string[] {
  return [...mdx.matchAll(/\bpending\s*[=:]\s*\{?\s*["'](IMG-[^"']+)["']/g)].map((m) => m[1]);
}
