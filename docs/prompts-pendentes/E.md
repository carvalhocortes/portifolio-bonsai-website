# Frente E · Espécies

Retratos (1:1) e pranchas de folha, flor e fruto (3:2) das quatro fichas novas. Nenhuma imagem desta frente usa id
`IMG-`: os nomes de arquivo seguem a `key` da ficha, que é o que `src/lib/speciesImages.ts` e
`src/lib/botanyImages.ts` procuram.

**Enquanto o arquivo não existe:** a ficha abre sem retrato e sem a seção da prancha (as duas só aparecem quando o
arquivo existe), a lista de espécies mostra o logotipo no lugar da miniatura e o identificador mostra o cartão sem
imagem. Nada quebra no build.

| Ficha                     | Retrato (`src/assets/species/`) | Prancha (`src/assets/botany/`) |
| ------------------------- | ------------------------------- | ------------------------------ |
| Pingo-de-ouro             | `golden-dewdrop.jpg`            | `golden-dewdrop.jpg`           |
| Eugênia                   | `eugenia.jpg`                   | `eugenia.jpg`                  |
| Araçá                     | `strawberry-guava.jpg`          | `strawberry-guava.jpg`         |
| Macieira (maçã-silvestre) | `crabapple.jpg`                 | `crabapple.jpg`                |

Os retratos seguem as duas regras de `docs/prompts-de-imagem.md` (apresentação única e vaso correto, pela escolha de
vaso de DeGroot); as pranchas, as regras de `docs/prompts-folha-flor-fruto.md` (três estudos, sem nenhuma palavra).

## Retratos de espécie

### Pingo-de-ouro · _Duranta erecta_ · 1:1

Arquivo: `golden-dewdrop.jpg` (em `src/assets/species/`)
Onde entra: ficha `pingo-de-ouro.mdx` / `golden-dewdrop.mdx` / `duranta.mdx`, retrato no topo e miniatura da lista.
Vaso: oval raso, esmalte fosco azul profundo, que destaca a folhagem amarela (DeGroot, p. 135 e 145).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A golden dewdrop (Duranta erecta 'Aurea') bonsai in informal upright style, about the size of a medium bonsai, short gently curving light grey-brown trunk with a wide base, rounded compact canopy of small opposite oval leaves that are bright golden yellow at the shoot tips and yellow-green inside the canopy, no flowers and no fruit. Pot: shallow oval, matte deep blue glaze, thin wall with a discreet rim, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Square 1:1 aspect ratio.
```

### Eugênia · _Eugenia sprengelii_ · 1:1

Arquivo: `eugenia.jpg` (em `src/assets/species/`)
Onde entra: ficha `eugenia.mdx` (pt, en, es), retrato no topo e miniatura da lista.
Vaso: retângulo raso, esmalte fosco creme, parede fina: folhagem verde-escura e miúda (DeGroot, p. 136 e 139).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Brazilian eugenia (Eugenia sprengelii) bonsai in formal upright style, straight tapering trunk with smooth grey-brown bark, thick at the base as if grown for years as a hedge plant, dense cone-shaped canopy made of many small pads of tiny, narrow, glossy dark green opposite leaves, a few reddish-bronze new shoots at the tips, no flowers and no fruit. Pot: shallow rectangle, matte cream glaze, thin walls and a discreet rim, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Square 1:1 aspect ratio.
```

### Araçá · _Psidium cattleianum_ · 1:1

