import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { difficulties, foliages, levels, lights, zones } from './lib/taxonomy';
// identificador
import { leafArrangements, leafMargins, leafSizes, leafTypes, marks } from './lib/taxonomy';
import { projectSchema, social } from './lib/contentSchemas';

/**
 * Cada arquivo fica em <coleção>/<idioma>/<slug>.mdx. O slug pode mudar de
 * idioma para idioma; o que liga as traduções é o campo `key`.
 */

const lessons = defineCollection({
  loader: glob({ base: './src/content/lessons', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    title: z.string(),
    description: z.string(),
    level: z.enum(levels),
    order: z.number().int().positive(),
    /** Keys das lições anteriores da trilha de que esta depende; o índice da trilha mostra os títulos. */
    requires: z.array(z.string()).default([]),
    zones: z.array(z.enum(zones)).optional(),
    sources: z.array(z.string()).default([]),
    /** Data da versão em português que esta tradução acompanha. */
    translatedFrom: z.coerce.date().optional(),
    updated: z.coerce.date(),
    social,
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

const zone = z.enum(zones);

const species = defineCollection({
  loader: glob({ base: './src/content/species', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    /** Nome popular no idioma do arquivo. */
    commonName: z.string(),
    scientificName: z.string(),
    synonyms: z.array(z.string()).default([]),
    /**
     * Outros nomes populares e de loja, no idioma do arquivo ("zimbro", "tuia-kaizuka"): aparecem na ficha e valem
     * no filtro por nome da lista de espécies e na busca. Só nomes conferidos na botânica.
     */
    otherNames: z.array(z.string()).default([]),
    family: z.string(),
    native: z.boolean(),
    zones: z.object({
      good: z.array(zone),
      careful: z.array(zone).default([]),
      poor: z.array(zone).default([]),
    }),
    light: z.enum(lights),
    difficulty: z.enum(difficulties),
    /** Decídua, perene de folha larga ou conífera (as decíduas de agulha, como o lariço, contam como coníferas). */
    foliage: z.enum(foliages),
    description: z.string(),
    sources: z.array(z.string()).default([]),
    translatedFrom: z.coerce.date().optional(),
    updated: z.coerce.date(),
    social,
    // identificador
    /** Como é a folha. Cada traço é uma lista: vale mais de um valor quando a espécie (ou o gênero) varia. */
    leaf: z.object({
      type: z.array(z.enum(leafTypes)).min(1),
      arrangement: z.array(z.enum(leafArrangements)).min(1),
      size: z.array(z.enum(leafSizes)).min(1),
      margin: z.array(z.enum(leafMargins)).min(1),
    }),
    /** Sinais marcantes (flor, fruto, espinho, látex...). */
    marks: z.array(z.enum(marks)).default([]),
    /** Keys de fichas parecidas; a frase de diferença de cada par fica em src/i18n/locales/<idioma>/identify.ts. */
    lookalikes: z.array(z.string()).default([]),
  }),
});

// projetos
/** Diários de projeto: projetos-modelo e demonstrações das revistas (src/lib/contentSchemas.ts). */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: projectSchema,
});

export const collections = { lessons, pages, species, projects };
