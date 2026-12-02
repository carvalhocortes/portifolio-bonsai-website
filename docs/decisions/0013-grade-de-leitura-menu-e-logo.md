# 0013. Grade de leitura única, menu todo no topo e logo vetorizado do original

Data: 2026-12-02 · Status: Aceito (ajusta a 0012)

## Contexto

Depois da 0012, o título de toda página começava na margem do logo, mas o texto não: nas lições ele começava depois
da coluna de lições (x≈375 numa tela de 1440 px), nas páginas com índice também, e nas páginas sem índice começava
na margem (x≈71). Medido página a página, havia quatro pontos de partida diferentes. O rodapé guardava links
(Zonas, Problemas, FAQ, Referências, Sobre) que ninguém achava. O logo do site era um redesenho meu em SVG, diferente
do desenho que o autor escolheu.

## Decisão

- **Grade `.reading`:** texto à esquerda, sempre na margem do logo, com largura `--measure` (44rem); barra lateral
  à direita, sempre com `--aside` (20rem). Vale para lições (índice + lições do nível), páginas de texto (índice)
  e fichas de espécie (retrato + dados). Sem índice, a coluna da direita fica vazia, mas o texto não muda de lugar.
- **Descrições e `lead`** usam a mesma largura do texto (`--measure`).
- **Menu:** as páginas de apoio entram no cabeçalho, num menu "Mais". No celular elas entram na faixa rolável do menu.
  O rodapé foi removido.
- **Logo:** LOGO-A e LOGO-B são vetorizados (potrace) das imagens de referência em `docs/marca/`, não redesenhados.
- **Miniaturas de espécies** são quadradas, como os retratos (1024×1024), para não cortar vaso nem copa.

## Consequências

- Em telas abaixo de 1024 px a grade vira uma coluna: o índice some e a lista de lições vira um bloco recolhível
  acima do texto.
- O SVG vetorizado é maior (≈15 KB) que o redesenho, mas fica em cache e é fiel ao desenho.
