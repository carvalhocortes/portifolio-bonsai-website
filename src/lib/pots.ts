import raw from '../data/pots.yaml?raw';
import { loadData, sourceRefSchema, text, z, type SourceRef } from './data';
import { styleKeys } from './styles';
import { locales, type Locale } from '../i18n';

/**
 * Guia de vasos: modelos (forma), acabamentos (com ou sem esmalte), cores e o vaso indicado para
 * cada espécie. Os fatos ficam em src/data/pots.yaml; nomes e descrições, em
 * src/i18n/locales/<idioma>/pots.ts (ADR 0014). O desenho de cada modelo está em src/lib/pot-shapes.ts.
 */

/** Modelos na ordem do catálogo: do mais formal ao mais livre. */
export const potShapeKeys = [
  'rectangular',
  'soft-rectangular',
  'oval',
  'round',
  'drum',
  'square',
  'hexagonal',
  'lotus',
  'cascade',
  'crescent',
  'nanban',
  'tray',
] as const;
export type PotShapeKey = (typeof potShapeKeys)[number];

/** Superfície do vaso. `either` = tanto faz, desde que discreto. */
export const potFinishKeys = ['unglazed', 'matte', 'glazed', 'either'] as const;
export type PotFinishKey = (typeof potFinishKeys)[number];

/** Cores de vaso usadas nas indicações. A amostra de cor fica em `potColorHex`. */
export const potColorKeys = [
  'dark-brown',
  'brown',
  'red-brown',
  'terracotta',
  'gray',
  'cream',
  'white',
  'yellow',
  'green',
  'celadon',
  'blue',
  'dark-blue',
  'purple',
] as const;
export type PotColorKey = (typeof potColorKeys)[number];

/** Amostras aproximadas, só para a pessoa visualizar o tom (no SVG, via `fill`: a CSP não aceita style inline). */
export const potColorHex: Record<PotColorKey, string> = {
  'dark-brown': '#3d2a1e',
  brown: '#6b4a33',
  'red-brown': '#8a3f2a',
  terracotta: '#b5643c',
  gray: '#7d7a74',
  cream: '#e6d9bb',
  white: '#f3f0e8',
  yellow: '#d6b04a',
  green: '#4f6b45',
  celadon: '#9fb8a0',
  blue: '#3f6fa0',
  'dark-blue': '#233a5e',
  purple: '#5a3f5e',
};

/** Grupos da tabela de espécies, na ordem em que aparecem. */
export const potGroupKeys = ['conifer', 'deciduous', 'flowering', 'evergreen'] as const;
export type PotGroupKey = (typeof potGroupKeys)[number];

const shapeEntrySchema = z.strictObject({
  japanese: text,
  /** Estilos que o modelo costuma receber (chaves de src/lib/styles.ts). */
  styles: z.array(z.enum(styleKeys)).min(1),
  refs: z.array(sourceRefSchema).optional(),
});

const speciesEntrySchema = z.strictObject({
  group: z.enum(potGroupKeys),
  shapes: z.array(z.enum(potShapeKeys)).min(1).max(3),
  finish: z.enum(potFinishKeys),
  colors: z.array(z.enum(potColorKeys)).min(1).max(4),
  refs: z.array(sourceRefSchema).optional(),
});
export type PotSpeciesEntry = z.infer<typeof speciesEntrySchema>;

const potsSchema = z.strictObject({
  shapes: z.strictObject(
    Object.fromEntries(potShapeKeys.map((k) => [k, shapeEntrySchema])) as Record<
      PotShapeKey,
      typeof shapeEntrySchema
    >,
  ),
  /** Vaso indicado por espécie, pela `key` da ficha. */
  species: z.record(z.string(), speciesEntrySchema),
});

export const pots = loadData('pots.yaml', raw, potsSchema);

export function potShapesFor(locale: Locale) {
  return potShapeKeys.map((key) => ({
    key,
    japanese: pots.shapes[key].japanese,
    styles: pots.shapes[key].styles,
    refs: pots.shapes[key].refs ?? [],
    ...locales[locale].pots.shapes[key],
  }));
}

/** Vaso indicado para uma espécie, ou nada se ela ainda não estiver na tabela. */
export function potForSpecies(key: string): PotSpeciesEntry | undefined {
  return pots.species[key];
}

/** Frase curta, ex.: "Oval ou retangular · sem esmalte · marrom, cinza". */
export function potSummary(
  locale: Locale,
  entry: PotSpeciesEntry,
): {
  shapes: string;
  finish: string;
  colors: string;
} {
  const l = locales[locale].pots;
  const names = entry.shapes.map((s) => l.shapes[s].short);
  const shapes = l.joinOr(names);
  return {
    shapes: shapes.charAt(0).toUpperCase() + shapes.slice(1),
    finish: l.finishes[entry.finish],
    colors: l.joinAnd(entry.colors.map((c) => l.colors[c])),
  };
}

/**
 * Referências que o <PotCatalog /> e o <PotSpeciesTable /> mostram, na posição de cada componente
 * no texto: assim a numeração das citações segue a ordem de leitura da página.
 */
export function refsWithPotComponents<R>(
  body: string,
  refsOf: (chunk: string) => R[],
): (R | SourceRef)[] {
  const shapeRefs = potShapeKeys.flatMap((k) => pots.shapes[k].refs ?? []);
  const speciesRefs = Object.values(pots.species).flatMap((e) => e.refs ?? []);
  const parts = body.split(/(<PotCatalog\s*\/>|<PotSpeciesTable\s*\/>)/);
  return parts.flatMap((part): (R | SourceRef)[] =>
    /^<PotCatalog/.test(part)
      ? shapeRefs
      : /^<PotSpeciesTable/.test(part)
        ? speciesRefs
        : refsOf(part),
  );
}
