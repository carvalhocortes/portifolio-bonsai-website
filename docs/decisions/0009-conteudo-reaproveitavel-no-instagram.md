# 0009. Conteúdo pensado para virar carrossel no Instagram

Data: 2026-12-02 · Status: Aceito

## Decisão

- Toda lição tem um bloco `social` no frontmatter: `summary`, `slides` (até 8), `caption` e `hashtags`, traduzido como
  o resto. O schema e os testes conferem os limites.
- `npm run social -- <key> [idioma]` gera o carrossel em PNG 1080×1350 (capa, slides do frontmatter e slide final com link e fontes) e a legenda com UTM, em `social/` (fora do Git). O desenho é o mesmo das imagens de compartilhamento (`src/lib/cards.ts`, Satori + resvg).
- As ilustrações não levam texto: os rótulos entram por cima, no idioma certo.
- **Imagens de livros não vão para o Instagram**: lá a citação perde o contexto de estudo que a justifica.

## Consequências

- ✅ Um texto, dois canais, sem reescrever.
- ⚠️ Cada lição custa um pouco mais para escrever (o resumo em slides).
