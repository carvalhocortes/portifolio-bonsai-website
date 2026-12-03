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
bonsai), IMG-130 a IMG-138 (jabuticabeira), IMG-140 a IMG-149 (pinheiro-negro) e IMG-150 a IMG-158 (floresta de olmo). As versões novas de IMG-116, IMG-118,
IMG-145 e IMG-154 substituíram as que não serviram. IMG-152, IMG-154 e IMG-156 estão no site, mas vão ser refeitas
para acertar o número de árvores: os prompts estão na seção da floresta de olmo.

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

**Floresta de olmo-chinês** · `/projetos/floresta-de-olmo-chines/`

Identidade das árvores: olmo-chinês de folhas pequenas serrilhadas e casca cinza-acastanhada; sete troncos finos de alturas diferentes, sempre na mesma disposição a partir da montagem.

### IMG-152 · Alturas diferentes · 4:5

Arquivo: `IMG-152.jpg` · Onde entra: Floresta de olmo-chinês, etapa 3 (Crescer em alturas diferentes).

**Refazer:** a versão no site tem 9 mudas, e o diário fala em doze mudas nesta etapa (as sete só são escolhidas na etapa 4). O prompt agora dá a contagem de cada grupo e pede as mudas separadas, para dar para contar.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Exactly twelve elm plants in the second summer, standing on a bench in a single row, each in its own pot and clearly separated so every plant can be counted: twelve pots, twelve plants, no more and no fewer. One plant, a third of the way from the left, is much taller and thicker than all the others and grows freely in a larger pot; two medium plants, one on each side of it, also grow freely in ordinary nursery pots; the other nine are short and thin, kept small by pruning, in small black nursery pots. Count the pots before finishing: 1 large, 2 medium, 9 small. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```

### IMG-154 · Montagem vista de cima · 4:5

Arquivo: `IMG-154.jpg` · Onde entra: Floresta de olmo-chinês, etapa 5 (Montagem da floresta).

**Refazer:** a versão no site tem 6 torrões, e a floresta tem sete árvores. O prompt agora dá a posição de cada uma das sete.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Bird's-eye view looking straight down from directly above, like a garden plan: a wide shallow oval tray seen as a flat oval outline filled with soil. Exactly seven elm root balls, no more and no fewer, each one clearly separate from the others, all inside the rim of the tray. The largest root ball sits a third of the way from the left and towards the bottom of the picture (the front); the second largest sits just behind it and slightly to the left; the five smaller ones stand further back and to the sides, forming triangles with sides of different lengths, never in a straight row and never evenly spaced. Leave more empty soil towards the front. The trees are leafless in winter and from above each one shows only as a small round cluster of fine twigs over its root ball, the cluster size matching the tree size; no side wall of the tray and no trunk seen from the side. Count before finishing: seven twig clusters. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```

### IMG-156 · Poda de dentro para fora · 4:5

Arquivo: `IMG-156.jpg` · Onde entra: Floresta de olmo-chinês, etapa 6 (Poda de dentro para fora).

**Refazer:** a versão no site tem cerca de 12 troncos, e a floresta tem sete. O prompt agora fixa o número e a posição dos troncos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in summer, planted in a wide shallow oval brown unglazed tray. Exactly seven trunks, no more and no fewer, each rising separately from the soil and each clearly visible from base to crown; no trunk hidden behind another, no extra small trees. The tallest and thickest trunk stands a third of the way from the left and slightly to the front; the second, a little thinner, stands close to it and leans slightly outward; the five others are thinner and shorter, set behind and to the sides, so the group reads big in front and small behind. Inner branches removed so the trunks show clearly, outer branches defining a single asymmetric triangular outline for the whole group, its peak above the tallest trunk. Every tree is in full summer leaf, crowns dense with small green leaves, no bare branches and no frost. Count before finishing: seven trunks. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```
