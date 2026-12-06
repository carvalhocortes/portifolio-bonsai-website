# Prompts de imagem da rodada de melhorias (Nano Banana)

Só as imagens que **faltam**. As outras desta rodada já estão no site; os prompts delas continuam no histórico do git
(`git log -p docs/prompts-melhorias.md`) e servem de modelo para refações. Os das rodadas anteriores estão em
[`prompts-de-imagem.md`](prompts-de-imagem.md) e [`prompts-folha-flor-fruto.md`](prompts-folha-flor-fruto.md).

## Como entregar cada imagem

1. Copie o bloco de código inteiro e cole no Nano Banana. Ele já traz o prefixo de estilo, a descrição, a frase final
   e a proporção. O nome do arquivo fica só na linha **Arquivo**, fora do prompt.
2. Salve com o nome da linha **Arquivo**, em JPG, em `src/assets/generated/`, ou só avise que está em Downloads.
3. Eu coloco a imagem na seção indicada, nos três idiomas, e apago o prompt daqui.

**Regra de ouro:** se a imagem vier com qualquer letra, rótulo ou número desenhado, gere de novo. Os rótulos entram
pelo site, em cada idioma.

## Lições sem imagem

As lições "O que é bonsai" e "Escolhendo a primeira espécie" não têm nenhuma imagem no texto, por isso aparecem na
trilha com a miniatura vazia: a miniatura é a primeira imagem da lição. Uma ilustração em cada uma resolve isso nos três
idiomas. Ids: `IMG-383` e `IMG-384`. Quando o arquivo existir em `src/assets/generated/`, eu coloco a imagem na seção
indicada (pt, en, es).

#### IMG-383 · O que é bonsai: a mesma árvore, grande e no vaso · 16:9

Arquivo: `IMG-383.jpg` (em `src/assets/generated/`)
Onde entra: "O que é bonsai" (pt), "What bonsai is" (en), "Qué es el bonsái" (es), seção "Uma árvore numa bandeja",
logo depois do parágrafo que diz que bonsai não é uma espécie.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two trees of the same species side by side on the plain paper background, both bougainvillea in full bloom with magenta bracts and small green leaves. On the left, a large mature bougainvillea growing in the ground as a garden tree, with a thick twisted multi-stemmed trunk and a broad, loose, sprawling crown covered in magenta, filling the left two thirds of the picture, with a little grass at its base. On the right, much smaller, the same species as a bonsai: a short thick twisted trunk with the same pale gray bark, a compact rounded crown with the same magenta bracts and green leaves, in a shallow oval bonsai pot in unglazed brown clay with small feet, standing on the ground line at the same level as the big tree. The bonsai is clearly a miniature of the big tree: same trunk character, same leaves, same flower color, only smaller. Nothing between them, no arrow, no frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

#### IMG-384 · Escolhendo a primeira espécie: tropical, subtropical e temperada · 16:9

Arquivo: `IMG-384.jpg` (em `src/assets/generated/`)
Onde entra: "Escolhendo a primeira espécie" (pt), "Choosing your first species" (en), "Eligiendo la primera especie"
(es), seção "Por que começar pelo clima", logo depois da lista dos três grupos. A ordem da imagem segue a da lista:
tropical, subtropical, temperada.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Exactly three bonsai trees in a single row on the plain paper background, seen from the front at eye level, evenly spaced, about the same height. On the left, a tropical ficus bonsai (Ficus microcarpa) with a thick smooth gray trunk, a few thin aerial roots and a dense rounded crown of small glossy dark green leaves, in a shallow oval pot with a matte cream glaze. In the middle, a subtropical olive bonsai (Olea europaea) with a gnarled, hollowed, silvery gray trunk and an open crown of narrow gray-green leaves, in a rectangular pot in unglazed reddish brown clay. On the right, a temperate Japanese maple bonsai (Acer palmatum) in autumn, with a smooth gray-brown trunk, a wide flared base and fine branching covered in small five-lobed red and orange leaves, a few fallen leaves on the ground beside the pot, in a shallow oval pot with a soft blue-green glaze. Each tree is clearly a different species, easy to tell apart by its leaves and bark. Nothing between them, no arrows, no frames, no thermometers, no sun or snow symbols. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

## Frente e desenho: a mesma árvore de todos os lados

A lição "Frente e desenho" explica cada vista em separado (frente, inclinação do ápice de lado, galhos vistos de
cima), mas não mostra a mesma árvore de todos os lados, que é o que deixa comparar as vistas e ver por que uma vence.
Id: `IMG-385`. Uma imagem só, com as cinco vistas, para o modelo manter a mesma árvore em todas. Árvore decídua sem
folhas no inverno, para a estrutura ficar legível. Se o modelo trocar a árvore entre as vistas, peça a correção na
mesma conversa ("keep exactly the same tree in all five views; only the viewpoint changes") em vez de gerar outra do
zero.

#### IMG-385 · Frente e desenho: frente, lados, trás e cima · 16:9

Arquivo: `IMG-385.jpg` (em `src/assets/generated/`)
Onde entra: "Frente e desenho" (pt), "Front and design" (en) e a lição correspondente em espanhol, seção "Por que a
árvore tem uma frente", depois da primeira figura. Os nomes das vistas ("frente", "lado esquerdo"…) entram pela
legenda do site, em cada idioma.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. One and the same bonsai shown from five viewpoints on a single sheet: a Japanese maple (Acer palmatum) in winter, bare of leaves, about 60 cm tall, informal upright, with a smooth gray-brown trunk that tapers upward, a wide flared base with surface roots spreading to both sides, a first branch to the left at one third of the height, a second branch to the right a little higher, a back branch between them, and dense fine twiggy branching, in a shallow dark brown unglazed oval pot with small feet. Layout: on the left half of the picture, large, the FRONT view at eye level halfway up the trunk: the base and roots are clearly visible and balanced, the trunk line is clear, the first and second branches open to the sides, and the apex leans slightly toward the viewer. On the right half, four smaller views of exactly the same tree, same size as each other, arranged in a two-by-two grid with generous blank space between them: top left, the LEFT SIDE view, where the trunk and apex clearly lean toward the right of that picture (toward the front of the tree); top right, the RIGHT SIDE view, where the apex clearly leans toward the left of that picture (toward the front); bottom left, the BACK view, fuller and denser, with more branches crossing behind the trunk and the roots less visible; bottom right, the TOP view looking straight down from above, showing the oval pot rim, the trunk as a small circle near the center, and the branches radiating out like spokes, with the first two branches opening to the left and right and angled slightly toward the front edge of the pot, the back branch going diagonally to the rear, and no branch pointing straight at the front. All five views show the same tree: same trunk, same branches, same pot, only the viewpoint changes. No frames, no lines, no arrows, no numbers, no labels. Real bonsai pot as described, with solid side walls, no stamp. Plain paper background with soft shadows, no scenery. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```
