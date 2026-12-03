/** Listas fixas usadas no schema, nas páginas e nos testes (sem depender do Astro). */
export const zones = ['equatorial', 'semiarid', 'coastal', 'highland', 'subtropical'] as const;
export type Zone = (typeof zones)[number];

export const levels = ['beginner', 'intermediate', 'advanced'] as const;
export type Level = (typeof levels)[number];

export const lights = ['fullSun', 'sunOrPartialShade', 'partialShade'] as const;
export const difficulties = ['easy', 'medium', 'hard'] as const;

/** Categoria de folhagem, a primeira escolha na lista de espécies. */
export const foliages = ['deciduous', 'broadleafEvergreen', 'conifer'] as const;
export type Foliage = (typeof foliages)[number];

// identificador
/** Traços da folha usados no identificador de árvore. Nas folhas compostas, o tamanho é o do folíolo. */
export const leafTypes = ['simple', 'compound', 'needle', 'scale'] as const;
export const leafArrangements = ['alternate', 'opposite', 'whorled', 'clustered'] as const;
/** tiny < 1 cm, small 1–3 cm, medium 3–7 cm, large > 7 cm. */
export const leafSizes = ['tiny', 'small', 'medium', 'large'] as const;
export const leafMargins = ['entire', 'toothed', 'lobed'] as const;
/** Sinais que se veem sem saber botânica. `succulent` também é o quarto cartão do passo 1. */
export const marks = [
  'flowers',
  'fruit',
  'aerialRoots',
  'thorns',
  'latex',
  'peelingBark',
  'aromatic',
  'succulent',
] as const;
export type LeafType = (typeof leafTypes)[number];
export type Mark = (typeof marks)[number];
