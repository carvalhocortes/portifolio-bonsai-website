import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { difficulties, foliages, levels, lights, zones } from './lib/taxonomy';
// identificador
import { leafArrangements, leafMargins, leafSizes, leafTypes, marks } from './lib/taxonomy';
import { seasons } from './lib/calendar'; // projetos

/**
 * Cada arquivo fica em <coleção>/<idioma>/<slug>.mdx. O slug pode mudar de
 * idioma para idioma; o que liga as traduções é o campo `key`.
 */

const social = z
  .object({
    summary: z.string(),
    slides: z
      .array(z.object({ title: z.string(), text: z.string().optional() }))
      .min(1)
      .max(8),
    caption: z.string(),
    hashtags: z.array(z.string()).default([]),
  })
  .optional();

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
/**
 * Diários de projeto (projetos-modelo): uma árvore imaginária acompanhada da matéria-prima à
 * forma inicial. As etapas usam tempo relativo (ano 1, 2… e estação do hemisfério sul) em vez
 * de datas: é um exemplo didático, que vale para qualquer ano, e as estações já se ajustam às
 * zonas pelo resto do site. As imagens são ids de ilustrações (IMG-110…) em src/assets/generated/;
 * a que ainda não foi gerada simplesmente não aparece.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    title: z.string(),
    description: z.string(),
    /** `key` da ficha da espécie. */
    species: z.string(),
    /** Zona climática em que o exemplo se passa. */
    zone,
    stages: z
      .array(
        z.object({
          year: z.number().int().positive(),
          season: z.enum(seasons),
          title: z.string(),
          /** `key` das lições da técnica usada na etapa. */
          lessons: z.array(z.string()).default([]),
          images: z.array(z.string()).default([]),
          /** Texto alternativo de cada imagem, na mesma ordem de `images`. */
          alts: z.array(z.string()).default([]),
        }),
      )
      .min(1),
    sources: z.array(z.string()).default([]),
    translatedFrom: z.coerce.date().optional(),
    updated: z.coerce.date(),
    social,
  }),
});

export const collections = { lessons, pages, species, projects };
