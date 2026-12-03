# Prompts de imagem (Nano Banana)

Só as imagens que **faltam**. Cada bloco já está completo: copie e cole no Nano Banana como está (prefixo de estilo, descrição e proporção já vão juntos).

**Como entregar:** baixe a imagem e renomeie com o nome indicado em "Arquivo", ou só me avise que estão em Downloads, que eu identifico e renomeio. Ilustrações de lição vão para `src/assets/generated/`; retratos de espécie vão para `src/assets/species/` e aparecem sozinhos na ficha e na lista.

**Regra de ouro:** se a imagem vier com qualquer letra, rótulo ou número desenhado, gere de novo. Os rótulos entram pelo site, em cada idioma.
Texto na imagem não é permitido em nenhum caso: nem título, nem nome da espécie, nem legenda. O modelo tende a
escrever trechos do próprio prompt embaixo dos desenhos, por isso todo prompt termina com a frase "The image is
completely wordless…". Não apague essa frase ao adaptar um prompt.

As pranchas de folha, flor e fruto das 73 espécies e as ilustrações das três categorias da lista de espécies ficam
em [prompts-folha-flor-fruto.md](prompts-folha-flor-fruto.md).

---

## Retratos de espécie (1:1)

Os retratos seguem duas regras, adotadas quando os 30 primeiros foram refeitos:

**1. Apresentação única.** Toda árvore aparece sozinha sobre o fundo de papel, só com a sombra do vaso: sem mesa, sem
suporte, sem pedra ao lado, sem suiseki, sem planta de acompanhamento e sem cenário. Mesma vista (de frente, olho na
altura da borda do vaso) e mesma escala (árvore com cerca de três quartos da altura da imagem). Pedra só entra quando
faz parte da árvore, com as raízes abraçando-a (carmona e ácer). A proporção passa a ser quadrada, a mesma da
miniatura, para não precisar completar as bordas.

**2. Vaso correto.** Vaso de bonsai de verdade: parede lateral inteira, sem furo nem fenda (os furos de drenagem ficam
embaixo e não aparecem), pés visíveis, sem carimbo. A escolha de cada vaso segue o capítulo sobre vasos de DeGroot
(_Principles of bonsai design_, p. 133–145):

- **Forma:** tronco reto, forte ou anguloso e silhueta triangular pedem vaso anguloso (retangular, quadrado,
  hexagonal); linhas curvas e copa arredondada pedem vaso arredondado (oval, redondo) (p. 135).
- **Movimento:** árvore com muito movimento (cascata, semicascata, tronco muito torcido) vai em vaso simétrico
  (redondo, quadrado, hexagonal), que a ancora; árvore estável ganha dinamismo num retângulo ou oval (p. 135).
- **Textura:** tronco grosso e casca rústica pedem parede grossa, borda marcada e pés fortes; árvore de textura fina
  pede parede fina, borda discreta e superfície lisa (p. 136).
- **Esmalte:** vaso sem esmalte, em tons de terra, serve para qualquer árvore e é o recomendado para coníferas e
  folhagem discreta; esmalte fosco vai bem com folhosas perenes; esmalte brilhante fica para flor, fruto ou folhagem de
  outono vistosos (p. 137 e 139).
- **Cor:** casca cinza pede marrom-avermelhado; folha verde-escura destaca-se em vaso creme; flor ou fruto vermelho com
  folha verde, azul ou marrom médio; flor rosa, azul profundo; flor branca, marrom sem esmalte ou azul escuro; flor
  amarela, azul profundo; folhagem laranja e vermelha de outono, verde-azulado (p. 139–145).
- **Profundidade:** árvore ereta vai em vaso raso, cuja linha horizontal equilibra o tronco vertical; cascata e
  semicascata vão em vaso mais fundo (p. 134–135). O comprimento em cerca de dois terços da altura da árvore é a
  proporção usual.

Nenhum retrato falta: as 73 espécies têm retrato no padrão novo. As regras acima valem para espécies que entrarem
depois. Use o prompt de uma espécie parecida em `git log -p docs/prompts-de-imagem.md` como modelo.

---

## Já no site

Logo: LOGO-A (traço), LOGO-B (círculo) e o logotipo em letra (`wordmark.svg`), vetorizados dos originais em `src/assets/brand/`.

IMG-001 (início), IMG-003 (anatomia), IMG-004 (aramação), IMG-005 (rega), IMG-010 (primeiros dias), IMG-011 (ferramentas), IMG-012 (luz e local), IMG-013 (substrato), IMG-015 (transplante), IMG-016 (propagação; versão 1:1 em `src/assets/generated/IMG-016-1x1.jpg` para o Instagram) IMG-014 (poda), IMG-020 a IMG-025 (intermediário), IMG-030 a IMG-035 (avançado) e os retratos das 73 espécies no padrão novo (refeitos em 2026-12-02; azevinho, teixo, tsuga, rosa-do-deserto e zelkova em 2026-12-03). IMG-040 (problemas comuns). IMG-041 a IMG-044 (como expor) e IMG-050 a IMG-057 (tamanhos), em 2026-12-03. IMG-060 e IMG-061 (guia de compra), IMG-070 e IMG-071 (identificador), IMG-080 a IMG-088 (artes
relacionadas), IMG-110 a IMG-119 (junípero de viveiro) e IMG-120 a IMG-128 (ficus de estaca), também em 2026-12-03. Ainda em 2026-12-03: IMG-089 (kokedama não é
bonsai), IMG-130 a IMG-138 (jabuticabeira), IMG-140, IMG-141 e IMG-144 a IMG-149 (pinheiro-negro) e IMG-150, IMG-151,
IMG-153 a IMG-155, IMG-157 e IMG-158 (floresta de olmo).

