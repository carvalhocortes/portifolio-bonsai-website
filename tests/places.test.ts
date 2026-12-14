/** Diretório "Perto de você" (src/data/places.yaml): cada item precisa estar completo e conferido. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from './helpers';
import { locales } from '../src/i18n';
import { agenda, isStale, placesByState, publishedPlaces, validatePlace } from '../src/lib/places';

const raw = parse(readFileSync(join(root, 'src/data/places.yaml'), 'utf8')) as Record<
  string,
  unknown
>[];
const now = new Date().toISOString().slice(0, 10);

describe('places.yaml', () => {
  it('é uma lista com itens', () => {
    expect(Array.isArray(raw)).toBe(true);
    expect(raw.length).toBeGreaterThan(0);
  });

  it.each(raw.map((p) => [String(p.id ?? p.name), p] as const))(
    '%s: campos obrigatórios, UF, tipo, zona e data válidos',
    (_, place) => {
      expect(validatePlace(place, now)).toEqual([]);
    },
  );

  it('não repete id', () => {
    const ids = raw.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('texto de encontros é de lugar cadastrado', () => {
    const ids = new Set(raw.map((p) => String(p.id)));
    for (const id of Object.keys(locales.pt.places)) expect(ids, id).toContain(id);
  });

  it('o id termina na UF do item', () => {
    for (const p of raw)
      expect(String(p.id), String(p.id)).toMatch(new RegExp(`-${String(p.state).toLowerCase()}$`));
  });

  it('não traz telefone (só site, Instagram e e-mail institucional)', () => {
    const text = JSON.stringify(raw);
    expect(text).not.toMatch(/\(?\d{2}\)?\s?9?\d{4}-?\d{4}/);
    expect(text).not.toMatch(/wa\.me|whatsapp/i);
  });
});

describe('validação', () => {
  const ok = {
    id: 'clube-x-sp',
    name: 'Clube X',
    kind: 'club',
    state: 'SP',
    city: 'São Paulo',
    zone: 'highland',
    instagram: 'clubex',
    checked: '2026-01-10',
  };

  it('aceita um item completo', () => {
    expect(validatePlace(ok, '2026-12-02')).toEqual([]);
  });

  it('recusa UF, tipo e zona desconhecidos', () => {
    const errors = validatePlace({ ...ok, state: 'XX', kind: 'bar', zone: 'tundra' }, '2026-12-02');
    expect(errors).toHaveLength(3);
  });

  it('recusa conferência no futuro e data malformada', () => {
    expect(validatePlace({ ...ok, checked: '2027-01-01' }, '2026-12-02')).toHaveLength(1);
    expect(validatePlace({ ...ok, checked: '2026-02-30' }, '2026-12-02')).toHaveLength(1);
  });

  it('recusa texto de encontros no YAML (ele fica em src/i18n/locales)', () => {
    expect(validatePlace({ ...ok, meetings: { pt: 'mensal' } }, '2026-12-02')).toHaveLength(1);
  });

  it('exige site ou Instagram', () => {
    const { instagram: _, ...rest } = ok;
    expect(validatePlace(rest, '2026-12-02')).toEqual(['precisa de "url" ou "instagram"']);
  });

  it('item com mais de 12 meses sem conferência fica velho', () => {
    expect(isStale({ checked: '2025-12-02' }, '2026-12-02')).toBe(false);
    expect(isStale({ checked: '2025-12-01' }, '2026-12-02')).toBe(true);
  });
});

describe('página', () => {
  it('tira os itens velhos e ordena por estado e nome', () => {
    const list = publishedPlaces(now);
    expect(list.every((p) => !isStale(p, now))).toBe(true);
    const groups = placesByState(list);
    expect(new Set(groups.map((g) => g.state)).size).toBe(groups.length);
    for (const { places } of groups) {
      const names = places.map((p) => p.name);
      expect(names).toEqual([...names].sort(new Intl.Collator('pt-BR').compare));
    }
  });
});

describe('agenda por mês típico', () => {
  it('só traz lugares cadastrados, com mês válido e texto nos três idiomas', () => {
    const ids = new Set(raw.map((p) => String(p.id)));
    for (const { month, place } of agenda) {
      expect(ids, place).toContain(place);
      expect(month).toBeGreaterThanOrEqual(1);
      expect(month).toBeLessThanOrEqual(12);
      for (const l of Object.values(locales)) expect(l.agenda[place], place).toBeTruthy();
    }
  });
});
