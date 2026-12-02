/**
 * Cartões em PNG desenhados com Satori + resvg, na identidade do site:
 * - imagem de compartilhamento (Open Graph, 1200×630) de cada página;
 * - slides de carrossel do Instagram (1080×1350).
 * Roda no build do Astro e no script `npm run social` (Node puro), por isso não usa nada do Astro.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const colors = {
  paper: '#F6F2EA',
  ink: '#1F2A1C',
  muted: '#4C5647',
  moss: '#4F6B3A',
  terracotta: '#B8613A',
  line: '#D9D1C1',
};

const fontFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

let fontsCache: Parameters<typeof satori>[1]['fonts'] | undefined;
function fonts() {
  fontsCache ??= [
    { name: 'Fraunces', data: fontFile('fraunces', 'fraunces-latin-600-normal.woff'), weight: 600 },
    {
      name: 'Geist',
      data: fontFile('geist-sans', 'geist-sans-latin-400-normal.woff'),
      weight: 400,
    },
    {
      name: 'Geist',
      data: fontFile('geist-sans', 'geist-sans-latin-600-normal.woff'),
      weight: 600,
    },
  ];
  return fontsCache;
}

/** Símbolo do site (o mesmo de src/components/Logo.astro) como imagem. */
const logoPaths = [
  'M10 27c0-4 4-6 8-5 2-4 9-5 12-1 3-1 6 1 6 4 0 3-3 5-7 5H15c-3 0-5-1-5-3z',
  'M33 17c0-3 3-5 6-4 2-3 8-3 10 1 3 0 5 2 5 4s-2 4-5 4H37c-2 0-4-2-4-5z',
  'M23 11c0-3 3-4 5-3 2-2 6-2 7 1 2 0 3 1 3 3s-2 3-4 3h-8c-2 0-3-2-3-4z',
  'M29 47c1-6-3-9-2-14 1-3 4-4 5-8',
  'M35 47c-1-5 2-8 1-12-1-2-3-3-4-10',
  'M31 33c3-2 6-6 8-11',
  'M29 47c-3 0-7 0-10 1.5',
  'M35 47c3 0 7 0 10 1.5',
  'M8 48.5h48',
  'M11 48.5l2 6h38l2-6',
];
const logoUri = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="${colors.moss}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${logoPaths.map((d) => `<path d="${d}"/>`).join('')}</svg>`,
).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
type Child = Node | string | false | null | undefined;
/** Mini "JSX" para o Satori, sem React. */
function h(type: string, style: Record<string, unknown>, ...children: Child[]): Node {
  const kids = children.filter((c): c is Node | string => Boolean(c));
  return { type, props: { style: { display: 'flex', ...style }, children: kids } };
}
function img(src: string, size: number): Node {
  return { type: 'img', props: { src, width: size, height: size } };
}

function brand(size: number) {
  return h(
    'div',
    { alignItems: 'center', gap: size * 0.35 },
    img(logoUri, size),
    h('div', { fontFamily: 'Fraunces', fontSize: size * 0.62, color: colors.ink }, 'Nebari'),
  );
}

/**
 * Moldura do cartão: fundo em tela cheia e uma área interna posicionada (o Satori
 * não respeita bem o padding da raiz). Os filhos ficam em coluna, separados.
 */
function frame(
  opts: {
    background: string;
    inset: [number, number, number, number];
    fontFamily: string;
    color?: string;
  },
  decoration: Node | null,
  ...children: Child[]
): Node {
  const [top, right, bottom, left] = opts.inset;
  return h(
    'div',
    {
      width: '100%',
      height: '100%',
      position: 'relative',
      background: opts.background,
      fontFamily: opts.fontFamily,
      color: opts.color ?? colors.ink,
    },
    decoration,
    h(
      'div',
      {
        position: 'absolute',
        top,
        right,
        bottom,
        left,
        flexDirection: 'column',
        justifyContent: 'space-between',
      },
      ...children,
    ),
  );
}

async function toPng(tree: Node, width: number, height: number): Promise<Buffer> {
  const svg = await satori(tree as never, { width, height, fonts: fonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}

export const SITE_HOST = 'bonsai.carvalhocortes.com.br';

/** Imagem de compartilhamento (Open Graph) de uma página. */
export function ogCard(opts: { eyebrow?: string; title: string; description?: string }) {
  const tree = frame(
    { background: colors.paper, inset: [64, 72, 78, 72], fontFamily: 'Geist' },
    h('div', {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 14,
      background: colors.terracotta,
    }),
    brand(64),
    h(
      'div',
      { flexDirection: 'column', gap: 18 },
      opts.eyebrow &&
        h(
          'div',
          { fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: colors.moss },
          opts.eyebrow,
        ),
      h(
        'div',
        {
          fontFamily: 'Fraunces',
          fontSize: opts.title.length > 50 ? 56 : 68,
          color: colors.ink,
          lineHeight: 1.1,
        },
        opts.title,
      ),
      opts.description &&
        h('div', { fontSize: 28, color: colors.muted, lineHeight: 1.35 }, opts.description),
    ),
    h('div', { fontSize: 24, color: colors.moss }, SITE_HOST),
  );
  return toPng(tree, 1200, 630);
}

export interface Slide {
  title: string;
  text?: string;
}

/** Um slide de carrossel do Instagram (1080×1350). */
export function socialSlide(opts: {
  kind: 'cover' | 'content' | 'end';
  index: number;
  total: number;
  eyebrow?: string;
  title: string;
  text?: string;
  footer?: string;
}) {
  const isCover = opts.kind === 'cover';
  const tree = frame(
    {
      background: isCover ? colors.moss : colors.paper,
      inset: [90, 90, 80, 90],
      fontFamily: 'Geist',
      color: isCover ? colors.paper : colors.ink,
    },
    null,
    h(
      'div',
      { justifyContent: 'space-between', alignItems: 'center' },
      isCover ? h('div', { fontFamily: 'Fraunces', fontSize: 44 }, 'Nebari') : brand(64),
      h(
        'div',
        { fontSize: 28, color: isCover ? colors.line : colors.muted },
        `${opts.index}/${opts.total}`,
      ),
    ),
    h(
      'div',
      { flexDirection: 'column', gap: 34 },
      opts.eyebrow &&
        h(
          'div',
          {
            fontSize: 30,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: isCover ? colors.line : colors.moss,
          },
          opts.eyebrow,
        ),
      h(
        'div',
        {
          fontFamily: 'Fraunces',
          fontSize: isCover ? 92 : opts.title.length > 40 ? 68 : 80,
          lineHeight: 1.08,
        },
        opts.title,
      ),
      opts.text &&
        h(
          'div',
          { fontSize: 44, lineHeight: 1.35, color: isCover ? colors.paper : colors.muted },
          opts.text,
        ),
    ),
    h(
      'div',
      {
        fontSize: 28,
        color: isCover ? colors.line : colors.moss,
        borderTop: `2px solid ${isCover ? colors.line : colors.line}`,
        paddingTop: 28,
      },
      opts.footer ?? SITE_HOST,
    ),
  );
  return toPng(tree, 1080, 1350);
}
