/**
 * Imagem de compartilhamento (Open Graph, 1200×630) de cada página do site, gerada no build.
 * /og/index.png é a página inicial em português; /og/en/path/watering.png é a lição em inglês etc.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { ogCard } from '../../lib/cards';
import { localeCodes, messages, type Locale, type MessageKey } from '../../i18n';
import {
  isTextPage,
  lessonUrl,
  pageMessages,
  pageSlugs,
  pageUrl,
  projectUrl,
  speciesUrl,
  type Page,
} from '../../i18n/routes';
import { getContentPage, getLessons, getSpecies } from '../../lib/content';
import { getProjects, isDemo } from '../../lib/projects';

type Card = {
  eyebrow?: string;
  title: string;
  description?: string;
};

/** "/en/path/x/" → "en/path/x"; a raiz vira "index". */
const keyOf = (url: string) => url.replace(/^\/|\/$/g, '') || 'index';

export const getStaticPaths = (async () => {
  const paths: { params: { path: string }; props: Card }[] = [];
  for (const locale of localeCodes) {
    const t = (k: MessageKey) => messages[locale as Locale][k];
    for (const page of Object.keys(pageSlugs) as Page[]) {
      let card: Card;
      if (isTextPage(page)) {
        const { page: p } = await getContentPage(page, locale);
        card = { title: p.data.title, description: p.data.description };
      } else {
        const { title, description } = pageMessages[page];
        card = {
          title: t(title),
          // Na inicial, o lema do site; nas outras, a descrição própria da página.
          description: page === 'home' ? t('site.tagline') : t(description),
        };
      }
      paths.push({ params: { path: keyOf(pageUrl(locale, page)) }, props: card });
    }
    for (const { lesson, slug } of await getLessons(locale)) {
      paths.push({
        params: { path: keyOf(lessonUrl(locale, slug)) },
        props: {
          eyebrow: `${t(`level.${lesson.data.level}` as MessageKey)} · ${t('path.lesson')} ${lesson.data.order}`,
          title: lesson.data.title,
          description: lesson.data.description,
        },
      });
    }
    for (const { species, slug } of await getSpecies(locale)) {
      paths.push({
        params: { path: keyOf(speciesUrl(locale, slug)) },
        props: {
          eyebrow: `${t('species.title')} · ${species.data.scientificName}`,
          title: species.data.commonName,
          description: species.data.description,
        },
      });
    }
    // projetos (a demonstração não usa foto da revista: o cartão é só texto, como os outros)
    for (const { project, slug } of await getProjects(locale)) {
      paths.push({
        params: { path: keyOf(projectUrl(locale, slug)) },
        props: {
          eyebrow: `${t('projects.title')} · ${t(isDemo(project) ? 'projects.demoTitle' : 'projects.exampleTitle')}`,
          title: project.data.title,
          description: project.data.description,
        },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogCard(props as Card);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
