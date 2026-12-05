/**
 * Textos dos diagramas das lições: um arquivo por lição em
 * src/i18n/locales/<idioma>/diagrams/<key-da-lição>.ts, com `export default { … } satisfies DiagramTexts`.
 *
 * O índice de cada idioma (locales/<idioma>/diagrams/index.ts) junta esses arquivos com
 * `import.meta.glob`, então criar um diagrama é só criar arquivos: nenhum arquivo comum é editado.
 * Os testes conferem que os três idiomas têm os mesmos arquivos, diagramas e rótulos.
 */
import type { DiagramTexts } from './types';

/**
 * Transforma o resultado do glob ({ './wiring.ts': {...} }) em { wiring: {...} }, pela key da lição.
 * O próprio índice fica de fora.
 */
export function collectDiagrams(
  modules: Record<string, DiagramTexts>,
): Record<string, DiagramTexts> {
  const byLesson: Record<string, DiagramTexts> = {};
  for (const [path, texts] of Object.entries(modules)) {
    const key = path.replace(/^.*\//, '').replace(/\.ts$/, '');
    if (key === 'index') continue;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key))
      throw new Error(`Arquivo de diagramas com nome inválido: ${path} (use a key da lição).`);
    byLesson[key] = texts;
  }
  return byLesson;
}

/**
 * Lê os arquivos com `import.meta.glob` (resolvido pelo Vite no build e nos testes). Fora do Vite
 * (o script `npm run social`, que roda com tsx), o glob não existe e os diagramas ficam vazios.
 */
export function globDiagrams(
  load: () => Record<string, DiagramTexts>,
): Record<string, DiagramTexts> {
  try {
    return collectDiagrams(load());
  } catch (error) {
    if (error instanceof TypeError) return {};
    throw error;
  }
}
