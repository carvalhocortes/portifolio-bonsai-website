# 0006. Identificadores do código em inglês

Data: 2026-12-02 · Status: Aceito

## Contexto

O site é em três idiomas e pode receber contribuições de fora do Brasil.

## Decisão

Variáveis, funções, componentes, props, campos de frontmatter, chaves de texto (`nav.home`), classes e variáveis de CSS,
nomes de arquivos de código e valores de enum (`beginner`, `subtropical`) ficam **em inglês**.
Comentários, documentação, mensagens de teste e mensagens de erro continuam em português.

## Consequências

- ✅ Código consistente e legível para qualquer pessoa; nada de misturar `getLicoes` com `render`.
- ⚠️ Quem escreve conteúdo usa campos em inglês no frontmatter (`title`, `level`), mesmo escrevendo em português.
- ⚠️ Os slugs (nomes de arquivo de conteúdo) **não** seguem a regra: são URL pública e ficam no idioma da página.
