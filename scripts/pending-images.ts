/**
 * Lista as ilustrações previstas que ainda não foram geradas: todo `pending="IMG-…"` dos MDX
 * (em <Figure>, <Step> e nos quadros de <Compare>).
 *
 *   npm run images:pending
 *
 * Para cada id mostra onde ele aparece, se já há prompt (docs/prompts-pendentes/*.md,
 * docs/prompts-melhorias.md ou docs/prompts-de-imagem.md) e se o arquivo já chegou em
 * src/assets/generated/ (aí é hora de trocar `pending="IMG-…"` pela imagem importada).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { findPendingIds } from '../src/lib/pendingImages';

const root = join(import.meta.dirname, '..');

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory()
      ? mdxFiles(join(dir, d.name))
      : d.name.endsWith('.mdx')
        ? [join(dir, d.name)]
        : [],
  );
}

const promptFiles = [
  ...(existsSync(join(root, 'docs/prompts-pendentes'))
    ? readdirSync(join(root, 'docs/prompts-pendentes'))
        .filter((f) => f.endsWith('.md') && f !== 'README.md')
        .map((f) => join('docs/prompts-pendentes', f))
    : []),
  'docs/prompts-melhorias.md',
  'docs/prompts-de-imagem.md',
].filter((f) => existsSync(join(root, f)));
const prompts = promptFiles.map((f) => [f, readFileSync(join(root, f), 'utf8')] as const);

const uses = new Map<string, Set<string>>();
for (const file of [...mdxFiles(join(root, 'src/content')), ...mdxFiles(join(root, 'src/pages'))]) {
  for (const id of findPendingIds(readFileSync(file, 'utf8'))) {
    if (!uses.has(id)) uses.set(id, new Set());
    uses.get(id)!.add(relative(root, file));
  }
}

const ids = [...uses.keys()].sort();
if (!ids.length) {
  console.log('Nenhuma imagem pendente.');
  process.exit(0);
}
let missingPrompt = 0;
for (const id of ids) {
  const prompt = prompts.find(([, text]) => text.includes(`### ${id} `))?.[0];
  const arrived = existsSync(join(root, `src/assets/generated/${id}.jpg`));
  if (!prompt) missingPrompt++;
  const status = arrived
    ? 'arquivo já existe: troque pending pela imagem'
    : prompt
      ? `prompt em ${prompt}`
      : 'SEM PROMPT';
  console.log(`${id}  ${status}`);
  for (const file of uses.get(id)!) console.log(`    ${file}`);
}
console.log(`\n${ids.length} imagens pendentes; ${missingPrompt} sem prompt.`);
