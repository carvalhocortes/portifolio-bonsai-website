# 0010. Uma rota única gera todas as páginas

Data: 2026-12-02 · Status: Aceito

## Contexto

Com URLs traduzidas, cada página fixa teria um arquivo por idioma em `src/pages/` (`sobre.astro`, `en/about.astro`,
`es/acerca-de.astro`…), multiplicando arquivos a cada idioma novo.

## Decisão

`src/pages/[...path].astro` gera todas as páginas e lições de todos os idiomas a partir de `src/i18n/routes.ts` e das
coleções, e delega o conteúdo para componentes em `src/views/`. O roteamento i18n nativo do Astro não é usado.

## Alternativas

- **Roteamento i18n do Astro:** cuida de prefixos, mas não de slugs traduzidos, e exigiria arquivos duplicados.

## Consequências

- ✅ Idioma novo não exige criar páginas; a lista de URLs fica num lugar só.
- ⚠️ Esse arquivo concentra a lógica de rotas. Página fixa nova = rota em cada `locales/*.ts` + um ramo nesse arquivo.
