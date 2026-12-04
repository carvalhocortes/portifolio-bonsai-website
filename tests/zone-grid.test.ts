/** Mapa de zonas: a grade gerada por `npm run zones:grid` e as regras que a produzem. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers';
import { zones, type Zone } from '../src/lib/taxonomy';
import { classify, classifyWorld, climates, koppen } from '../src/lib/zoneRules';
import {
  covers,
  decodeGrid,
  encodeCells,
  packCell,
  unpackCell,
  zoneAt,
  zoneColors,
  type ZoneGridFile,
} from '../src/lib/zoneGrid';

const file = JSON.parse(
  readFileSync(join(root, 'src/data/zone-grid.json'), 'utf8'),
) as ZoneGridFile;
const grid = decodeGrid(file);

/** Cidades cuja zona a página de zonas cita ou que são referência clara de cada clima. */
const cities: [string, number, number, Zone][] = [
  ['Manaus', -3.1, -60.0, 'equatorial'],
  ['Belém', -1.45, -48.5, 'equatorial'],
  ['Porto Velho', -8.76, -63.9, 'equatorial'],
  ['Boa Vista', 2.82, -60.67, 'equatorial'],
  ['Petrolina', -9.4, -40.5, 'semiarid'],
  ['Juazeiro do Norte', -7.21, -39.31, 'semiarid'],
  ['Montes Claros', -16.73, -43.86, 'semiarid'],
  ['Fortaleza', -3.75, -38.53, 'coastal'],
  ['Recife', -8.05, -34.95, 'coastal'],
  ['Salvador', -12.97, -38.5, 'coastal'],
  ['Rio de Janeiro', -22.9, -43.2, 'coastal'],
  ['Santos', -23.95, -46.33, 'coastal'],
  ['Brasília', -15.8, -47.9, 'highland'],
  ['Goiânia', -16.68, -49.25, 'highland'],
  ['Campo Grande', -20.45, -54.6, 'highland'],
  ['Belo Horizonte', -19.9, -43.95, 'highland'],
  ['Campinas', -22.9, -47.06, 'highland'],
  ['São Paulo', -23.55, -46.63, 'highland'],
  ['Campos do Jordão', -22.74, -45.59, 'subtropical'],
  ['Nova Friburgo', -22.28, -42.53, 'subtropical'],
  ['Curitiba', -25.43, -49.27, 'subtropical'],
  ['Florianópolis', -27.6, -48.55, 'subtropical'],
  ['São Joaquim', -28.29, -49.93, 'subtropical'],
  ['Porto Alegre', -30.03, -51.2, 'subtropical'],
];

describe('zone-grid.json', () => {
  it('tem o tamanho declarado e só zonas conhecidas', () => {
    expect(grid.cells.length).toBe(file.cols * file.rows);
    for (const value of new Set(grid.cells)) {
      if (value === 0) continue;
      const guess = unpackCell(value);
      expect(climates, String(value)).toContain(guess?.zone);
      if (guess?.alt) expect(guess.alt).not.toBe(guess.zone);
    }
  });

  it.each(cities)('%s cai na zona esperada', (_, lat, lon, zone) => {
    expect(zoneAt(grid, lat, lon)?.zone).toBe(zone);
  });

  it('oferece a segunda zona nas faixas de transição', () => {
    expect(zoneAt(grid, -23.55, -46.63)).toEqual({ zone: 'highland', alt: 'subtropical' });
    expect(zoneAt(grid, -22.5, -43.18)?.alt).toBe('subtropical'); // Petrópolis
  });

  it('não responde em mar aberto nem fora da grade', () => {
    expect(zoneAt(grid, -20, -33)).toBeNull();
    expect(zoneAt(grid, 48.85, 2.35)).toBeNull();
    expect(covers(grid, 48.85, 2.35)).toBe(false);
    expect(covers(grid, -23.55, -46.63)).toBe(true);
  });

  it('na praia, usa a terra mais próxima', () => {
    expect(zoneAt(grid, -22.99, -43.19)?.zone).toBe('coastal'); // Copacabana, já na água
  });
});

