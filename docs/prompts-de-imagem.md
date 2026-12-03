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
relacionadas), IMG-110 a IMG-119 (junípero de viveiro) e IMG-120 a IMG-126 (ficus de estaca), também em 2026-12-03.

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

### IMG-089 · Kokedama não é bonsai · 3:2

Arquivo: `IMG-089.jpg` · Onde entra: Página de kokedama, seção "Por que kokedama não é bonsai".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Two plants side by side on a plain paper background, same scale, generous space between them: on the left, a kokedama moss ball tied with thin brown string holding a trailing pothos with heart-shaped leaves, resting on a round terracotta saucer; on the right, a small Chinese elm bonsai in informal upright style with a tapered aged trunk, visible surface roots and fine ramified branches, in a shallow unglazed red-brown rectangular bonsai pot with small feet, soil covered with moss. Soft contact shadows only, no table, no stand, no scenery, no people. Real bonsai pot with solid side walls, no holes on the sides, no inscription or stamp. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Landscape 3:2 aspect ratio.

## Diários de projeto (IMG-110 a IMG-169)

Páginas `/projetos/<slug>/`. Cada projeto é uma **árvore imaginária** acompanhada de etapa em etapa, por isso os prompts de um mesmo projeto repetem a mesma descrição da árvore: gere-os em sequência, na mesma conversa do Nano Banana, e use a imagem anterior como referência para manter tronco, casca, vaso e luz. Nada de texto, números ou setas na imagem. Basta salvar o arquivo em `src/assets/generated/` com o nome indicado: ele aparece sozinho na etapa (e o último de cada projeto vira a capa no índice). IDs de IMG-159 a IMG-169 ficam livres para projetos novos.

**Ficus de estaca** · `/projetos/ficus-de-estaca/`

Identidade da árvore: Ficus microcarpa de casca cinza-clara lisa, folhas pequenas verde-escuras brilhantes; tronco que nasce de uma estaca grossa e se abre em raízes em leque.

### IMG-127 · Desfolha · 4:5

Arquivo: `IMG-127.jpg` · Onde entra: Ficus de estaca, etapa 8 (Primeira desfolha e forma inicial).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus right after full defoliation: the bare branch structure visible, two levels of ramification, the tapering grey trunk and radial roots; a small heap of removed leaves and a pair of scissors next to the pot. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-128 · Forma inicial · 4:5

Arquivo: `IMG-128.jpg` · Onde entra: Ficus de estaca, etapa 8 (Primeira desfolha e forma inicial).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus five years after the cutting, in the brown training pot: a tapering pale grey trunk, wide radial nebari, a rounded canopy of small new glossy leaves in two layers, no wire. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

**Jabuticabeira de muda** · `/projetos/jabuticabeira-de-muda/`

Identidade da árvore: jabuticabeira de casca manchada que solta em placas (bege, cinza e castanho), folhas pequenas brilhantes com brotos rosados, tronco com leve inclinação para a direita.

### IMG-130 · Muda de frutífera · 4:5

Arquivo: `IMG-130.jpg` · Onde entra: Jabuticabeira de muda, etapa 1 (Uma muda de frutífera).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young jaboticaba, about 70 cm tall and still slender, in a black plastic grow bag at a fruit-tree nursery, a few similar plants softly blurred behind; a hand scrapes the soil at the base to show the root flare and a strong low branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-131 · No chão, ao sol · 4:5

Arquivo: `IMG-131.jpg` · Onde entra: Jabuticabeira de muda, etapa 2 (No chão, ao sol).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young jaboticaba just planted in a sunny garden bed of reddish soil, a light shade cloth on two stakes partly shading it, a watering can nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-132 · Crescendo no chão · 4:5

Arquivo: `IMG-132.jpg` · Onde entra: Jabuticabeira de muda, etapa 3 (Crescer devagar).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba two years later in the garden bed, now about 1.8 m tall, trunk thicker at the base with the first mottled patches, dense glossy foliage with pink new shoots, a few high branches shortened. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-133 · Fora do chão · 4:5

Arquivo: `IMG-133.jpg` · Onde entra: Jabuticabeira de muda, etapa 4 (Fora do chão e corte do tronco).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba dug out of the ground with a wide root ball of reddish soil, thick deep roots trimmed back, lying on burlap beside a wide shallow wooden box. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-134 · Tronco cortado na caixa · 4:5

