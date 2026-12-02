# 0012. Sistema visual: largura única, só Geist e navegação dentro do nível

Data: 2026-12-02 · Status: Aceito (substitui a parte visual do plano inicial)

## Contexto

A primeira versão usava a serifada Fraunces nos títulos, fundo creme com detalhes terracota e uma coluna estreita
de texto colada à esquerda em algumas páginas, enquanto outras usavam a tela toda. O resultado parecia genérico
("cara de IA") e desperdiçava a largura da tela. Dentro de um nível, não havia como ir de uma lição para a seguinte
sem voltar à trilha.

## Decisão

- **Largura:** um contêiner único (`--page`, 80rem) para todas as páginas, com o mesmo cabeçalho de página
  (`.page-header`). O texto corrido limita a linha (`--measure`, 44rem), mas a página usa a largura com barras laterais.
- **Lição:** três colunas na tela larga: lições do nível (atual destacada), texto, "nesta lição". Abaixo de 1024px a
  lista do nível vira um bloco recolhível no topo. No fim, anterior/próxima pela ordem da trilha inteira.
- **Ficha de espécie:** texto à esquerda; retrato e dados fixos à direita.
- **Tipografia:** só Geist (títulos 600 com tracking fechado). A Fraunces saiu do site e das imagens geradas.
- **Cor:** neutros levemente esverdeados no lugar do creme; o musgo é a única cor de destaque. Modo escuro mantido.
- **Cantos:** 8px em controles, 12px em cartões e imagens.
- **Menos rótulos:** sem sobretítulos em caixa-alta acima de cada seção; o caminho (Trilha / Nível / Lição) faz o papel.

## Consequências

- ✅ Páginas com a mesma largura e navegação lateral; a trilha pode ser lida em sequência.
- ✅ Identidade mais própria, sem os clichês de serifada e creme.
- ⚠️ Páginas de texto com `<h2>` escrito em HTML (zonas) não entram no "nesta página"; só os `##` do MDX entram.
