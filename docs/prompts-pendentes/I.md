# Prompts pendentes da frente I (imagens fora da trilha)

Refações de imagens que já estão no site. **A imagem atual fica no lugar até a nova chegar:** basta salvar o arquivo
novo com o mesmo nome, por cima do antigo. Nada muda no código.

Ordem sugerida: o hero da página inicial (IMG-001) e o retrato do ginkgo primeiro, porque aparecem em lista e em
destaque; depois as duas pranchas de ficus e as três etapas de projeto.

Imagens revistas nesta rodada (além das cinco pedidas no plano): as 47 ilustrações dos diários de projeto
(IMG-110 a IMG-119, IMG-120 a IMG-128, IMG-130 a IMG-138, IMG-140 a IMG-149, IMG-150 a IMG-158) e 36 pranchas de
`botany/` (jabuticabeira, pitangueira, junípero, azaleia, pinheiro-negro, ácer, buxinho, carmona, serissa, primavera,
caliandra, romã, acerola, olmo-chinês, oliveira, cipreste-calvo, aroeira, sete-cascas, rosa-do-deserto,
figueira-branca, flamboyant, ipê, jacarandá, juazeiro, pau-ferro, cerejeira-do-rio-grande, alecrim, pinheiro-elliotti,
tamarindo, salgueiro-chorão, hibisco, gardênia, portulacária, murta-de-cheiro, goiabeira e cheflera). Só IMG-115 e
IMG-153 tinham erro evidente além das já previstas; as pranchas conferidas estão corretas (folha composta bipinada no
flamboyant e no jacarandá, folha digitada no ipê, flor no tronco da jabuticabeira).

---

### IMG-001 · I · Página inicial, imagem principal · 16:9

Arquivo: `IMG-001.jpg` (em `src/assets/generated/`)
Onde entra: `src/views/HomeView.astro`, ao lado do título da página inicial.
Refaz: a versão atual põe a jabuticabeira sobre uma mesa de madeira, com um jardim desfocado ao fundo; fica fora da
regra de apresentação única dos retratos (árvore sozinha sobre o papel, só com a sombra do vaso).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A mature jabuticaba (Plinia cauliflora) bonsai in informal upright style: a thick, gently curving trunk with smooth mottled bark in cream, beige and grey patches, several low branches, a broad dome-shaped canopy of small glossy lance-shaped leaves with a few coppery-pink new shoots, and glossy round black-purple fruits growing directly on the trunk and the main branches, with a few small white flowers among them. Pot: shallow oval with soft lines, unglazed dark brown clay, small feet, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone beside it, no accent plant, no scenery, no garden, no blurred background, no background foliage. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible and centered, the tree about three quarters of the image height, with wide empty paper on the left and right. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Landscape 16:9 aspect ratio.
```

### species/ginkgo.jpg · I · Retrato do ginkgo · 1:1

Arquivo: `ginkgo.jpg` (em `src/assets/species/`)
Onde entra: ficha do ginkgo e lista de espécies (retrato).
Refaz: as folhas saíram quase da largura do tronco, numa escala impossível para um bonsai; a copa parece um punhado
de folhas grandes coladas no tronco. O prompt agora pede folhas pequenas e numerosas e diz a proporção entre folha e
tronco.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A ginkgo (Ginkgo biloba) bonsai in columnar flame-shaped style, about forty centimetres tall: a heavy, straight, tapering trunk with furrowed grey-brown bark, many short branches pointing upward, each carrying knobby spur shoots. The leaves are tiny in relation to the tree, as on a real bonsai: each fan-shaped leaf is much narrower than the trunk, about the size of a fingernail at this scale, and there are hundreds of them in small dense clusters on the spur shoots, so the crown reads as a narrow flame of fine buttery golden-yellow autumn foliage with the branch structure showing through. Pot: round pot of medium depth with straight sides, glossy deep blue glaze, three small feet. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Square 1:1 aspect ratio.
```

### botany/ficus-microcarpa.jpg · I · Prancha do ficus · 3:2

Arquivo: `ficus-microcarpa.jpg` (em `src/assets/botany/`)
Onde entra: ficha do ficus, seção "Folha, flor e fruto".
Refaz: o estudo da esquerda saiu como uma estaca com raízes (o prompt pedia raízes aéreas no ramo), e as folhas dele
são redondas e grossas, diferentes das folhas do ramo com figos à direita. O prompt agora tira as raízes e pede a
mesma folha nos dois estudos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Chinese banyan (Ficus microcarpa) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, the tip of a leafy twig cut from the crown, with a smooth pale grey stem and six to eight alternate leaves: each leaf glossy dark green, thick and leathery, elliptic with a blunt rounded tip, a short stalk and a pale midrib; the cut end of the stem is clean, with nothing hanging from it. In the middle, one tiny fig with dark purple skin, drawn opened lengthwise so its cream-coloured inner flowers show, much smaller than a leaf. On the right, another twig with exactly the same leaves as the left study, same shape, size and colour, and small round figs with no stalk sitting in pairs where the leaves join the stem, from green to pink to dark purple-black. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### botany/weeping-fig.jpg · I · Prancha da benjamina · 3:2

