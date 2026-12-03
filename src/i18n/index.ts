/**
 * Registro dos idiomas do site. Cada idioma é uma pasta em ./locales/ com todo o texto traduzível
 * (interface, glossário, estilos, tamanhos, calendário, notas das fontes). Ver ADR 0014.
 *
 * Para criar um idioma novo:
 *   1. copie ./locales/en/ para ./locales/<código>/ e traduza todos os arquivos;
 *   2. registre o arquivo em `locales`, abaixo;
 *   3. crie src/content/lessons/<código>/ e src/content/pages/<código>/ com todas as traduções.
 * Os testes (e por isso o deploy) falham enquanto faltar qualquer texto, rota ou conteúdo.
 */
import pt from './locales/pt';
import en from './locales/en';
import es from './locales/es';
import type { LocaleDefinition, MessageKey } from './types';

export type { MessageKey, RoutedPage } from './types';

export const locales = { pt, en, es } satisfies Record<string, LocaleDefinition>;

export type Locale = keyof typeof locales;
export const localeCodes = Object.keys(locales) as Locale[];
/** O português é o original e fica na raiz do site. */
export const defaultLocale: Locale = 'pt';

const byLocale = <T>(pick: (d: LocaleDefinition) => T) =>
  Object.fromEntries(localeCodes.map((l) => [l, pick(locales[l])])) as Record<Locale, T>;

/** Código usado em <html lang> e hreflang. */
export const htmlLang = byLocale((d) => d.htmlLang);
export const localeName = byLocale((d) => d.name);
export const messages = byLocale((d) => d.messages);

export function useTranslations(locale: Locale) {
  return (key: MessageKey) => messages[locale][key];
}
