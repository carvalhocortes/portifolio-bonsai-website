// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { excludedFromSitemap, lastModified } from './src/lib/sitemap';

const excluded = excludedFromSitemap();
const updated = lastModified();
/** "https://bonsai…/en/path/x/" → "/en/path/x/" @param {string} url */
const pathOf = (url) => new URL(url).pathname;

export default defineConfig({
  site: 'https://bonsai.carvalhocortes.com.br',
  trailingSlash: 'ignore',
  // CSP por <meta>, com hash dos scripts e estilos do Astro; as diretivas ficam em BaseLayout.astro (ADR 0017).
  security: { csp: true },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en', es: 'es' },
      },
      // Busca e 404 não são conteúdo: ficam fora do sitemap (e levam noindex).
      filter: (page) => !excluded.has(pathOf(page)),
      // <lastmod> a partir do `updated` do frontmatter de lições, fichas, projetos e páginas.
      serialize(item) {
        const date = updated.get(pathOf(item.url));
        if (date) item.lastmod = date.toISOString();
        return item;
      },
    }),
  ],
});
