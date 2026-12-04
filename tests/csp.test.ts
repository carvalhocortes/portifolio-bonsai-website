/**
 * A CSP do site (ADR 0018) não libera estilo inline: um atributo `style="…"` no HTML é bloqueado pelo navegador
 * (e o erro só aparece no console da página montada). Proporção, espessura de traço e contador vão em classe.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { root } from './helpers';

function astroFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory()
      ? astroFiles(join(dir, d.name))
      : d.name.endsWith('.astro')
        ? [join(dir, d.name)]
        : [],
  );
}

const files = ['components', 'views', 'layouts', 'pages'].flatMap((d) =>
  astroFiles(join(root, 'src', d)),
);

describe('sem estilo inline (CSP)', () => {
  it.each(files.map((f) => [relative(root, f), f] as const))('%s', (_, file) => {
    const markup = readFileSync(file, 'utf8')
      .replace(/^---[\s\S]*?\n---/, '')
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<script[\s\S]*?<\/script>/g, '');
    // `style` como prop de componente (ex.: <DisplayTree style="shakan">) não vira atributo HTML.
    const attrs = [...markup.matchAll(/<([a-z][\w-]*)\b[^>]*?\sstyle=/g)].map((m) => m[1]);
    expect(attrs, 'atributo style= em elemento HTML/SVG').toEqual([]);
  });
});
