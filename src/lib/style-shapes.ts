/**
 * Silhuetas esquemáticas dos estilos clássicos num quadro de 100×100.
 * Usadas pelo StyleDiagram (cartões de estilo) e pelo DisplayDiagram (diagramas de exposição).
 */
import type { StyleKey } from './styles';

/** Vaso retangular raso (padrão) e vasos alternativos. */
const shallowPot = 'M24 84h52M27 84l3 7h40l3-7';
const roundPot = 'M38 84h24M40 84c0 5 3 7 10 7s10-2 10-7';
const tallPot = 'M33 24h30M35 24v32h26V24';
const tray = 'M12 86h76M15 86l2 5h66l2-5';

/** Almofada de folhagem: elipse com contorno e preenchimento leve. */
export const pad = (cx: number, cy: number, rx: number, ry: number) => ({ cx, cy, rx, ry });

export type Shape = {
  pot: string;
  trunks: { d: string; w: number }[];
  pads: ReturnType<typeof pad>[];
  extra?: string;
};

export const shapes: Record<StyleKey, Shape> = {
  chokkan: {
    pot: shallowPot,
    trunks: [{ d: 'M50 84L50 20', w: 5 }],
    pads: [pad(50, 20, 12, 6), pad(37, 36, 12, 5), pad(63, 47, 12, 5), pad(39, 59, 11, 4.5)],
  },
  moyogi: {
    pot: shallowPot,
    trunks: [{ d: 'M49 84C40 72 61 63 50 51S57 31 50 19', w: 5 }],
    pads: [pad(50, 19, 12, 6), pad(65, 34, 12, 5), pad(36, 46, 12, 5), pad(64, 60, 11, 4.5)],
  },
  shakan: {
    pot: shallowPot,
    trunks: [{ d: 'M42 84C46 66 56 46 68 24', w: 5 }],
    pads: [pad(70, 22, 12, 6), pad(50, 40, 11, 5), pad(76, 48, 11, 4.5), pad(42, 58, 9, 4)],
    extra: 'M42 84c-6-1-10 0-13 2',
  },
  fukinagashi: {
    pot: shallowPot,
    trunks: [
      { d: 'M40 84C44 64 58 46 76 32', w: 5 },
      { d: 'M52 56C60 54 70 56 82 60M62 44c8-2 16-1 24 2', w: 2 },
    ],
    pads: [pad(82, 30, 10, 5), pad(84, 46, 8, 3.5), pad(84, 60, 7, 3)],
  },
  bunjin: {
    pot: roundPot,
    trunks: [{ d: 'M50 84C47 66 57 54 51 40S44 20 56 12', w: 3.5 }],
    pads: [pad(60, 12, 11, 4.5), pad(42, 22, 7, 3)],
  },
  hokidachi: {
    pot: shallowPot,
    trunks: [
      { d: 'M50 84L50 54', w: 6 },
      { d: 'M50 56L38 34M50 56L50 28M50 56L62 34M50 62L30 44M50 62L70 44', w: 2.2 },
    ],
    pads: [pad(50, 34, 28, 18)],
  },
  'han-kengai': {
    pot: shallowPot,
    trunks: [{ d: 'M46 84C42 70 56 62 70 70S84 86 88 84', w: 5 }],
    pads: [pad(88, 82, 9, 4.5), pad(66, 60, 11, 4.5), pad(42, 60, 10, 4.5)],
  },
  kengai: {
    pot: tallPot,
    trunks: [{ d: 'M46 24C44 13 62 11 69 24S75 60 71 88', w: 5 }],
    pads: [pad(71, 88, 9, 4.5), pad(79, 64, 8, 4), pad(78, 42, 8, 4), pad(45, 15, 10, 4.5)],
  },
  sokan: {
    pot: shallowPot,
    trunks: [
      { d: 'M49 84C47 64 50 40 48 18', w: 5 },
      { d: 'M51 84C54 72 60 60 62 40', w: 3.5 },
    ],
    pads: [pad(48, 18, 12, 6), pad(36, 36, 11, 5), pad(64, 38, 10, 5), pad(66, 54, 9, 4)],
  },
  kabudachi: {
    pot: shallowPot,
    trunks: [
      { d: 'M50 84C49 64 51 40 50 22', w: 4.5 },
      { d: 'M48 84C42 70 36 54 34 36', w: 3.5 },
      { d: 'M52 84C58 70 64 56 66 38', w: 3.5 },
    ],
    pads: [pad(50, 20, 12, 6), pad(32, 34, 10, 5), pad(68, 36, 10, 5), pad(50, 46, 14, 5)],
  },
  'yose-ue': {
    pot: tray,
    trunks: [
      { d: 'M42 86L42 22', w: 4 },
      { d: 'M54 86L55 34', w: 3 },
      { d: 'M30 86L29 44', w: 2.5 },
      { d: 'M66 86L67 50', w: 2.2 },
      { d: 'M20 86L20 58', w: 1.8 },
      { d: 'M78 86L79 62', w: 1.6 },
    ],
    pads: [pad(48, 30, 22, 12), pad(26, 52, 11, 7), pad(74, 58, 10, 6)],
  },
  ikadabuki: {
    pot: tray,
    trunks: [
      { d: 'M18 84L82 82', w: 4 },
      { d: 'M30 84L30 46M46 83L46 28M62 82L63 40M76 82L77 56', w: 3 },
    ],
    pads: [pad(46, 28, 11, 5), pad(30, 46, 9, 4.5), pad(63, 40, 9, 4.5), pad(77, 56, 8, 4)],
  },
  ishitsuki: {
    pot: tray,
    trunks: [
      { d: 'M46 54C44 44 54 36 50 22', w: 4 },
      { d: 'M46 54C40 60 36 70 34 84M48 54C54 62 58 72 60 84', w: 1.8 },
    ],
    pads: [pad(50, 20, 11, 5), pad(62, 34, 10, 4.5), pad(38, 40, 9, 4)],
    extra: 'M26 86C24 72 30 58 40 54c8-3 18-2 24 4 8 8 10 20 10 28',
  },
  neagari: {
    pot: shallowPot,
    trunks: [
      { d: 'M50 58L50 20', w: 5 },
      { d: 'M50 58C46 66 40 76 36 84M50 58L50 84M50 58C54 66 60 76 64 84', w: 2.4 },
    ],
    pads: [pad(50, 20, 12, 6), pad(37, 34, 11, 5), pad(63, 42, 11, 4.5)],
  },
};

/** Altura (no quadro de 100) em que o pé do vaso encosta na mesa. */
export function potBottom(style: StyleKey): number {
  return style === 'kengai' ? 56 : 91;
}