Arquivo: `weeping-fig.jpg` (em `src/assets/botany/`)
Onde entra: ficha da ficus-benjamina, seção "Folha, flor e fruto".
Refaz: trazido de `docs/prompts-folha-flor-fruto.md` (o mesmo bloco; não gerar duas vezes). A primeira versão saiu
igual às dos outros ficus; a segunda veio com texto embaixo do figo. A versão no site mostra o figo do centro grande
como um figo comum. O prompt descreve o figo sem comparar tamanho com objetos e sem as expressões que o modelo
copiava.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of weeping fig (Ficus benjamina) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a long arching twig hanging downward, with thin, glossy, slightly wavy-edged oval leaves that narrow into a long slender drip tip, all leaves pointing down. In the middle, one small fig with orange-red skin, drawn opened lengthwise so its cream-coloured inner flowers show, smaller than the leaves beside it. On the right, small figs in pairs in the leaf axils, ripening from yellow to orange to deep red, never purple. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### IMG-113 · I · Junípero de viveiro, etapa 3 (Deixar a árvore se recuperar) · 4:5

Arquivo: `IMG-113.jpg` (em `src/assets/generated/`)
Onde entra: `junipero-de-viveiro.mdx` (pt), `juniper-from-nursery-stock.mdx` (en), `enebro-de-vivero.mdx` (es), etapa 3.
Sequência: mesma árvore de IMG-110 a IMG-119; gerar na conversa dessas imagens, usando IMG-112 como referência.
Refaz: a versão atual tem brotos de folha larga saindo do tronco do junípero (junípero não tem folha larga) e um bico
de pulverizador solto no ar, sem frasco nem mão. O prompt agora mostra a água só como gotas na folhagem e descreve a
brotação nova com a mesma folhagem em escamas.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper a few weeks after its first pruning, still in its black plastic nursery pot, standing in bright sunlight: the foliage is wet, with small glistening water droplets on the scale-like sprays and darker damp soil in the pot, and the tips of the branches show paler, fresh light-green growth of the same scale-like foliage. The trunk is bare between the branches, with no leaves or shoots growing from it. Every leaf on the tree is the same tiny scale-like juniper foliage: no broad leaves, no oval leaves, no buds of another plant. No sprayer, no bottle, no nozzle, no hose and no hand anywhere in the picture. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```

### IMG-115 · I · Junípero de viveiro, etapa 4 (Primeira aramação), detalhe do arame · 4:5

Arquivo: `IMG-115.jpg` (em `src/assets/generated/`)
Onde entra: `junipero-de-viveiro.mdx` (pt, en, es), etapa 4, segunda imagem.
Sequência: mesma árvore de IMG-110 a IMG-119; usar IMG-114 como referência.
Refaz: o detalhe saiu como uma árvore inteira sem vaso, em pé sobre o papel, com as raízes soltas. Prioridade baixa:
a mão e o arame estão certos. O prompt agora enquadra só o galho e o trecho do tronco onde o arame se ancora.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. A close-up that fills the frame with one wired branch and the short piece of trunk it grows from, seen from the front: copper-coloured wire wound at about 45 degrees, evenly spaced coils not touching each other, anchored with two turns around the trunk before running out along the branch, and one hand gently bending the branch downward. The trunk enters the picture from the bottom edge and the branch leaves it at the side; the base of the tree, the roots, the soil and the pot are outside the frame and not shown. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```

### IMG-153 · I · Floresta de olmo-chinês, etapa 4 (Escolha das sete árvores) · 4:5

Arquivo: `IMG-153.jpg` (em `src/assets/generated/`)
Onde entra: `floresta-de-olmo-chines.mdx` (pt), `chinese-elm-forest.mdx` (en), `bosque-de-olmo-chino.mdx` (es), etapa 4.
Sequência: mesma floresta de IMG-150 a IMG-158; gerar na conversa dessas imagens.
Refaz: as sete mudas de raiz nua aparecem em pé sobre a mesa, sem vaso nem apoio, o que não se sustenta. Prioridade
baixa. O prompt agora deita as mudas sobre a mesa, lado a lado, da mais alta à mais baixa, contadas em grupos
pequenos (o modelo erra a conta com muitas árvores parecidas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Young leafless Chinese elms (Ulmus parvifolia) taken out of their pots in late winter, with bare washed roots and fine twiggy branches, seen slightly from above, lying flat side by side on a plain wooden table: a group of four on the left, ordered from the tallest to a shorter one, and a group of three on the right, ordered from medium to the shortest, all with their roots pointing the same way and their tops in a gently descending line. A little apart, at the far right edge of the table, two thinner rejected saplings lie crossed over each other. Count the trunks: four plus three, seven chosen trees, and two rejected ones. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Portrait 4:5 aspect ratio.
```
