/**
 * Gera as grades que o mapa da página de zonas consulta:
 *   src/data/zone-grid.json        Brasil e vizinhança, células de 0,05° (uns 5,5 km)
 *   src/data/zone-grid-world.json  mundo, células de 0,1° (uns 11 km)
 *
 *   npm run zones:grid -- <pasta>/1991_2020
 *
 * A pasta vem do mapa de Köppen-Geiger de Beck et al. (2023), CC BY 4.0:
 * https://doi.org/10.6084/m9.figshare.21789074 (koppen_geiger_tif.zip). Ela não entra no
 * repositório; só as grades já convertidas em zonas (regras em src/lib/zoneRules.ts).
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fromFile } from 'geotiff';
import type { Zone } from '../src/lib/taxonomy';
import { classify, classifyWorld, isZone, koppen, type ZoneGuess } from '../src/lib/zoneRules';
import { encodeCells, packCell, unpackCell, type ZoneGridFile } from '../src/lib/zoneGrid';

const COOL_SUMMER = [koppen.Csb, koppen.Cwb, koppen.Cfb];

interface Options {
  /** Arquivo do conjunto de dados e quantos pixels ele tem por grau. */
  file: string;
  pixelsPerDegree: number;
  west: number;
  east: number;
  north: number;
  south: number;
  /** Pixels por célula (lado). */
  block: number;
  /** A grade dá a volta no globo: a coluna da direita é vizinha da da esquerda. */
  wraps: boolean;
  /** Até quantas células de uma divisa a zona do outro lado vira a alternativa. */
  borderReach: number;
  rule: (code: number, lat: number, lon: number, coast: number) => ZoneGuess | null;
  output: string;
}

async function build(options: Options) {
  const { pixelsPerDegree, west, east, north, south, block, wraps } = options;
  const tiff = await fromFile(options.file);
  const image = await tiff.getImage();
  if (image.getWidth() !== 360 * pixelsPerDegree)
    throw new Error(`${options.file}: largura inesperada (${image.getWidth()})`);
  const left = (west + 180) * pixelsPerDegree;
  const top = (90 - north) * pixelsPerDegree;
  const width = (east - west) * pixelsPerDegree;
  const height = (north - south) * pixelsPerDegree;
  const [pixels] = (await image.readRasters({
    window: [left, top, left + width, top + height],
  })) as unknown as [Uint8Array];
  tiff.close();

  const cols = width / block;
  const rows = height / block;
  const step = block / pixelsPerDegree;
  const minLand = Math.ceil((block * block) / 12);

  // 1. Classe de Köppen de cada célula.
  const codes = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const count = new Uint8Array(31);
      let land = 0;
      for (let y = 0; y < block; y++) {
        for (let x = 0; x < block; x++) {
          const code = pixels[(r * block + y) * width + c * block + x];
          if (code > 0 && code <= 30) {
            count[code]++;
            land++;
          }
        }
      }
      if (land < minLand) continue;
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

  const neighbours = (i: number) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const out: number[] = [];
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        let nc = c + dc;
        if (wraps) nc = (nc + cols) % cols;
        if ((dr || dc) && nr >= 0 && nc >= 0 && nr < rows && nc < cols) out.push(nr * cols + nc);
      }
    return out;
  };

  // 2. Mar: células sem dado ligadas à borda da grade (lagos e represas ficam de fora).
  const sea = new Uint8Array(cols * rows);
  let queue: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const edge = r === 0 || r === rows - 1 || (!wraps && (c === 0 || c === cols - 1));
      if (edge && !codes[r * cols + c]) {
        sea[r * cols + c] = 1;
        queue.push(r * cols + c);
      }
    }
  }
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
      const lat = north - (r + 0.5) * step;
      const lon = west + (c + 0.5) * step;
      cells[i] = packCell(options.rule(codes[i], lat, lon, coast[i] * step));
    }
  }

  // 5. Perto de uma divisa entre zonas do site, a zona do outro lado vira a alternativa.
  const reach = options.borderReach;
  const withBorders = cells.slice();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const guess = unpackCell(cells[r * cols + c]);
      if (!guess || guess.alt || !isZone(guess.zone)) continue;
      const seen = new Map<Zone, number>();
      for (let dr = -reach; dr <= reach; dr++)
        for (let dc = -reach; dc <= reach; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
          const other = unpackCell(cells[nr * cols + nc])?.zone;
          if (isZone(other) && other !== guess.zone) seen.set(other, (seen.get(other) ?? 0) + 1);
        }
      const [alt] = [...seen].sort((a, b) => b[1] - a[1])[0] ?? [];
      if (alt) withBorders[r * cols + c] = packCell({ zone: guess.zone, alt });
    }
  }

  const file: ZoneGridFile = { west, north, step, cols, rows, data: encodeCells(withBorders) };
  const output = join(import.meta.dirname, '../src/data', options.output);
  writeFileSync(output, JSON.stringify(file, null, 2) + '\n');
  console.log(`${output}: ${cols} × ${rows} células, ${Math.round(file.data.length / 1024)} KB`);
}

const folder = process.argv[2];
if (!folder) {
  console.error('Uso: npm run zones:grid -- <pasta 1991_2020 do koppen_geiger_tif.zip>');
  process.exit(1);
}

// Brasil com folga, incluindo Fernando de Noronha: mapa de 1 km, regras ajustadas por região.
await build({
  file: join(folder, 'koppen_geiger_0p00833333.tif'),
  pixelsPerDegree: 120,
  west: -74,
  east: -32,
  north: 5.5,
  south: -34,
  block: 6,
  wraps: false,
  borderReach: 2,
  rule: classify,
  output: 'zone-grid.json',
});

// Mundo, sem a Antártida: mapa de 0,1°, só a classe de Köppen, a latitude e o mar.
await build({
  file: join(folder, 'koppen_geiger_0p1.tif'),
  pixelsPerDegree: 10,
  west: -180,
  east: 180,
  north: 84,
  south: -60,
  block: 1,
  wraps: true,
  borderReach: 1,
  rule: (code, lat, _lon, coast) => classifyWorld(code, lat, coast),
  output: 'zone-grid-world.json',
});
