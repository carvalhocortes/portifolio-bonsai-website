import type pt from './locales/pt';
import type { StyleKey } from '../lib/styles';
import type { SizeKey } from '../lib/sizes';
import type { AgendaPlace } from '../lib/places';
import type { PotColorKey, PotFinishKey, PotGroupKey, PotShapeKey } from '../lib/pots';

/** As chaves de texto vêm do português, que é o original. */
export type MessageKey = keyof typeof pt.messages;

/** Páginas fixas com caminho próprio em cada idioma. */
export type RoutedPage = keyof typeof pt.routes;

/** Termos do glossário (chaves de src/i18n/locales/pt/glossary.ts). */
export type GlossaryKey = keyof typeof pt.glossary;

/** Tarefas do calendário (o `id` de cada tarefa em src/data/calendar.yaml). */
export type CalendarTaskKey = keyof typeof pt.calendar;

/** Obras de src/data/sources.yaml que têm observação. */
export type SourceNoteKey = keyof typeof pt.sources;

/** Espécies com frase "como reconhecer" no identificador (keys das fichas). */
export type IdentifySpeciesKey = keyof typeof pt.identify.species;

/** Pares de espécies parecidas, "a|b" com as duas keys em ordem alfabética. */
export type IdentifyPairKey = keyof typeof pt.identify.pairs;

/** Lugares de src/data/places.yaml que têm texto sobre encontros. */
export type PlaceMeetingKey = keyof typeof pt.places;

export interface GlossaryText {
  term: string;
  definition: string;
}

export interface StyleText {
  name: string;
  description: string;
}

/**
 * Textos de um diagrama SVG de lição (ver src/components/Diagram.astro). Ficam em
 * src/i18n/locales/<idioma>/diagrams/<key-da-lição>.ts, um arquivo por lição.
 */
export interface DiagramText {
  /** Nome curto do desenho: vira o <title> do SVG (o que o leitor de tela anuncia). */
  title: string;
  /** O que o desenho mostra, em uma ou duas frases: vira o <desc> do SVG. */
  desc: string;
  /** Rótulos escritos dentro do desenho, por nome (o SVG usa `labels.trunk`). */
  labels?: Record<string, string>;
  /** Legenda numerada abaixo do desenho; o SVG desenha só os números 1, 2, 3… */
  legend?: string[];
}

/** Os diagramas de uma lição, pelo nome do diagrama (em inglês, kebab-case). */
export type DiagramTexts = Record<string, DiagramText>;

export interface SizeText {
  name: string;
  /** Altura da árvore, do nível da terra ao ápice, sem o vaso. */
  height: string;
  /** Como a árvore é carregada (ex.: "com uma mão"). */
  handling: string;
  /** Texto alternativo da ilustração. */
  alt: string;
  description: string;
}

/** Textos do guia de vasos (src/lib/pots.ts). */
export interface PotsText {
  shapes: Record<
    PotShapeKey,
    {
      /** Nome no catálogo, ex.: "Retangular de cantos vivos". */
      name: string;
      /** Nome curto nas frases da tabela de espécies, ex.: "retangular". */
      short: string;
      /** Como é e para que árvore serve, em duas ou três frases. */
      description: string;
    }
  >;
  finishes: Record<PotFinishKey, string>;
  colors: Record<PotColorKey, string>;
  groups: Record<PotGroupKey, string>;
  /** "a, b ou c" no idioma. */
  joinOr: (items: string[]) => string;
  /** "a, b e c" no idioma. */
  joinAnd: (items: string[]) => string;
}

/**
 * O que cada pasta em src/i18n/locales/ precisa definir. Todo texto traduzível do site mora
 * aqui; src/data/ guarda só os fatos (fontes, páginas, imagens, grafia japonesa).
 * Ver docs/decisions/0014-todo-texto-traduzivel-em-locales.md.
 */
export interface LocaleDefinition {
  /** Código para <html lang> e hreflang (ex.: "pt-BR", "en"). */
  htmlLang: string;
  /** Nome do idioma nele mesmo, mostrado no seletor. */
  name: string;
  routes: Record<RoutedPage, string>;
  messages: Record<MessageKey, string>;
  glossary: Record<GlossaryKey, GlossaryText>;
  styles: Record<StyleKey, StyleText>;
  sizes: Record<SizeKey, SizeText>;
  pots: PotsText;
  calendar: Record<CalendarTaskKey, string>;
  /** Observação de cada obra na página de Referências. */
  sources: Record<SourceNoteKey, string>;
  /** Identificador de árvore: como reconhecer cada espécie e a diferença entre pares parecidos. */
  identify: {
    species: Record<IdentifySpeciesKey, string>;
    pairs: Record<IdentifyPairKey, string>;
  };
  /** Encontros de cada lugar do diretório, pelo `id` em src/data/places.yaml. */
  places: Record<PlaceMeetingKey, string>;
  /** Linhas da agenda por mês típico, pelo `place` de `agenda` em src/lib/places.ts. */
  agenda: Record<AgendaPlace, string>;
  /**
   * Textos dos diagramas das lições, pela key da lição. Montado sozinho a partir dos arquivos de
   * ./locales/<idioma>/diagrams/ (ver src/i18n/diagrams.ts).
   */
  diagrams: Record<string, DiagramTexts>;
}
