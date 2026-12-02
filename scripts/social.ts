/**
 * Gera o carrossel do Instagram (PNG 1080×1350) e a legenda de uma lição ou ficha de espécie.
 *
 *   npm run social -- <key ou slug> [pt|en|es]     ex.: npm run social -- watering pt
 *   npm run social -- --all [pt|en|es]             todas as lições e fichas
 *
 * Saída: social/<coleção>/<key>/<idioma>/01.png … e legenda.txt (pasta fora do Git e do site).
 * Slides: capa (título e resumo), os slides do frontmatter e um slide final com o link e as fontes.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { socialSlide, SITE_HOST } from '../src/lib/cards';
import { localeCodes, messages, type Locale, type MessageKey } from '../src/i18n';
import { lessonUrl, speciesUrl } from '../src/i18n/routes';

type Collection = 'lessons' | 'species';
interface Social {
  summary: string;
  slides: { title: string; text?: string }[];
  caption: string;
  hashtags?: string[];
}
interface Entry {
  collection: Collection;
  locale: Locale;
  slug: string;
  data: Record<string, unknown> & { key: string; social?: Social; sources?: string[] };
}

const root = process.cwd();
const sources: Record<string, { citation: string }> = parse(
  readFileSync(join(root, 'src/data/sources.yaml'), 'utf8'),
);

function readEntries(): Entry[] {
  return (['lessons', 'species'] as Collection[]).flatMap((collection) =>
    localeCodes.flatMap((locale) => {
      const dir = join(root, 'src/content', collection, locale);
      return readdirSync(dir)
        .filter((f) => f.endsWith('.mdx'))
        .map((file) => {
          const text = readFileSync(join(dir, file), 'utf8');
          const data = parse(text.split('---')[1]) as Entry['data'];
          return { collection, locale, slug: file.replace(/\.mdx$/, ''), data };
        });
    }),
  );
}

async function render(entry: Entry) {
  const { collection, locale, slug, data } = entry;
  const social = data.social;
  if (!social) {
    console.warn(`· ${collection}/${locale}/${slug}: sem bloco social, pulando`);
    return;
  }
  const t = (key: MessageKey) => messages[locale][key];
  const title = (data.title ?? data.commonName) as string;
  const eyebrow =
    collection === 'lessons'
      ? `${t(`level.${data.level}` as MessageKey)} · ${t('path.lesson')} ${data.order}`
      : t('species.title');
  const path = collection === 'lessons' ? lessonUrl(locale, slug) : speciesUrl(locale, slug);
  const url = `https://${SITE_HOST}${path}`;
  const basedOn = (data.sources ?? [])
    .map((k) => sources[k]?.citation)
    .filter(Boolean)
    .slice(0, 4)
    .join('; ');

  const slides = [
    { kind: 'cover' as const, title, text: social.summary, eyebrow },
    ...social.slides.map((s) => ({ kind: 'content' as const, title: s.title, text: s.text })),
    {
      kind: 'end' as const,
      title: t('social.readMore'),
      text: `${SITE_HOST}${path}`,
      footer: basedOn ? `${t('social.basedOn')}: ${basedOn}` : undefined,
    },
  ];

  const out = join(root, 'social', collection, data.key, locale);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const [i, slide] of slides.entries()) {
    const png = await socialSlide({ ...slide, index: i + 1, total: slides.length });
    writeFileSync(join(out, `${String(i + 1).padStart(2, '0')}.png`), png);
  }
  const hashtags = (social.hashtags ?? []).map((h) => `#${h}`).join(' ');
  const caption = `${social.caption}\n\n${url}?utm_source=instagram\n\n${hashtags}\n`;
  writeFileSync(join(out, 'legenda.txt'), caption);
  console.log(`✓ ${collection}/${data.key}/${locale}: ${slides.length} slides → ${out}`);
}

const args = process.argv.slice(2);
const wanted = args.find((a) => !a.startsWith('--') && !localeCodes.includes(a as Locale));
const onlyLocale = args.find((a) => localeCodes.includes(a as Locale)) as Locale | undefined;
const all = args.includes('--all');

if (!wanted && !all) {
  console.error(
    'Uso: npm run social -- <key ou slug> [pt|en|es]   ou   npm run social -- --all [idioma]',
  );
  process.exit(1);
}

const entries = readEntries().filter(
  (e) =>
    (all || e.data.key === wanted || e.slug === wanted) && (!onlyLocale || e.locale === onlyLocale),
);
if (entries.length === 0) {
  console.error(`Nada encontrado para "${wanted}".`);
  process.exit(1);
}
for (const entry of entries) await render(entry);
