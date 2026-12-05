/**
 * Lista as ilustrações previstas que ainda não foram geradas: todo `pending="IMG-…"` dos MDX
 * (em <Figure>, <Step> e nos quadros de <Compare>).
 *
 *   npm run images:pending
 *
 * Para cada id mostra onde ele aparece, se já há prompt (bloco `#### IMG-…` em docs/prompts-melhorias.md ou
 * `### IMG-…` em docs/prompts-de-imagem.md) e se o arquivo já chegou em src/assets/generated/ (aí é hora de
 * trocar `pending="IMG-…"` pela imagem importada). Refação (bloco com a linha "Refaz:"): o arquivo antigo
 * continua em src/assets/generated/ até o novo chegar por cima dele, então a lição segue pendente.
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

const promptFiles = ['docs/prompts-melhorias.md', 'docs/prompts-de-imagem.md'].filter((f) =>
  existsSync(join(root, f)),
);
const prompts = promptFiles.map((f) => [f, readFileSync(join(root, f), 'utf8')] as const);

/** Bloco do prompt de um id: do título `### IMG-…` ou `#### IMG-…` até o próximo título. */
function promptBlock(text: string, id: string): string | undefined {
  const start = text.search(new RegExp(`^#{3,4} ${id} `, 'm'));
  if (start < 0) return undefined;
  const body = text.indexOf('\n', start) + 1;
  const next = text.slice(body).search(/^#{2,4} /m);
  return next < 0 ? text.slice(start) : text.slice(start, body + next);
}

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
  const found = prompts
    .map(([file, text]) => [file, promptBlock(text, id)] as const)
    .find(([, block]) => block);
  const [prompt, block] = found ?? [];
  const redo = Boolean(block && /^Refaz:/m.test(block));
  const arrived = existsSync(join(root, `src/assets/generated/${id}.jpg`));
  if (!prompt) missingPrompt++;
  const status = !prompt
    ? 'SEM PROMPT'
    : redo
      ? `refazer (o arquivo antigo fica até o novo chegar): prompt em ${prompt}`
      : arrived
        ? 'arquivo já existe: troque pending pela imagem'
        : `prompt em ${prompt}`;
  console.log(`${id}  ${status}`);
  for (const file of uses.get(id)!) console.log(`    ${file}`);
}
console.log(`\n${ids.length} imagens pendentes; ${missingPrompt} sem prompt.`);