Arquivo: `IMG-134.jpg` · Onde entra: Jabuticabeira de muda, etapa 4 (Fora do chão e corte do tronco).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba after the trunk chop, now a fist-thick mottled trunk about 25 cm tall in a wide wooden growing box, cut just above a young branch that becomes the new leader, cut paste on the wound, few leaves left. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-135 · A rebrota · 4:5

Arquivo: `IMG-135.jpg` · Onde entra: Jabuticabeira de muda, etapa 5 (A rebrota).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba in summer in the wooden box: many new pinkish shoots budding from the old mottled trunk, some selected shoots wired, one thicker branch pulled down with a guy wire tied to the box. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-136 · Vaso mais raso · 4:5

Arquivo: `IMG-136.jpg` · Onde entra: Jabuticabeira de muda, etapa 6 (Menos raiz, vaso mais raso).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba moved into a shallower oval unglazed brown training pot, gritty orange-brown soil of crushed roof tile, the mottled trunk and a young broom-like canopy beginning to form. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-137 · Flores no tronco · 4:5

Arquivo: `IMG-137.jpg` · Onde entra: Jabuticabeira de muda, etapa 7 (Flores no tronco).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of the mottled trunk and thick branches of the same jaboticaba in winter, covered with clusters of small white fluffy flowers growing directly from the bark, a few small glossy leaves around. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-138 · Forma inicial · 4:5

Arquivo: `IMG-138.jpg` · Onde entra: Jabuticabeira de muda, etapa 7 (Flores no tronco).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba seven years after purchase in the oval training pot: tapering mottled trunk, a broom-style canopy of small glossy leaves, small white flowers scattered on the trunk and branches. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

**Pinheiro-negro da semente** · `/projetos/pinheiro-negro-da-semente/`

Identidade da árvore: pinheiro-negro (Pinus thunbergii) de agulhas verde-escuras em pares, tronco com duas curvas baixas em S, casca que vai de lisa a escamosa cinza-escura com os anos.

### IMG-140 · Semeadura · 4:5

Arquivo: `IMG-140.jpg` · Onde entra: Pinheiro-negro da semente, etapa 1 (Semeadura).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Black pine seeds being sown in a shallow tray of sand: a glass of water on one side with a few seeds floating at the top and most sunk at the bottom, fingers pressing winged seeds into the sand, a small fridge-cold jar of seeds nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-141 · Estaca da mudinha · 4:5

Arquivo: `IMG-141.jpg` · Onde entra: Pinheiro-negro da semente, etapa 2 (A estaca da mudinha).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of a tiny black pine seedling, seed coat fallen, being cut just below its first needles with a razor blade; beside it a pot of coarse sand with a central cylinder of fine pale sand where several seedling cuttings stand with their needles level with the sand. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-142 · A peneira · 4:5

Arquivo: `IMG-142.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Several one-year-old black pine seedlings laid on a table next to a ballpoint pen for scale: some as thick as the pen and kept, others thinner and set aside in a separate pile. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-143 · Raízes aramadas · 4:5

Arquivo: `IMG-143.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of a one-year-old black pine seedling with soil removed, its spreading roots gently shaped with thin wire to radiate outward; beside it a kitchen colander filled with 1–2 mm gravel. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-144 · Primeiras curvas · 4:5

Arquivo: `IMG-144.jpg` · Onde entra: Pinheiro-negro da semente, etapa 4 (Primeiras curvas).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young black pine, about 30 cm tall, in a kitchen colander of gravel, its thin trunk wired with copper-coloured wire into two low S-shaped bends, winter light. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-145 · A ponteira livre · 4:5

Arquivo: `IMG-145.jpg` · Onde entra: Pinheiro-negro da semente, etapa 5 (A ponteira livre).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine in a larger kitchen colander, the lower trunk with its two S-bends now thicker, and a long, unpruned leader shooting up to about 1 m with needles only at its tip; small round balls of organic fertilizer on the gravel surface. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-146 · Corte do galho de engrossamento · 4:5

Arquivo: `IMG-146.jpg` · Onde entra: Pinheiro-negro da semente, etapa 6 (Corte do galho de engrossamento).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine after the long leader was cut in winter, leaving a short stub with sealing paste above the chosen new leader; the thick S-curved lower trunk now clearly tapering. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-147 · Vaso de treino · 4:5

