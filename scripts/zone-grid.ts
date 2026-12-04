/**
 * Gera src/data/zone-grid.json: a grade que o mapa da página de zonas consulta.
 *
 *   npm run zones:grid -- <caminho>/1991_2020/koppen_geiger_0p00833333.tif
 *
 * O arquivo de entrada é o mapa de Köppen-Geiger de 1 km de Beck et al. (2023), CC BY 4.0:
 * https://doi.org/10.6084/m9.figshare.21789074 (koppen_geiger_tif.zip). Ele não entra no
 * repositório; só a grade já convertida nas cinco zonas (regras em src/lib/zoneRules.ts).
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fromFile } from 'geotiff';
import { classify, koppen } from '../src/lib/zoneRules';
import { encodeCells, packCell, unpackCell, type ZoneGridFile } from '../src/lib/zoneGrid';

/** Brasil com folga, incluindo Fernando de Noronha. */
const WEST = -74;
const EAST = -32;
const NORTH = 5.5;
const SOUTH = -34;
/** Pixels de 1 km por célula: 6 → células de 0,05° (uns 5,5 km). */
const BLOCK = 6;
const PIXELS_PER_DEGREE = 120;
/** Uma célula conta como terra a partir deste número de pixels com dado. */
const MIN_LAND = 3;
const COOL_SUMMER = [koppen.Csb, koppen.Cwb, koppen.Cfb];

const input = process.argv[2];
if (!input) {
  console.error('Uso: npm run zones:grid -- <koppen_geiger_0p00833333.tif>');
  process.exit(1);
}

const tiff = await fromFile(input);
const image = await tiff.getImage();
if (image.getWidth() !== 360 * PIXELS_PER_DEGREE)
  throw new Error(`Esperado o mapa global de 1 km; largura lida: ${image.getWidth()}`);

const left = (WEST + 180) * PIXELS_PER_DEGREE;
const top = (90 - NORTH) * PIXELS_PER_DEGREE;
const width = (EAST - WEST) * PIXELS_PER_DEGREE;
const height = (NORTH - SOUTH) * PIXELS_PER_DEGREE;
const [pixels] = (await image.readRasters({
  window: [left, top, left + width, top + height],
})) as unknown as [Uint8Array];
tiff.close();

const cols = width / BLOCK;
const rows = height / BLOCK;
const step = BLOCK / PIXELS_PER_DEGREE;

// 1. Classe de Köppen mais comum em cada célula.
const codes = new Uint8Array(cols * rows);
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const count = new Uint8Array(31);
    let land = 0;
    for (let y = 0; y < BLOCK; y++) {
      for (let x = 0; x < BLOCK; x++) {
        const code = pixels[(r * BLOCK + y) * width + c * BLOCK + x];
        if (code > 0 && code <= 30) {
          count[code]++;
          land++;
        }
      }
    }
    if (land < MIN_LAND) continue;
    // Cidade de serra fica no vale, cercada de encosta: se um terço da célula já tem verão
    // ameno (Csb, Cwb, Cfb), vale esse clima, e não o do fundo do vale.
    const cool = COOL_SUMMER.map((code) => count[code]);
    const coolTotal = cool.reduce((sum, n) => sum + n, 0);
    codes[r * cols + c] =
      coolTotal * 3 >= land
        ? COOL_SUMMER[cool.indexOf(Math.max(...cool))]
        : count.indexOf(Math.max(...count));
  }
}

// 2. Mar: células sem dado ligadas à borda da grade (lagoas e represas ficam de fora).
const sea = new Uint8Array(cols * rows);
let queue: number[] = [];
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const edge = r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
    if (edge && !codes[r * cols + c]) {
      sea[r * cols + c] = 1;
      queue.push(r * cols + c);
    }
  }
}
const neighbours = (i: number) => {
  const r = Math.floor(i / cols);
  const c = i % cols;
  const out: number[] = [];
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      const nr = r + dr;
      const nc = c + dc;
      if ((dr || dc) && nr >= 0 && nc >= 0 && nr < rows && nc < cols) out.push(nr * cols + nc);
    }
  return out;
};
while (queue.length) {
  const next: number[] = [];
  for (const i of queue)
    for (const n of neighbours(i))
      if (!codes[n] && !sea[n]) {
        sea[n] = 1;
        next.push(n);
      }
  queue = next;
}

// 3. Distância de cada célula até o mar, em células.
const coast = new Uint16Array(cols * rows).fill(65535);
queue = [];
sea.forEach((isSea, i) => {
  if (isSea) {
    coast[i] = 0;
    queue.push(i);
  }
});
while (queue.length) {
  const next: number[] = [];
  for (const i of queue)
    for (const n of neighbours(i))
      if (coast[n] === 65535) {
        coast[n] = coast[i] + 1;
        next.push(n);
      }
  queue = next;
}

// 4. Zona de cada célula.
const cells = new Uint8Array(cols * rows);
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const i = r * cols + c;
    if (!codes[i]) continue;
    const lat = NORTH - (r + 0.5) * step;
    const lon = WEST + (c + 0.5) * step;
    cells[i] = packCell(classify(codes[i], lat, lon, coast[i] * step));
  }
}

// 5. Perto de uma divisa (até 2 células), a zona do outro lado vira a alternativa.
const withBorders = cells.slice();
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const guess = unpackCell(cells[r * cols + c]);
    if (!guess || guess.alt) continue;
    const seen = new Map<string, number>();
    for (let dr = -2; dr <= 2; dr++)
      for (let dc = -2; dc <= 2; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
        const other = unpackCell(cells[nr * cols + nc])?.zone;
        if (other && other !== guess.zone) seen.set(other, (seen.get(other) ?? 0) + 1);
      }
    const [alt] = [...seen].sort((a, b) => b[1] - a[1])[0] ?? [];
    if (alt)
      withBorders[r * cols + c] = packCell({ zone: guess.zone, alt: alt as typeof guess.zone });
  }
}

const file: ZoneGridFile = {
  west: WEST,
  north: NORTH,
  step,
  cols,
  rows,
  data: encodeCells(withBorders),
};
const output = join(import.meta.dirname, '../src/data/zone-grid.json');
writeFileSync(output, JSON.stringify(file, null, 2) + '\n');
console.log(`${output}: ${cols} × ${rows} células, ${Math.round(file.data.length / 1024)} KB`);
