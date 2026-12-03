/**
 * Imagem de compartilhamento (Open Graph, 1200×630) de cada página do site, gerada no build.
 * /og/index.png é a página inicial em português; /og/en/path/watering.png é a lição em inglês etc.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { ogCard } from '../../lib/cards';
import { localeCodes, messages, type Locale, type MessageKey } from '../../i18n';
import { pageSlugs, pageUrl, lessonUrl, speciesUrl, type Page } from '../../i18n/routes';
import { getLessons, getSpecies, getContentPage } from '../../lib/content';
// inspiracao
import { inspirationUrl } from '../../i18n/routes';
import { webPhotos } from '../../lib/webPhotos';
// projetos
import { getProjects } from '../../lib/projects';
import { projectUrl } from '../../i18n/routes';

type Card = {
  eyebrow?: string;
  title: string;
  description?: string;
};

/** "/en/path/x/" → "en/path/x"; a raiz vira "index". */
const keyOf = (url: string) => url.replace(/^\/|\/$/g, '') || 'index';

export const getStaticPaths = (async () => {
  const paths: { params: { path: string }; props: Card }[] = [];
  const textPages: Page[] = ['about', 'zones', 'problems', 'display', 'faq'];
  textPages.push('arts', 'suiseki', 'kusamono', 'kokedama'); // artes
  const titleKeys: Partial<Record<Page, MessageKey>> = {
    path: 'path.title',
    references: 'references.title',
    species: 'species.title',
    glossary: 'glossary.title',
    styles: 'styles.title',
    sizes: 'sizes.title',
    calendar: 'calendar.title',
    search: 'search.title',
    start: 'start.title',
    // locais
    places: 'places.title',
    // inspiracao
    inspiration: 'inspiration.title',
    // identificador
    identify: 'identify.title',
    // projetos
    projects: 'projects.title',
  };
  for (const locale of localeCodes) {
    const t = (k: MessageKey) => messages[locale as Locale][k];
    for (const page of Object.keys(pageSlugs) as Page[]) {
      let card: Card;
      if (page === 'home') card = { title: t('home.title'), description: t('site.tagline') };
      else if (textPages.includes(page)) {
        const { page: p } = await getContentPage(page, locale);
        card = { title: p.data.title, description: p.data.description };
      } else card = { title: t(titleKeys[page]!), description: t('site.tagline') };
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
    // inspiracao
    for (const { species, slug } of await getSpecies(locale)) {
      if (webPhotos(species.data.key).length === 0) continue;
      paths.push({
        params: { path: keyOf(inspirationUrl(locale, slug)) },
        props: {
          eyebrow: `${t('inspiration.title')} · ${species.data.scientificName}`,
          title: species.data.commonName,
          description: t('inspiration.speciesIntro'),
        },
      });
    }
    // projetos
    for (const { project, slug } of await getProjects(locale)) {
      paths.push({
        params: { path: keyOf(projectUrl(locale, slug)) },
        props: {
          eyebrow: `${t('projects.title')} · ${t('projects.exampleTitle')}`,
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
