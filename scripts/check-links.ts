/**
 * Verificador de links internos e âncoras sobre o site montado (`dist/`).
 * Uso: `npm run build && npm run check:links`. Sai com erro se houver um único link quebrado.
 *
 * Confere, em todo HTML de dist/: href, src e srcset (a, link, img, source, script, iframe), o
 * `content` de og:image e twitter:image e as âncoras (#id) dentro da mesma página ou de outra.
 * Links externos, mailto:, tel:, javascript: e data: ficam de fora.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';

const dist = join(process.cwd(), process.argv[2] ?? 'dist');
const site = new URL('https://bonsai.carvalhocortes.com.br');

if (!existsSync(dist)) {
  console.error(`Pasta ${dist} não existe: rode \`npm run build\` antes.`);
  process.exit(1);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decodeEntities = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
    if (e[0] === '#')
      return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1)));
    return entities[e] ?? m;
  });

interface Tag {
  name: string;
  attrs: Record<string, string>;
}

/** Tags de abertura do HTML, sem o conteúdo de <script>, <style> e comentários. */
function tags(html: string): Tag[] {
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1');
  const out: Tag[] = [];
  for (const m of clean.matchAll(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/g)) {
    const attrs: Record<string, string> = {};
    for (const a of (m[2] ?? '').matchAll(
      /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
    ))
      attrs[a[1].toLowerCase()] = decodeEntities(a[2] ?? a[3] ?? a[4] ?? '');
    out.push({ name: m[1].toLowerCase(), attrs });
  }
  return out;
}

/** "/en/path/x/" → arquivo em dist (index.html, .html ou o próprio arquivo). */
function fileFor(pathname: string): string | undefined {
  const clean = decodeURIComponent(pathname);
  const candidates = clean.endsWith('/')
    ? [join(dist, clean, 'index.html')]
    : [join(dist, clean), join(dist, `${clean}.html`), join(dist, clean, 'index.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

const files = walk(dist).filter((f) => f.endsWith('.html'));
const pages = new Map<string, Tag[]>(files.map((f) => [f, tags(readFileSync(f, 'utf8'))]));
const idsCache = new Map<string, Set<string>>();
function idsOf(file: string): Set<string> {
  const cached = idsCache.get(file);
  if (cached) return cached;
  const list = pages.get(file) ?? tags(readFileSync(file, 'utf8'));
  const ids = new Set<string>();
  for (const t of list) {
    if (t.attrs.id) ids.add(t.attrs.id);
    if (t.name === 'a' && t.attrs.name) ids.add(t.attrs.name);
  }
  idsCache.set(file, ids);
  return ids;
}

/** URL do arquivo HTML no site ("dist/en/path/index.html" → "/en/path/"). */
function urlOf(file: string): URL {
  const rel = relative(dist, file).split(sep).join(posix.sep);
  const path = rel.endsWith('index.html') ? rel.slice(0, -'index.html'.length) : rel;
  return new URL(`/${path}`, site);
}

const skip = /^(mailto:|tel:|javascript:|data:|blob:)/i;
const broken: string[] = [];
let checked = 0;

for (const [file, list] of pages) {
  const base = urlOf(file);
  const refs: string[] = [];
  // A 404 é servida em qualquer URL inexistente e não tem endereço próprio: o canonical dela
  // (que hoje sai como /404/) não conta. TODO(integração): com `noindex`, o BaseLayout deve omitir
  // canonical e og:url, e esta exceção sai.
  const is404 = relative(dist, file) === '404.html';
  for (const { name, attrs } of list) {
    if (is404 && name === 'link' && attrs.rel === 'canonical') continue;
    if (attrs.href !== undefined && name !== 'base') refs.push(attrs.href);
    if (attrs.src !== undefined) refs.push(attrs.src);
    for (const set of [attrs.srcset, attrs.imagesrcset])
      if (set) refs.push(...set.split(',').map((c) => c.trim().split(/\s+/)[0]));
    if (name === 'meta' && /^(og|twitter):image$/.test(attrs.property ?? attrs.name ?? ''))
      refs.push(attrs.content ?? '');
  }
  for (const ref of refs) {
    if (!ref || skip.test(ref)) continue;
    let url: URL;
    try {
      url = new URL(ref, base);
    } catch {
      broken.push(`${relative(dist, file)}: URL inválida "${ref}"`);
      continue;
    }
    if (url.origin !== site.origin) continue;
    checked++;
    const target = fileFor(url.pathname);
    if (!target) {
      broken.push(`${relative(dist, file)}: "${ref}" não existe`);
      continue;
    }
    const hash = decodeURIComponent(url.hash.slice(1));
    if (hash && target.endsWith('.html') && !idsOf(target).has(hash))
      broken.push(
        `${relative(dist, file)}: âncora "${ref}" não existe em ${relative(dist, target)}`,
      );
  }
}

if (broken.length) {
  console.error(
    `${broken.length} link(s) interno(s) quebrado(s):\n${broken.map((b) => `  - ${b}`).join('\n')}`,
  );
  process.exit(1);
}
console.log(`Links internos: ${checked} conferidos em ${files.length} páginas, nenhum quebrado.`);
