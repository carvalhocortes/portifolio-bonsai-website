# 0003. Conteúdo em MDX, traduções ligadas por `key`

Data: 2026-12-02 · Status: Aceito

## Contexto

Lições e páginas de texto precisam de formatação rica, componentes (citação, figura, aviso regional) e metadados
(nível, ordem, fontes, bloco para Instagram). As URLs mudam por idioma.

## Decisão

- Coleções `lessons` e `pages` (Content Collections, `src/content.config.ts`) com schema validado.
- Arquivos em `src/content/<coleção>/<idioma>/<slug>.mdx`. O **nome do arquivo** vira a URL naquele idioma; o campo
  **`key`** (em inglês, estável) liga as traduções e identifica a discussão de comentários.
- Componentes (`Ref`, `Quote`, `Figure`, `ZoneNote`, `RegionalNotice`) ficam disponíveis no MDX sem import.

## Alternativas

- **CMS headless:** interface amigável, mas mais um serviço e conteúdo fora do Git.
- **Mesmo slug em todos os idiomas:** dispensaria a `key`, mas as URLs ficariam em português para todos.

## Consequências

- ✅ Conteúdo versionado no Git, revisável em PR, validado no build.
- ⚠️ Editar exige conhecer Markdown/MDX e rodar os testes.
- ⚠️ A `key` não pode mudar depois de publicada (perderia o histórico de comentários).