Os 14 estilos clássicos não precisam de imagem: são diagramas desenhados em SVG no próprio site.

---

## Guia de compra (IMG-060 a IMG-069)

Lição `/trilha/comprando-um-bonsai/` (trilha Iniciante). Os rótulos ("evite", "procure", os itens do checklist) entram
pelo site, em cada idioma, nunca desenhados. Quando o arquivo existir em `src/assets/generated/`, eu coloco a imagem na
seção indicada. IMG-062 a IMG-069 ficam reservadas para esta lição.

## Identificador de árvore (IMG-070 a IMG-079)

Página `/identificar/` (view `src/views/IdentifyView.astro`). Cada imagem aparece sozinha na página quando o arquivo
existir em `src/assets/generated/`. Os três primeiros cartões do passo 1 (decíduas, perenes de folhas largas e coníferas)
reaproveitam as ilustrações das categorias da lista de espécies, em
[prompts-folha-flor-fruto.md](prompts-folha-flor-fruto.md); os cartões de resultado usam a prancha de folha, flor e fruto
de cada espécie, do mesmo arquivo. Enquanto nada disso existir, a página mostra o retrato da espécie. Usados até aqui:
IMG-070 e IMG-071; IMG-072 a IMG-079 ficam livres para o identificador.

## Artes relacionadas (IMG-080 a IMG-089)

Páginas `/artes-relacionadas/` (índice), `/artes-relacionadas/suiseki/`, `/artes-relacionadas/kusamono/` e
`/artes-relacionadas/kokedama/`. Enquanto o arquivo não existir em `src/assets/generated/`, a página fica só com o texto
e o diagrama em SVG; quando existir, eu coloco a imagem na seção indicada. A IMG-043 (suiseki na daiza e no suiban), do
guia de exposição, também serve para a página de suiseki e não precisa ser refeita.

## Diários de projeto (IMG-110 a IMG-169)

Páginas `/projetos/<slug>/`. Cada projeto é uma **árvore imaginária** acompanhada de etapa em etapa, por isso os prompts de um mesmo projeto repetem a mesma descrição da árvore: gere-os em sequência, na mesma conversa do Nano Banana, e use a imagem anterior como referência para manter tronco, casca, vaso e luz. Nada de texto, números ou setas na imagem. Basta salvar o arquivo em `src/assets/generated/` com o nome indicado: ele aparece sozinho na etapa (e o último de cada projeto vira a capa no índice). IDs de IMG-159 a IMG-169 ficam livres para projetos novos.

**Pinheiro-negro da semente** · `/projetos/pinheiro-negro-da-semente/`

Identidade da árvore: pinheiro-negro (Pinus thunbergii) de agulhas verde-escuras em pares, tronco com duas curvas baixas em S, casca que vai de lisa a escamosa cinza-escura com os anos.

### IMG-142 · A peneira · 4:5

Arquivo: `IMG-142.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Several one-year-old black pine seedlings laid on a table next to a ballpoint pen for scale: some as thick as the pen and kept, others thinner and set aside in a separate pile. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The illustration fills the whole canvas: do not draw it as a sheet of paper lying on a wooden table, no tabletop under the page, no border. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-143 · Raízes aramadas · 4:5

Arquivo: `IMG-143.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of a one-year-old black pine seedling with soil removed, its spreading roots gently shaped with thin wire to radiate outward; beside it a kitchen colander filled with 1–2 mm gravel. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The illustration fills the whole canvas: do not draw it as a sheet of paper lying on a wooden table, no tabletop under the page, no border. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

**Floresta de olmo-chinês** · `/projetos/floresta-de-olmo-chines/`

Identidade das árvores: olmo-chinês de folhas pequenas serrilhadas e casca cinza-acastanhada; sete troncos finos de alturas diferentes, sempre na mesma disposição a partir da montagem.

### IMG-152 · Alturas diferentes · 4:5

Arquivo: `IMG-152.jpg` · Onde entra: Floresta de olmo-chinês, etapa 3 (Crescer em alturas diferentes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The elm plants a year later on the bench: one much taller and thicker growing freely in a larger pot, two medium ones, and the rest kept short and thin by pruning. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-156 · Poda de dentro para fora · 4:5

Arquivo: `IMG-156.jpg` · Onde entra: Floresta de olmo-chinês, etapa 6 (Poda de dentro para fora).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in summer, inner branches removed so the trunks show clearly, outer branches defining a single asymmetric triangular outline for the group, small dense green leaves. Every tree is in full summer leaf, no bare branches. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

```

```