describe('codificação da grade', () => {
  it('ida e volta preserva as células, inclusive sequências longas', () => {
    const cells = new Uint8Array(1000).fill(packCell({ zone: 'coastal' }));
    cells.set([0, 0, packCell({ zone: 'highland', alt: 'subtropical' })], 600);
    const decoded = decodeGrid({
      west: 0,
      north: 0,
      step: 1,
      cols: 100,
      rows: 10,
      data: encodeCells(cells),
    });
    expect([...decoded.cells]).toEqual([...cells]);
  });

  it('toda zona tem cor', () => {
    for (const zone of zones) expect(zoneColors[zone]).toMatch(/^#[0-9a-f]{6}$/);
  });
});

describe('regras de Köppen', () => {
  it('a mesma classe muda de zona conforme o lugar', () => {
    expect(classify(koppen.Aw, -15.6, -56.1, 10)?.zone).toBe('highland'); // Cuiabá
    expect(classify(koppen.Aw, -5.09, -42.8, 3)?.zone).toBe('semiarid'); // Teresina
    expect(classify(koppen.Aw, -22.9, -43.2, 0.1)?.zone).toBe('coastal'); // Rio de Janeiro
  });

  it('climas frios ganham nome próprio, fora das cinco zonas', () => {
    expect(classify(0, -15, -50, 5)).toBeNull();
    expect(classify(koppen.ET, -16.5, -68.1, 5)).toEqual({ zone: 'polar' }); // Andes
    expect(classifyWorld(koppen.firstD + 9, 55.75, 5)).toEqual({ zone: 'cold' }); // Dfb
    expect(classifyWorld(koppen.BSk, 39.7, 9)).toEqual({ zone: 'coldArid' });
  });

  it('entre os trópicos, clima temperado é clima de altitude', () => {
    expect(classifyWorld(koppen.Cfb, 4.7, 5)?.zone).toBe('highland'); // Bogotá
    expect(classifyWorld(koppen.Cfb, 48.85, 2)?.zone).toBe('subtropical'); // Paris
  });
});

describe('zone-grid-world.json', () => {
  const world = decodeGrid(
    JSON.parse(readFileSync(join(root, 'src/data/zone-grid-world.json'), 'utf8')) as ZoneGridFile,
  );
  const places: [string, number, number, string][] = [
    ['Lisboa', 38.72, -9.14, 'subtropical'],
    ['Tóquio', 35.68, 139.7, 'subtropical'],
    ['Buenos Aires', -34.6, -58.38, 'subtropical'],
    ['Sydney', -33.87, 151.2, 'subtropical'],
    ['Singapura', 1.35, 103.82, 'equatorial'],
    ['Miami', 25.76, -80.19, 'coastal'],
    ['Cidade do México', 19.43, -99.13, 'highland'],
    ['Nairóbi', -1.29, 36.82, 'highland'],
    ['Cairo', 30.04, 31.24, 'semiarid'],
    ['Moscou', 55.75, 37.6, 'cold'],
    ['Chicago', 41.88, -87.63, 'cold'],
    ['Sapporo', 43.06, 141.35, 'cold'],
    ['Denver', 39.74, -104.99, 'cold'],
    ['Pequim', 39.9, 116.4, 'coldArid'],
  ];

  it('cobre o globo de 84° N a 60° S', () => {
    expect(world.cells.length).toBe(world.cols * world.rows);
    expect(world.cols * world.step).toBe(360);
  });

  it.each(places)('%s cai no clima esperado', (_, lat, lon, climate) => {
    expect(zoneAt(world, lat, lon, 1)?.zone).toBe(climate);
  });

  it('não responde no meio do oceano', () => {
    expect(zoneAt(world, 0, -140, 1)).toBeNull();
  });
});
