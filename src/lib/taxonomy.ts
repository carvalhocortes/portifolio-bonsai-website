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
