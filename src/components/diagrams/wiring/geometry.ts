/**
 * Geometria comum aos diagramas de aramação (e de ferramentas): galhos afinando, espiras de arame
 * ao longo de um eixo e números de legenda. Tudo em coordenadas do viewBox de cada desenho.
 */
export type Pt = [number, number];

/** Pontos de uma curva de Bézier quadrática (p0 → p1, com controle c). */
export function bezier(p0: Pt, c: Pt, p1: Pt, n = 24): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const d = t * t;
    pts.push([a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]]);
  }
  return pts;
}

/** Eixo em forma de polilinha, com comprimento acumulado, ponto e normal em qualquer posição. */
function axis(points: Pt[]) {
  const acc = [0];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    acc.push(acc[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  const length = acc[acc.length - 1];
  const at = (s: number): { p: Pt; n: Pt } => {
    const clamped = Math.max(0, Math.min(length, s));
    let i = 1;
    while (i < acc.length - 1 && acc[i] < clamped) i++;
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const seg = acc[i] - acc[i - 1] || 1;
    const t = (clamped - acc[i - 1]) / seg;
    const ux = (x1 - x0) / seg;
    const uy = (y1 - y0) / seg;
    return { p: [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t], n: [-uy, ux] };
  };
  return { length, at };
}

const f = (v: number) => Math.round(v * 10) / 10;
const xy = (p: Pt) => `${f(p[0])} ${f(p[1])}`;

/** Polilinha SVG ("M x y L x y …") pelos pontos dados. */
export function line(...pts: Pt[]): string {
  return `M${pts.map(xy).join('L')}`;
}

/** Contorno de um galho ou tronco ao longo do eixo, afinando de `w0` (largura na base) a `w1`. */
export function limb(points: Pt[], w0: number, w1: number): string {
  const { length, at } = axis(points);
  const steps = 32;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const s = (length * i) / steps;
    const hw = (w0 + (w1 - w0) * (s / length)) / 2;
    const { p, n } = at(s);
    left.push([p[0] + n[0] * hw, p[1] + n[1] * hw]);
    right.push([p[0] - n[0] * hw, p[1] - n[1] * hw]);
  }
  return `M${left.map(xy).join('L')}L${right.reverse().map(xy).join('L')}Z`;
}

export interface CoilOptions {
  /** Largura do galho na base e na ponta do trecho aramado (o arame encosta na casca). */
  w0: number;
  w1: number;
  /** Avanço de uma volta inteira ao longo do eixo. Com `pitch = 2 × largura`, a espira fica a 45°. */
  pitch?: number;
  /**
   * No lugar de `pitch`: ângulo da espira com o eixo, em graus. O passo acompanha a largura do
   * galho, então o ângulo se mantém mesmo onde ele afina.
   */
  angle?: number;
  /** Onde o arame começa e termina, em fração do comprimento do eixo (padrão: 0 a 1). */
  from?: number;
  to?: number;
  /** De que lado começa a primeira meia-volta da frente (1 ou -1). */
  side?: 1 | -1;
  /** Folga entre o arame e a casca (arame frouxo). */
  gap?: number;
}

/**
 * Espiras de arame ao longo do eixo: `front` são as meias-voltas que passam na frente do galho
 * (traço cheio) e `back` as de trás (traço tracejado ou apagado); `start` e `end` são as pontas do
 * arame, para ligar um trecho ao seguinte.
 */
export function coils(
  points: Pt[],
  o: CoilOptions,
): { front: string; back: string; start: Pt; end: Pt } {
  const { length, at } = axis(points);
  const start = (o.from ?? 0) * length;
  const end = (o.to ?? 1) * length;
  const gap = o.gap ?? 0;
  const width = (s: number) => o.w0 + (o.w1 - o.w0) * (s / length);
  const half = (s: number) =>
    o.angle ? width(s) / Math.tan((o.angle * Math.PI) / 180) : (o.pitch ?? 2 * o.w0) / 2;
  const edge = (s: number, side: number): Pt => {
    const hw = width(s) / 2 + gap;
    const { p, n } = at(s);
    return [p[0] + n[0] * hw * side, p[1] + n[1] * hw * side];
  };
  let side: number = o.side ?? 1;
  const front: string[] = [];
  const back: string[] = [];
  let i = 0;
  const first = edge(start, side);
  let last = first;
  for (let s = start; s < end - 0.5; s += half(s), i++) {
    const s1 = Math.min(end, s + half(s));
    last = edge(s1, -side);
    const seg = `M${xy(edge(s, side))}L${xy(last)}`;
    (i % 2 === 0 ? front : back).push(seg);
    side = -side;
  }
  return { front: front.join(''), back: back.join(''), start: first, end: last };
}
