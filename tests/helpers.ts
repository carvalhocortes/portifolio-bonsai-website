import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

export const root = join(import.meta.dirname, '..');
export const collections = [
  'lessons',
  'pages',
  'species',
  // projetos
  'projects',
] as const;

export interface ContentFile {
  collection: string;
  locale: string;
  file: string;
  body: string;
  frontmatter: Record<string, unknown>;
}

/** Lê todos os .mdx de uma coleção, de todas as pastas de idioma. */
export function readCollection(collection: string): ContentFile[] {
  const base = join(root, 'src/content', collection);
  // Coleção ainda sem nenhum arquivo: o Git não guarda pastas vazias.
  if (!existsSync(base)) return [];
  return readdirSync(base).flatMap((locale) =>
    readdirSync(join(base, locale))
      .filter((f) => f.endsWith('.mdx'))
      .map((name) => {
        const body = readFileSync(join(base, locale, name), 'utf8');
        const frontmatter = parse(body.split('---')[1]) as Record<string, unknown>;
        return { collection, locale, file: `${collection}/${locale}/${name}`, body, frontmatter };
      }),
  );
}

export function localeFolderExists(collection: string, locale: string) {
  return existsSync(join(root, 'src/content', collection, locale));
}

export function readGlossary(): Record<string, Record<string, unknown>> {
  return parse(readFileSync(join(root, 'src/data/glossary.yaml'), 'utf8'));
}

export function readYaml(file: string): Record<string, Record<string, unknown>> {
  return parse(readFileSync(join(root, 'src/data', file), 'utf8'));
}

export function readSources(): Record<string, Record<string, unknown>> {
  return parse(readFileSync(join(root, 'src/data/sources.yaml'), 'utf8'));
}