Arquivo: `strawberry-guava.jpg` (em `src/assets/species/`)
Onde entra: ficha `araca.mdx` / `strawberry-guava.mdx` / `araza.mdx`, retrato no topo e miniatura da lista.
Vaso: oval raso, esmalte fosco azul médio: fruto vermelho com folha verde (DeGroot, p. 135 e 141).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A strawberry guava (Psidium cattleianum) bonsai in informal upright style, smooth trunk shedding thin plates to reveal mottled cream, pale grey and cinnamon bark, open rounded canopy of thick, smooth, very glossy dark green oval leaves in opposite pairs, a few reddish new shoots, a few small white flowers with many stamens and several small round deep red fruits. Pot: shallow oval, matte medium blue glaze, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Square 1:1 aspect ratio.
```

### Macieira · _Malus halliana_ · 1:1

Arquivo: `crabapple.jpg` (em `src/assets/species/`)
Onde entra: ficha `macieira.mdx` / `crabapple.mdx` / `manzano.mdx`, retrato no topo e miniatura da lista.
Vaso: retângulo de cantos arredondados, um pouco mais fundo que o usual (frutífera), esmalte brilhante azul profundo
para a flor rosa (DeGroot, p. 137 e 143).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A crab apple (Malus halliana) bonsai in informal upright style in spring bloom, sturdy trunk with rough grey-brown bark and rounded, slightly coarse branches, canopy covered with clusters of pink five-petalled flowers and deep pink buds hanging on slender stalks among fresh glossy green oval toothed leaves. Pot: rectangle with rounded corners, a little deeper than a standard shallow pot, glossy deep blue glaze, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Square 1:1 aspect ratio.
```

## Pranchas de folha, flor e fruto

### Pingo-de-ouro · _Duranta erecta_ · 3:2

Arquivo: `golden-dewdrop.jpg` (em `src/assets/botany/`) · Mostra: golden dewdrop (Duranta erecta 'Aurea')

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of golden dewdrop (Duranta erecta 'Aurea') side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a young square-stemmed twig with opposite oval leaves, bright golden yellow at the tip and yellow-green lower down, a few leaves with small teeth near the tip, and one short sharp spine at a leaf node. In the middle, a drooping cluster of small tubular lilac-blue flowers with five spreading lobes, a darker violet stripe on the two upper lobes. On the right, a hanging cluster of small round glossy orange-yellow berries. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Eugênia · _Eugenia sprengelii_ · 3:2

Arquivo: `eugenia.jpg` (em `src/assets/botany/`) · Mostra: Brazilian hedge eugenia (Eugenia sprengelii)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Brazilian eugenia (Eugenia sprengelii) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a thin twig densely set with tiny narrow lance-shaped glossy dark green leaves in opposite pairs, smooth edges, the newest pair at the tip reddish bronze. In the middle, one small white flower with four rounded petals and a puff of many fine white stamens. On the right, a few small round smooth fruits on short stalks, ripening from red to dark purple, with the remains of the sepals at the tip. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

Conferir antes de gerar: a cor do fruto maduro de _E. sprengelii_ não está no acervo. Se a foto de referência
mostrar outra cor, ajuste a frase do estudo da direita.

### Araçá · _Psidium cattleianum_ · 3:2

Arquivo: `strawberry-guava.jpg` (em `src/assets/botany/`) · Mostra: strawberry guava (Psidium cattleianum), forma de fruto vermelho

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of strawberry guava (Psidium cattleianum) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with thick, smooth, very glossy dark green obovate leaves in opposite pairs, with faint veins and smooth edges, the youngest pair tinged red. In the middle, one white flower with five rounded petals and a dense spray of many long white stamens with pale yellow tips. On the right, three small round fruits with smooth deep red skin and a small crown of dried sepals at the tip, one of them cut in half to show the white juicy flesh and small pale seeds. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Macieira · _Malus halliana_ · 3:2

Arquivo: `crabapple.jpg` (em `src/assets/botany/`) · Mostra: Hall's crab apple (Malus halliana), a mesma do retrato

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Hall's crab apple (Malus halliana) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with a short spur and alternate glossy dark green oval leaves with finely toothed edges, tinged purple underneath. In the middle, a small cluster of pink five-petalled flowers on long slender purplish stalks, with deeper pink unopened buds. On the right, a few tiny round purplish-red apples hanging on long thin stalks. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```
