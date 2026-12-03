# Prompts de imagem (Nano Banana)

Só as imagens que **faltam**. Cada bloco já está completo: copie e cole no Nano Banana como está (prefixo de estilo, descrição e proporção já vão juntos).

**Como entregar:** baixe a imagem e renomeie com o nome indicado em "Arquivo", ou só me avise que estão em Downloads, que eu identifico e renomeio. Ilustrações de lição vão para `src/assets/generated/`; retratos de espécie vão para `src/assets/species/` e aparecem sozinhos na ficha e na lista.

**Regra de ouro:** se a imagem vier com qualquer letra, rótulo ou número desenhado, gere de novo. Os rótulos entram pelo site, em cada idioma.

As pranchas de folha, flor e fruto das 73 espécies e as ilustrações das três categorias da lista de espécies ficam
em [prompts-folha-flor-fruto.md](prompts-folha-flor-fruto.md).

---

## Retratos que faltam (1:1)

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

Faltam 5 retratos. Cada bloco abaixo diz, em "Vaso", qual regra foi aplicada. O prompt já traz tudo junto: estilo, árvore, vaso,
apresentação e proporção.

### Azevinho

Arquivo: `holly.jpg` · Vaso: oval; azul para fruto vermelho (p. 144)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Japanese holly (Ilex serrata) bonsai in informal upright style, light grey smooth bark, open branch structure with thin serrated leaves turning yellow and red, small bright red berries clustered along the branches. Pot: oval of medium depth with soft lines, glossy deep blue glaze, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. Square 1:1 aspect ratio.
```

### Rosa-do-deserto

Arquivo: `desert-rose.jpg` · Vaso: redondo largo e raso de parede grossa (cáudex volumoso); azul profundo para flor rosa (p. 136 e 143)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A desert rose (Adenium obesum) bonsai with a massive swollen bottle-shaped caudex and exposed thick surface roots, smooth pale grey bark, short tapering branches with clusters of narrow glossy leaves at the tips and trumpet-shaped pink flowers with white throats. Pot: wide shallow round bowl with thick walls and a rolled lip, glossy deep blue glaze, low feet. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. Square 1:1 aspect ratio.
```

### Teixo

Arquivo: `yew.jpg` · Vaso: retangular (madeira morta, "masculina"); marrom-avermelhado que repete a casca (p. 138 e 140)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Taxus (yew) bonsai in informal upright style, stout trunk with reddish-brown peeling bark and dramatic bleached white deadwood (shari and jin) beside a live vein, dense low domed pads of short flat dark green needles, a few small bright red berries. Pot: rectangular of medium depth with a strong lip and sturdy feet, unglazed warm red-brown clay, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. Square 1:1 aspect ratio.
```

### Tsuga

Arquivo: `hemlock.jpg` · Vaso: oval raso de parede fina (textura delicada); marrom-avermelhado (p. 136)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Tsuga (hemlock) bonsai in informal upright style, slender gently curving trunk with thin reddish-brown bark, open spreading branches drooping softly at the tips, fine soft short glossy dark green needles with light green new growth. Pot: shallow oval with thin walls and a small lip, unglazed red-brown clay, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. Square 1:1 aspect ratio.
```

### Zelkova

Arquivo: `zelkova.jpg` · Vaso: oval raso (vassoura); cinza neutro (p. 145)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Japanese zelkova (Zelkova serrata) bonsai in classic broom style, a clean straight grey trunk with smooth pale-grey bark and a wide even nebari, branches fanning upward from one point into a dense dome of very fine twigs, small serrated oval leaves turning yellow, orange and russet in autumn. Pot: shallow oval with thin walls and soft lines, unglazed light grey clay, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. Square 1:1 aspect ratio.

## Como expor (IMG-041 a IMG-044)

Página `/como-expor/`. As medidas e os rótulos ficam nos diagramas em SVG do próprio site; estas ilustrações só mostram o
resultado. Quando o arquivo existir em `src/assets/generated/`, eu coloco a imagem na seção indicada.

