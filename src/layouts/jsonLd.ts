/**
 * Dados estruturados (JSON-LD) para os buscadores. As views imprimem com
 * <script type="application/ld+json" set:html={jsonLd(...)} />; não é script executável, então a CSP não se aplica.
 */
import { siteConfig } from '../config';

const absolute = (path: string) => new URL(path, siteConfig.url).href;

/** JSON seguro para ir dentro de <script>: escapa "<" para que "</script>" no texto não feche a tag. */
export function safeJson(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const author = { '@type': 'Person', name: siteConfig.author, url: siteConfig.authorUrl };

export function websiteLd(opts: { name: string; description: string; url: string; lang: string }) {
  return safeJson({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: opts.name,
    description: opts.description,
    url: absolute(opts.url),
    inLanguage: opts.lang,
    author,
  });
}

export function articleLd(opts: {
  title: string;
  description: string;
  url: string;
  lang: string;
  updated?: Date;
  image?: string;
  /** Caminho de navegação, do primeiro nível até a página (a página por último). */
  crumbs: { name: string; url: string }[];
}) {
  return safeJson([
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: opts.title,
      description: opts.description,
      url: absolute(opts.url),
      mainEntityOfPage: absolute(opts.url),
      inLanguage: opts.lang,
      ...(opts.updated && { dateModified: opts.updated.toISOString().slice(0, 10) }),
      ...(opts.image && { image: absolute(opts.image) }),
      author,
      publisher: { '@type': 'Organization', name: 'Nebari', url: siteConfig.url },
      license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: opts.crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absolute(c.url),
      })),
    },
  ]);
}
