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

/**
 * Mesmos valores dos tokens do tema claro em src/styles/global.css (o cartão é sempre claro).
 * O CSS não é importado aqui porque este módulo roda também em Node puro (`npm run social`).
 */
const colors = {
  /** --bg */
  paper: '#f7f8f5',
  /** --text */
  ink: '#17201a',
  /** --text-muted */
  muted: '#4d5a50',
  /** --moss (única cor de destaque do site) */
  moss: '#3f6b3a',
  /** --line */
  line: '#dde3da',
};

const fontFile = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

let fontsCache: Parameters<typeof satori>[1]['fonts'] | undefined;
function fonts() {
  fontsCache ??= [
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

/** Símbolo do site (LOGO-A, src/assets/brand/logo-line.svg) como imagem, na cor musgo. */
const logoUri = `data:image/svg+xml;base64,${Buffer.from(
  readFileSync(join(process.cwd(), 'src/assets/brand/logo-line.svg'), 'utf8').replace(
    /currentColor/g,
    colors.moss,
  ),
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
    h(
      'div',
      {
        fontFamily: 'Geist',
        fontWeight: 600,
        letterSpacing: -1,
        fontSize: size * 0.62,
        color: colors.ink,
      },
      'Nebari',
    ),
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
      background: colors.moss,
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
          fontFamily: 'Geist',
          fontWeight: 600,
          letterSpacing: -1,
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
      isCover
        ? h(
            'div',
            { fontFamily: 'Geist', fontWeight: 600, letterSpacing: -1, fontSize: 44 },
            'Nebari',
          )
        : brand(64),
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
          fontFamily: 'Geist',
          fontWeight: 600,
          letterSpacing: -1,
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
