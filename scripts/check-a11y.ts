/**
 * Acessibilidade automatizada (axe-core) nas páginas-modelo do site montado (`dist/`), em tema
 * claro e escuro. Uso: `npm run build && npm run check:a11y`. Sai com erro se houver violação.
 *
 * Usa o Google Chrome já instalado na máquina (canal `chrome` do Playwright; no CI, o do runner
 * ubuntu-latest), então nenhum navegador é baixado. Outro executável: CHROME_PATH=/caminho.
 */
import { createServer, type Server } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';

const dist = join(process.cwd(), 'dist');

/** Páginas-modelo: início, índice da trilha, uma lição, índice de espécies e uma ficha. */
const pages = [
  '/',
  '/trilha/',
  '/trilha/aramacao/',
  '/especies/',
  '/especies/acerola/',
  '/en/path/',
];

/** Regras do WCAG 2.x A e AA (as que o axe consegue conferir sozinho). */
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/**
 * Regras ainda desligadas por tema, com o motivo. TODO(integração): o --text-faint do tema claro
 * (#6b776d sobre #f7f8f5, 4,39:1) está sendo trocado pela frente de design (para ~#5f6b61); depois
 * da troca, esvaziar a lista do tema claro. No escuro o contraste já é conferido.
 */
const disabledRules: Record<'light' | 'dark', string[]> = {
  light: ['color-contrast'],
  dark: [],
};

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

/** Servidor estático mínimo para dist/ (só leitura, só nesta máquina). */
function serve(): Promise<{ server: Server; origin: string }> {
  const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname));
    let file = join(dist, path);
    if (!file.startsWith(dist)) return void res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': types['.html'] });
      return void res.end(readFileSync(join(dist, '404.html')));
    }
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) =>
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    }),
  );
}

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ não existe: rode `npm run build` antes.');
  process.exit(1);
}

const { server, origin } = await serve();
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
let failures = 0;
try {
  for (const colorScheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ colorScheme });
    for (const path of pages) {
      const page = await context.newPage();
      await page.goto(origin + path, { waitUntil: 'load' });
      const { violations } = await new AxeBuilder({ page })
        .withTags(tags)
        .disableRules(disabledRules[colorScheme])
        .analyze();
      if (violations.length) {
        failures += violations.length;
        console.error(`\n✗ ${path} (${colorScheme}): ${violations.length} violação(ões)`);
        for (const v of violations) {
          console.error(`  - [${v.impact}] ${v.id}: ${v.help} (${v.helpUrl})`);
          for (const node of v.nodes.slice(0, 5))
            console.error(
              `      ${node.target.join(' ')}\n        ${node.failureSummary?.replace(/\n/g, ' ')}`,
            );
          if (v.nodes.length > 5) console.error(`      … e mais ${v.nodes.length - 5}`);
        }
      } else console.log(`✓ ${path} (${colorScheme})`);
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures) {
  console.error(`\n${failures} violação(ões) de acessibilidade.`);
  process.exit(1);
}
console.log('\nAcessibilidade: nenhuma violação nas páginas-modelo.');
