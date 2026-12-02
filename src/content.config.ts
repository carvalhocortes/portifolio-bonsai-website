import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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

export const zones = ['equatorial', 'semiarid', 'coastal', 'highland', 'subtropical'] as const;
export const levels = ['beginner', 'intermediate', 'advanced'] as const;

const lessons = defineCollection({
  loader: glob({ base: './src/content/lessons', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    title: z.string(),
    description: z.string(),
    level: z.enum(levels),
    order: z.number().int().positive(),
    minutes: z.number().int().positive(),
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

export const lights = ['fullSun', 'sunOrPartialShade', 'partialShade'] as const;
export const difficulties = ['easy', 'medium', 'hard'] as const;

const zone = z.enum(zones);

const species = defineCollection({
  loader: glob({ base: './src/content/species', pattern: '**/*.mdx' }),
  schema: z.object({
    key: z.string(),
    /** Nome popular no idioma do arquivo. */
    commonName: z.string(),
    scientificName: z.string(),
    synonyms: z.array(z.string()).default([]),
    family: z.string(),
    native: z.boolean(),
    zones: z.object({
      good: z.array(zone),
      careful: z.array(zone).default([]),
      poor: z.array(zone).default([]),
    }),
    light: z.enum(lights),
    difficulty: z.enum(difficulties),
    description: z.string(),
    sources: z.array(z.string()).default([]),
    translatedFrom: z.coerce.date().optional(),
    updated: z.coerce.date(),
    social,
  }),
});

export const collections = { lessons, pages, species };
