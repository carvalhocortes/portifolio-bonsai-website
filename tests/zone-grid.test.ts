/** Mapa de zonas: a grade gerada por `npm run zones:grid` e as regras que a produzem. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers';
import { zones, type Zone } from '../src/lib/taxonomy';
import { classify, koppen } from '../src/lib/zoneRules';
import {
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
      expect(zones, String(value)).toContain(guess?.zone);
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

  it('classes frias ou sem dado ficam sem zona', () => {
    expect(classify(0, -15, -50, 5)).toBeNull();
    expect(classify(29, -16.5, -68.1, 5)).toBeNull(); // tundra dos Andes
  });
});
