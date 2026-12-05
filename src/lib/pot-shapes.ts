/**
 * Desenho esquemático de cada modelo de vaso num quadro de 200×80: de lado à esquerda
 * (x de 4 a 126) e visto de cima à direita (centro em 166, 40). Usado pelo PotShape.
 */
import type { PotShapeKey } from './pots';

export type PotDrawing = {
  /** Contorno de lado (corpo do vaso). */
  side: string;
  /** Detalhes de lado: pés, borda, rebites, faixas (só traço). */
  details?: string;
  /** Círculos pequenos de lado (rebites do tambor). */
  dots?: [number, number][];
  /** Contorno visto de cima. */
  plan: string;
  /** Linha interna vista de cima (borda). */
  planInner?: string;
};

const cx = 166;
const cy = 40;

const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const ellipse = (rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

/** Polígono regular de `n` lados, com um lado de frente para quem olha. */
function polygon(n: number, r: number, rotate = 0) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = rotate + (i * 2 * Math.PI) / n;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join('L')}Z`;
}

/** Flor de `n` pétalas (borda de lótus vista de cima). */
function flower(n: number, r: number, depth: number) {
  const step = (2 * Math.PI) / n;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = i * step;
    const a1 = a0 + step;
    const am = a0 + step / 2;
    const p0 = [cx + (r - depth) * Math.cos(a0), cy + (r - depth) * Math.sin(a0)];
    const pm = [cx + (r + depth) * Math.cos(am), cy + (r + depth) * Math.sin(am)];
    const p1 = [cx + (r - depth) * Math.cos(a1), cy + (r - depth) * Math.sin(a1)];
    d += `${i === 0 ? `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}` : ''}Q${pm[0].toFixed(1)} ${pm[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return `${d}Z`;
}

/** Pés retos sob um vaso cujo fundo está em `y`, entre `x0` e `x1`. */
const feet = (x0: number, x1: number, y: number, h = 5, w = 10) =>
  `M${x0 + 6} ${y}v${h}h${w}v${-h}M${x1 - 6 - w} ${y}v${h}h${w}v${-h}`;

/** Pés em nuvem (kumo-ashi): curva de volta no pé. */
const cloudFeet = (x0: number, x1: number, y: number) =>
  `M${x0 + 6} ${y}q2 7 9 6q3 0 3-6M${x1 - 18} ${y}q0 6 3 6q7 1 9-6`;

export const potDrawings: Record<PotShapeKey, PotDrawing> = {
  rectangular: {
    side: 'M10 30H120V34H117V58H13V34H10Z',
    details: feet(13, 117, 58),
    plan: rect(138, 22, 56, 36),
    planInner: rect(141, 25, 50, 30),
  },
  'soft-rectangular': {
    side: 'M10 32H120C118 34 117 36 117 40V52C117 56 114 58 110 58H20C16 58 13 56 13 52V40C13 36 12 34 10 32Z',
    details: cloudFeet(13, 117, 58),
    plan: 'M144 22H188L194 28V52L188 58H144L138 52V28Z',
    planInner: 'M145 25H187L191 29V51L187 55H145L141 51V29Z',
  },
  oval: {
    side: 'M8 34H122C121 50 112 58 96 59H34C18 58 9 50 8 34Z',
    details: 'M38 59l-2 5h12l1-5M82 59l1 5h12l-2-5',
    plan: ellipse(29, 18),
    planInner: ellipse(26, 15),
  },
  round: {
    side: 'M28 28H102C102 50 94 62 78 63H52C36 62 28 50 28 28Z',
    details: 'M26 28H104',
    plan: ellipse(21, 21),
    planInner: ellipse(18, 18),
  },
  drum: {
    side: 'M34 26H96C103 36 103 54 96 64H34C27 54 27 36 34 26Z',
    details: 'M32 31H98M32 59H98',
    dots: [
      [40, 34],
      [52, 34],
      [65, 34],
      [78, 34],
      [90, 34],
      [40, 56],
      [52, 56],
      [65, 56],
      [78, 56],
      [90, 56],
    ],
    plan: ellipse(21, 21),
    planInner: ellipse(17, 17),
  },
  square: {
    side: 'M36 22H94V26H92V62H38V26H36Z',
    details: cloudFeet(38, 92, 62),
    plan: rect(146, 20, 40, 40),
    planInner: rect(149, 23, 34, 34),
  },
  hexagonal: {
    side: 'M30 24H100V28H98V62H32V28H30Z',
    details: 'M50 28V62M80 28V62M40 62v5h8v-5M82 62v5h8v-5',
    plan: polygon(6, 22),
    planInner: polygon(6, 18.5),
  },
  lotus: {
    side: 'M22 32Q29 25 36 32Q43 25 51 32Q58 25 65 32Q72 25 79 32Q87 25 94 32Q101 25 108 32C106 50 98 59 84 60H46C32 59 24 50 22 32Z',
    details:
      'M36 32C38 45 41 53 46 60M51 32C52 45 54 54 56 60M65 32V60M79 32C78 45 76 54 74 60M94 32C92 45 89 53 84 60',
    plan: flower(8, 19, 3),
    planInner: ellipse(14, 14),
  },
  cascade: {
    side: 'M44 6H86V10H83V70H47V10H44Z',
    details: 'M47 70v4h8v-4M75 70v4h8v-4',
    plan: rect(150, 24, 32, 32),
    planInner: rect(153, 27, 26, 26),
  },
  crescent: {
    side: 'M8 42H122C118 52 110 57 98 58H32C20 57 12 52 8 42Z',
    plan: 'M140 30C156 52 180 52 194 30C186 60 148 60 140 30Z',
  },
  nanban: {
    side: 'M16 36C30 31 46 37 62 34S96 31 114 36C113 48 106 57 92 58C72 60 52 60 36 58C24 56 17 48 16 36Z',
    details: 'M30 44c4-1 6 1 10 0M70 48c5 1 8-1 12 0M52 53c3 0 5-1 8 0',
    plan: 'M142 34C146 22 162 20 172 22S192 26 191 38S184 58 168 58S140 50 142 34Z',
    planInner: 'M146 35C149 25 162 24 171 25S188 29 187 38S181 55 168 55S144 48 146 35Z',
  },
  tray: {
    side: 'M4 50H126V54H124V60H6V54H4Z',
    details: 'M12 60v3h10v-3M108 60v3h10v-3',
    plan: rect(136, 30, 60, 20),
    planInner: rect(139, 33, 54, 14),
  },
};
