import type pt from './locales/pt';

/** As chaves de texto vêm do português, que é o original. */
export type MessageKey = keyof typeof pt.messages;

/** Páginas fixas com caminho próprio em cada idioma. */
export type RoutedPage = keyof typeof pt.routes;

/** O que cada arquivo em src/i18n/locales/ precisa definir. */
export interface LocaleDefinition {
  /** Código para <html lang> e hreflang (ex.: "pt-BR", "en"). */
  htmlLang: string;
  /** Nome do idioma nele mesmo, mostrado no seletor. */
  name: string;
  routes: Record<RoutedPage, string>;
  messages: Record<MessageKey, string>;
}
