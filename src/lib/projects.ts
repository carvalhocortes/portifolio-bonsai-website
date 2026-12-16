import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';
import { getLocalized } from './content';

/**
 * Diários de projeto. Ficam numa coleção própria, `projects`, ligada por `key` como as outras, e
 * são de dois tipos (`kind`): projetos-modelo, com ilustrações geradas
 * (src/assets/generated/IMG-1xx.jpg; enquanto o arquivo não existe, a etapa aparece sem imagem), e
 * demonstrações das revistas, com as fotos do artigo em src/assets/magazine-photos/ (ADR 0019).
 */
export type Project = CollectionEntry<'projects'>;
export type ModelData = Extract<Project['data'], { kind: 'model' }>;
export type DemoData = Extract<Project['data'], { kind: 'demo' }>;
export type Stage = ModelData['stages'][number];
export type DemoStage = DemoData['stages'][number];
export type DemoPhoto = DemoStage['photos'][number];

export function isDemo(p: Project): p is Project & { data: DemoData } {
  return p.data.kind === 'demo';
}

/** Projetos de um idioma, agrupados pela `key`, com o português como reserva: demonstrações primeiro, por título. */
export async function getProjects(locale: Locale) {
  const items = await getLocalized('projects', locale);
  return items
    .map(({ entry, ...rest }) => ({ project: entry, ...rest }))
    .sort(
      (a, b) =>
        Number(isDemo(b.project)) - Number(isDemo(a.project)) ||
        a.project.data.title.localeCompare(b.project.data.title, locale),
    );
}

/** Projetos de uma espécie (pela `key` da ficha). */
export async function projectsOfSpecies(locale: Locale, speciesKey: string) {
  return (await getProjects(locale)).filter((p) => p.project.data.species === speciesKey);
}

/** Quantos anos o projeto-modelo cobre, do primeiro ao último ano das etapas (demonstração: sem anos). */
export function projectYears(project: Project): number | undefined {
  const d = project.data;
  return d.kind === 'demo' ? undefined : Math.max(...d.stages.map((s) => s.year));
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

const magazinePhotos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/magazine-photos/**/*.jpg',
  { eager: true },
);

/** Foto de revista pelo `file` da demonstração ("kimura-juniper/03"). */
export function photoImage(file: string): ImageMetadata | undefined {
  return magazinePhotos[`../assets/magazine-photos/${file}.jpg`]?.default;
}

const projectCovers = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/project-covers/*.jpg',
  { eager: true },
);

/**
 * Imagem de capa (4:3, árvore inteira e centrada). Primeiro a capa própria do projeto, em
 * src/assets/project-covers/<key>.jpg; sem ela, a última ilustração já gerada, ou a última foto
 * da demonstração (a árvore mais formada).
 */
export function projectCover(project: Project): ImageMetadata | undefined {
  const d = project.data;
  const own = projectCovers[`../assets/project-covers/${d.key}.jpg`]?.default;
  if (own) return own;
  if (d.kind === 'demo') return photoImage(d.stages.flatMap((s) => s.photos).at(-1)!.file);
  return stageImages(d.stages.flatMap((s) => s.images)).at(-1)?.image;
}