Arquivo: `IMG-147.jpg` · Onde entra: Pinheiro-negro da semente, etapa 7 (Vaso de treino).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine repotted in late winter into a shallow unglazed brown rectangular training pot with gritty grey gravel soil; in a cut-away of the root ball, white mycorrhizal fungus threads among the roots. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-148 · O mekiri · 4:5

Arquivo: `IMG-148.jpg` · Onde entra: Pinheiro-negro da semente, etapa 8 (O primeiro mekiri).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of hands with small scissors cutting off this year's elongated candles on a branch of the same black pine, leaving tiny stubs, a few cut candles lying on the soil. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-149 · Forma inicial · 4:5

Arquivo: `IMG-149.jpg` · Onde entra: Pinheiro-negro da semente, etapa 8 (O primeiro mekiri).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine seven years after sowing, in the brown training pot: tapering S-curved trunk with flaky dark grey bark at the base, the first tiers of wired branches with short dark green needle pads. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

**Floresta de olmo-chinês** · `/projetos/floresta-de-olmo-chines/`

Identidade das árvores: olmo-chinês de folhas pequenas serrilhadas e casca cinza-acastanhada; sete troncos finos de alturas diferentes, sempre na mesma disposição a partir da montagem.

### IMG-150 · Quinze estacas · 4:5

Arquivo: `IMG-150.jpg` · Onde entra: Floresta de olmo-chinês, etapa 1 (Quinze estacas).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Fifteen short softwood elm tip cuttings with lower leaves removed and upper leaves halved, set at an angle in a tray of washed sand under a clear plastic cover, in dappled shade. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-151 · Cada muda no seu vaso · 4:5

Arquivo: `IMG-151.jpg` · Onde entra: Floresta de olmo-chinês, etapa 2 (Cada muda no seu vaso).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Twelve rooted elm cuttings, each in its own small plastic pot, lined up on a bench in morning sun, fresh small leaves. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-152 · Alturas diferentes · 4:5

Arquivo: `IMG-152.jpg` · Onde entra: Floresta de olmo-chinês, etapa 3 (Crescer em alturas diferentes).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The elm plants a year later on the bench: one much taller and thicker growing freely in a larger pot, two medium ones, and the rest kept short and thin by pruning. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-153 · Escolha das sete · 4:5

Arquivo: `IMG-153.jpg` · Onde entra: Floresta de olmo-chinês, etapa 4 (Escolha das sete árvores).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Winter scene: leafless elm plants laid out on a table, seven chosen and arranged by height from the thickest to the thinnest, five spare plants set aside at the edge. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-154 · Montagem vista de cima · 4:5

Arquivo: `IMG-154.jpg` · Onde entra: Floresta de olmo-chinês, etapa 5 (Montagem da floresta).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Top view of a wide shallow oval tray during planting: seven elm root balls placed in unequal triangles, the largest a third of the way from the left and towards the front, more empty space in front. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-155 · Floresta recém-montada · 4:5

Arquivo: `IMG-155.jpg` · Onde entra: Floresta de olmo-chinês, etapa 5 (Montagem da floresta).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Front view of the newly planted Chinese elm forest in a wide shallow unglazed oval tray: the tallest thickest tree slightly left of centre and forward, smaller trees behind and to the sides, no trunk hiding another, ground covered with fresh moss. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-156 · Poda de dentro para fora · 4:5

Arquivo: `IMG-156.jpg` · Onde entra: Floresta de olmo-chinês, etapa 6 (Poda de dentro para fora).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in summer, inner branches removed so the trunks show clearly, outer branches defining a single asymmetric triangular outline for the group, small dense green leaves. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-157 · Silhueta de inverno · 4:5

Arquivo: `IMG-157.jpg` · Onde entra: Floresta de olmo-chinês, etapa 7 (A silhueta de inverno).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in winter, leafless, showing the fine twig structure of all seven trees against the pale background, a light frost on the moss, the tray placed against a plain wall. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

### IMG-158 · Forma inicial · 4:5

Arquivo: `IMG-158.jpg` · Onde entra: Floresta de olmo-chinês, etapa 8 (Primeiro transplante da floresta).

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same Chinese elm forest five years after the cuttings, in spring: fresh light-green leaves, trunks a little thicker, one rear tree visibly younger than the others (the replacement), the whole group reading as a small grove in the oval tray. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.

```

```
