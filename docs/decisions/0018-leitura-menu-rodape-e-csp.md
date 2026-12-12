# 0018. Linha de leitura, menu que abre no celular, rodapé de volta e CSP com hashes

Data: 2026-12-04 · Status: Aceito (ajusta a 0012 e a 0013)

## Contexto

A auditoria de 2026-12-04 mediu a lição de aramação numa tela de 1440 px: a linha tinha cerca de 110 caracteres
(a coluna de texto ocupava 57rem, e `--measure` não limitava nada), o texto era justificado com recuo de primeira
linha, o que abria buracos entre as palavras no celular. No celular, a lista de lições do nível vinha antes do
título. O menu do celular era uma faixa rolável que escondia Calendário, Glossário e "Mais" sem dar sinal de que
havia mais itens. O site não tinha rodapé (a 0013 o tirou) e não declarava política de segurança de conteúdo.

## Decisão

- **Linha de leitura (revista em 2026-12-04, a pedido do dono):** o texto corrido ocupa toda a coluna principal, até
  a barra lateral, e é justificado, com hifenização automática (`hyphens: auto`, idioma pelo `lang` da página) para
  não abrir buracos entre as palavras. Sem recuo de primeira linha. A primeira versão desta decisão alinhava à
  esquerda e limitava a linha a 36rem; o dono achou o texto estreito demais, longe da barra lateral. Passos,
  comparações e legendas, que são colunas estreitas, continuam alinhados à esquerda. A barra lateral continua à
  direita (0013).
- **Lição:** o título vem primeiro em qualquer largura. A lista do nível vira um bloco recolhível (`<details>`, sem
  JS) com o resumo "Iniciante · lição 12 de 14" e uma barra de progresso: abaixo de 1024 px, logo depois do
  cabeçalho; na tela larga, na barra lateral, abaixo do índice da lição.
- **Índice da trilha:** cada nível é uma sequência numerada (o número recomeça por nível, como nas lições e nas
  legendas do Instagram), ligada por uma linha, com o nível fixo à esquerda na tela larga. Cada lição mostra a
  primeira imagem do texto, a descrição, o tempo de leitura e as lições da seção "Antes de começar". A lição lida
  fica marcada (`localStorage`, chave `nebari:read`), gravada quando o leitor chega ao fim do texto ou pelo botão.
- **Menu no celular:** abaixo de 64rem (era 56rem até 2026-12-12, quando "Comece aqui" entrou no menu principal), um botão "Menu" (`<details>`) abre um painel com todas as páginas, as de
  apoio e os idiomas. Abre pelo teclado e sem JS; com JS, fecha com Esc e com clique fora.
- **Rodapé de volta:** autoria, licenças (textos CC BY-NC-SA 4.0, código AGPL v3, direitos reservados da marca, das
  ilustrações e das obras citadas), contato, repositório, idiomas e as páginas Sobre, Referências, Perguntas
  frequentes e Buscar. As páginas de apoio continuam também no menu "Mais".
- **CSP por `<meta>` sem `'unsafe-inline'`:** o Astro (`security.csp: true` no `astro.config.mjs`) calcula o hash
  de cada script e estilo inline que gera; o `BaseLayout` acrescenta as diretivas e as origens externas só quando
  a chave correspondente de `src/config.ts` existe (GoatCounter, Giscus, Web3Forms). Pagefind precisa de
  `'wasm-unsafe-eval'`. Nenhum script pode ser `is:inline` com código (só `src`), nem usar `define:vars`, nem
  atributo `style=""` no HTML: textos vão em `data-*`, e larguras calculadas, em atributos SVG.
- **Marca fora do HTML:** símbolo e logotipo em letra viram arquivos SVG externos aplicados como máscara sobre
  `currentColor` (a troca de cor no modo escuro continua).

## Consequências

- ✅ Linha confortável em qualquer tela; a lição abre pelo conteúdo no celular; todo o menu fica à vista.
- ✅ A CSP bloqueia script injetado sem afrouxar com `'unsafe-inline'`, e o HTML de cada página perde cerca de 33 KB.
- ⚠️ A CSP por `<meta>` não aceita `frame-ancestors` nem relatórios; o GitHub Pages não deixa mandar cabeçalhos.
- ⚠️ A CSP só vale no build (`astro dev` não a aplica): conferir busca, lightbox e filtros no `astro preview`.
- ⚠️ Pré-requisitos e miniatura da trilha saem do texto-fonte da lição (`src/views/lessonSummary.ts`): a seção
  precisa começar com "Antes", "Before" ou "Lo que necesitas saber", e a imagem, ser importada no topo do MDX.
