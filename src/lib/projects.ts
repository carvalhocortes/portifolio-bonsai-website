import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n';
import { splitId } from './content';

/**
 * Diários de projeto (projetos-modelo). Ficam numa coleção própria, `projects`, ligada por `key`
 * como as outras. As imagens são ilustrações geradas (src/assets/generated/IMG-1xx.jpg): enquanto
 * o arquivo não existe, a etapa aparece sem imagem, como no resto do site.
 */
export type Project = CollectionEntry<'projects'>;
export type Stage = Project['data']['stages'][number];

/** Projetos de um idioma, agrupados pela `key`, com o português como reserva. */
export async function getProjects(locale: Locale) {
  const all = await getCollection('projects');
  const byKey = new Map<string, Partial<Record<Locale, Project>>>();
  for (const entry of all) {
    const { locale: l } = splitId(entry.id);
    byKey.set(entry.data.key, { ...byKey.get(entry.data.key), [l]: entry });
  }
  return [...byKey.values()]
    .map((versions) => {
      const own = versions[locale];
      const project = own ?? versions[defaultLocale];
      if (!project) throw new Error('Projeto sem versão em português.');
      return { project, slug: splitId(project.id).slug, isFallback: !own, versions };
    })
    .sort((a, b) => a.project.data.title.localeCompare(b.project.data.title, locale));
}

/** Projetos de uma espécie (pela `key` da ficha). */
export async function projectsOfSpecies(locale: Locale, speciesKey: string) {
  return (await getProjects(locale)).filter((p) => p.project.data.species === speciesKey);
}

/** Quantos anos o projeto cobre, do primeiro ao último ano das etapas. */
export function projectYears(project: Project): number {
  return Math.max(...project.data.stages.map((s) => s.year));
}

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/generated/*.{jpg,jpeg,png,webp}',
  { eager: true },
);
const images = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

/** Ilustrações já geradas de uma lista de ids; as que faltam ficam de fora. */
export function stageImages(ids: string[]): { id: string; image: ImageMetadata }[] {
  return ids.filter((id) => images[id]).map((id) => ({ id, image: images[id] }));
}

/** Imagem de capa: a última ilustração já gerada do projeto (a árvore mais formada). */
export function projectCover(project: Project): ImageMetadata | undefined {
  const ids = project.data.stages.flatMap((s) => s.images);
  return stageImages(ids).at(-1)?.image;
}
