/**
 * Grade de zonas climáticas (src/data/zone-grid.json, gerada por scripts/zone-grid.ts).
 * Cada célula guarda a zona provável e, nas faixas de transição, uma segunda zona.
 * Roda no navegador e nos testes: sem dependências.
 */
import { zones, type Zone } from './taxonomy';
import type { ZoneGuess } from './zoneRules';

/** Cor de cada zona no mapa (em hexadecimal: o navegador as converte para pintar a grade). */
export const zoneColors: Record<Zone, string> = {
  equatorial: '#12805c',
  semiarid: '#d97a1e',
  coastal: '#1f86d6',
  highland: '#c2a514',
  subtropical: '#7b4cc2',
};

export interface ZoneGridFile {
  /** Canto noroeste da grade, em graus. */
  west: number;
  north: number;
  /** Lado de cada célula, em graus. */
  step: number;
  cols: number;
  rows: number;
  /** Células em linhas, de noroeste a sudeste: pares (valor, repetições) em base64. */
  data: string;
}

export interface ZoneGrid extends Omit<ZoneGridFile, 'data'> {
  cells: Uint8Array;
}

/** Valor de uma célula: zona principal (1 a 5; 0 = sem dado) + 6 × zona alternativa (0 = nenhuma). */
export function packCell(guess: ZoneGuess | null): number {
  if (!guess) return 0;
  const alt = guess.alt ? zones.indexOf(guess.alt) + 1 : 0;
  return zones.indexOf(guess.zone) + 1 + 6 * alt;
}

export function unpackCell(value: number): ZoneGuess | null {
  const zone = zones[(value % 6) - 1];
  if (!zone) return null;
  const alt: Zone | undefined = zones[Math.floor(value / 6) - 1];
  return alt ? { zone, alt } : { zone };
}

export function encodeCells(cells: Uint8Array): string {
  const pairs: number[] = [];
  for (let i = 0; i < cells.length;) {
    let run = 1;
    while (run < 255 && cells[i + run] === cells[i]) run++;
    pairs.push(cells[i], run);
    i += run;
  }
  return bytesToBase64(pairs);
}

function bytesToBase64(bytes: number[]): string {
  let text = '';
  for (let i = 0; i < bytes.length; i += 8192)
    text += String.fromCharCode(...bytes.slice(i, i + 8192));
  return btoa(text);
}

export function decodeGrid(file: ZoneGridFile): ZoneGrid {
  const pairs = atob(file.data);
  const cells = new Uint8Array(file.cols * file.rows);
  let at = 0;
  for (let i = 0; i < pairs.length; i += 2) {
    const run = pairs.charCodeAt(i + 1);
    cells.fill(pairs.charCodeAt(i), at, at + run);
    at += run;
  }
  const { west, north, step, cols, rows } = file;
  return { west, north, step, cols, rows, cells };
}

/** Limites da grade como [[sul, oeste], [norte, leste]]. */
export function gridBounds(grid: Omit<ZoneGrid, 'cells'>): [[number, number], [number, number]] {
  return [
    [grid.north - grid.rows * grid.step, grid.west],
    [grid.north, grid.west + grid.cols * grid.step],
  ];
}

/**
 * Zona de um ponto. Quem marca em cima da água (praia, rio, represa) recebe a zona da terra
 * mais próxima, até três células de distância (uns 17 km). Fora da grade ou em mar aberto: null.
 */
export function zoneAt(grid: ZoneGrid, lat: number, lon: number): ZoneGuess | null {
  const col = Math.floor((lon - grid.west) / grid.step);
  const row = Math.floor((grid.north - lat) / grid.step);
  if (col < 0 || row < 0 || col >= grid.cols || row >= grid.rows) return null;
  for (let radius = 0; radius <= 3; radius++) {
    let best: number | undefined;
    let bestDistance = Infinity;
    for (let r = row - radius; r <= row + radius; r++) {
      for (let c = col - radius; c <= col + radius; c++) {
        if (r < 0 || c < 0 || r >= grid.rows || c >= grid.cols) continue;
        const value = grid.cells[r * grid.cols + c];
        const distance = (r - row) ** 2 + (c - col) ** 2;
        if (value && distance < bestDistance) {
          best = value;
          bestDistance = distance;
        }
      }
    }
    if (best) return unpackCell(best);
  }
  return null;
}
