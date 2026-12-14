/**
 * Schemas de coleção que os testes também usam (src/content.config.ts importa daqui, porque
 * `astro:content` não carrega fora do Astro).
 */
import { z } from 'astro/zod';
import { zones } from './taxonomy';
import { seasons } from './calendar';

export const social = z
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

const projectBase = {
  key: z.string(),
  title: z.string(),
  description: z.string(),
  /** `key` da ficha da espécie. */
  species: z.string(),
  sources: z.array(z.string()).default([]),
  translatedFrom: z.coerce.date().optional(),
  updated: z.coerce.date(),
};

/**
 * Projeto-modelo: uma árvore imaginária acompanhada da matéria-prima à forma inicial. As etapas
 * usam tempo relativo (ano 1, 2… e estação do hemisfério sul) em vez de datas: é um exemplo
 * didático, que vale para qualquer ano, e as estações já se ajustam às zonas pelo resto do site.
 * As imagens são ids de ilustrações (IMG-110…) em src/assets/generated/; a que ainda não foi
 * gerada simplesmente não aparece.
 */
export const modelProjectSchema = z.object({
  ...projectBase,
  kind: z.literal('model').default('model'),
  /** Zona climática em que o exemplo se passa. */
  zone: z.enum(zones),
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
  social,
});

/**
 * Demonstração (ADR 0019): um artigo de revista recontado com as fotos dele, cada uma com
 * crédito. A árvore é real e está fora do Brasil: sem `zone`; e não vai ao Instagram: sem `social`.
 */
export const demoProjectSchema = z.object({
  ...projectBase,
  kind: z.literal('demo'),
  /** Chave do artigo em src/data/sources.yaml (com `periodical` e `issue`). */
  source: z.string(),
  /** Quem trabalha a árvore. */
  artist: z.string(),
  /** Autor das fotos, quando a revista dá o nome; entra no crédito. */
  photographer: z.string().optional(),
  stages: z
    .array(
      z.object({
        title: z.string(),
        /** Data ou ano do artigo, como está ("1983", "fevereiro de 2009"). */
        when: z.string().optional(),
        lessons: z.array(z.string()).default([]),
        photos: z
          .array(
            z.object({
              /** Caminho em src/assets/magazine-photos/, sem extensão ("kimura-juniper/03"). */
              file: z.string(),
              /** Página impressa da revista (a do crédito), não a do PDF. */
              page: z.number().int().positive(),
              alt: z.string(),
              /** Rótulos tirados do desenho original, traduzidos; saem na legenda. */
              labels: z.string().optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export const projectSchema = z.union([modelProjectSchema, demoProjectSchema]);