### IMG-041 · Exposição formal num tokonoma · 3:2

Arquivo: `IMG-041.jpg` · Onde entra: Topo do guia, logo abaixo da introdução.

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Front view of a traditional Japanese tokonoma alcove: plain warm beige plastered back wall, a natural unpainted wooden pillar with bark on the left edge, a plain wooden beam across the top, a slightly raised polished wooden floor. On the left, a black pine bonsai in slanting style on a low dark wooden table, its pot in unglazed red-brown clay, the tree leaning towards the centre. In the centre, a tall narrow hanging scroll with only a soft ink-wash painting of a pale moon and mist, no writing at all. On the right and lower, a small accent plant of fine grass in a shallow rustic glazed dish on a thin wooden slab. Asymmetric triangle composition with generous empty space, soft light from a window on the right. Real bonsai pots with solid side walls and small feet, no holes on the sides, no inscription or stamp. No people, no other furniture. Landscape 3:2 aspect ratio.

```

### IMG-042 · Planta de acompanhamento (shitakusa) · 4:5

Arquivo: `IMG-042.jpg` · Onde entra: Seção "A planta de acompanhamento".

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of a single accent plant for bonsai display: a small clump of black mondo grass and a few blades of fine sedge with one tiny white flower, a cushion of green moss at the base, planted in a shallow rustic unglazed dish with no feet, sitting on a thin round slab of dark polished wood. Plain paper background, soft contact shadow, no tree, no table with legs, no scenery. Portrait 4:5 aspect ratio.

```

### IMG-043 · Suiseki na daiza e no suiban · 3:2

Arquivo: `IMG-043.jpg` · Onde entra: Seção "Suiseki", acima do diagrama.

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Two natural dark grey viewing stones side by side on a plain background. On the left, a distant-mountain stone with a main peak and lower ridges, set in a fitted carved dark wooden base (daiza) that follows the stone's bottom with small carved feet. On the right, a low island-shaped stone set in a shallow oval glazed pale celadon tray filled with fine light sand. The stones are natural and uncarved, with subtle texture. Soft contact shadows only, no plants, no figurines, no table, no scenery. Landscape 3:2 aspect ratio.

```

### IMG-044 · Estante de shohin · 3:2

Arquivo: `IMG-044.jpg` · Onde entra: Seção "Shohin na estante".

```

Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Front view of a shohin bonsai display: a dark lacquered wooden stand with three levels. On the top a small black pine bonsai at the highest point; on the two lower levels four tiny bonsai of different species (a flowering azalea, a small maple, a fruiting pyracantha with red berries, a semi-cascade juniper). To the right, a very small separate low table with a slanting trident maple flowing towards the stand, and a tiny accent plant of grass in a shallow dish on a thin slab. Plain warm beige backdrop, soft even light. Real bonsai pots with solid side walls and small feet, no holes on the sides, no inscription or stamp. No people. Landscape 3:2 aspect ratio.

```

---

## Já no site

Logo: LOGO-A (traço) e LOGO-B (círculo), vetorizados dos originais em `src/assets/brand/`.

IMG-001 (início), IMG-003 (anatomia), IMG-004 (aramação), IMG-005 (rega), IMG-010 (primeiros dias), IMG-011 (ferramentas), IMG-012 (luz e local), IMG-013 (substrato), IMG-015 (transplante), IMG-016 (propagação; versão 1:1 em `src/assets/generated/IMG-016-1x1.jpg` para o Instagram) IMG-014 (poda), IMG-020 a IMG-025 (intermediário), IMG-030 a IMG-035 (avançado) e os retratos de 68 espécies no padrão novo (refeitos em 2026-12-02). IMG-040 (problemas comuns).

Os 14 estilos clássicos não precisam de imagem: são diagramas desenhados em SVG no próprio site.
```
