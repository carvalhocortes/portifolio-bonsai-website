// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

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
    }),
  ],
});
