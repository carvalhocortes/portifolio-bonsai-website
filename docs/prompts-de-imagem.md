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
```

---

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

## Tamanhos de bonsai (IMG-050 a IMG-057)

Página `/tamanhos/` (dados em `src/data/sizes.yaml`). Uma imagem geral no topo e uma por classe, mostrando a árvore na
mão ou ao lado de uma pessoa. Cada imagem aparece sozinha na página quando o arquivo existir em `src/assets/generated/`.
As classes seguem Naka (_Técnicas del bonsái I_, p. 121–122) e DeGroot (p. 102), que definem o tamanho pelo jeito de
carregar a árvore: o keshitsubu fica na ponta do dedo, o mame cabe três ou quatro numa mão, o katade-mochi se levanta
com uma mão, o chumono uma pessoa carrega, o omono precisa de duas ou mais pessoas. As medidas (altura da árvore, sem o
vaso) entram como texto pelo site, nunca desenhadas.

A mesma pessoa aparece em todas: adulto de altura média, camisa de linho clara, avental de lona marrom, rosto fora do
quadro ou de costas/perfil sem detalhe, para a imagem não parecer retrato de ninguém.

### IMG-050 · Comparação dos tamanhos · 3:2

Arquivo: `IMG-050.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no ruler, no scale bar, consistent light from upper left, educational diagram style similar to a modern horticulture handbook. A size comparison lineup of six bonsai trees standing side by side on one common ground line, ordered from smallest on the left to largest on the right, with generous even spacing: a tiny mame bonsai in a thimble-sized pot, a small shohin bonsai with a few red fruits in a small pot, a one-hand bonsai in a small rectangular pot, a medium bonsai in an oval pot, a large black pine bonsai in a big rectangular pot, and a very large broadleaf bonsai in a massive pot whose tree is about as tall as an adult. On the far right, a simplified standing adult figure of average height in a light linen shirt and a brown canvas apron, seen in profile, face without detail, for scale. All objects drawn to true relative scale, real bonsai pots with solid side walls and small feet, no table, no stand, no scenery, only soft contact shadows. Landscape 3:2 aspect ratio.
```

### IMG-057 · Keshitsubu (na ponta do dedo) · 4:5

Arquivo: `IMG-057.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Macro close view of the tip of an adult index finger, held horizontally, with a thimble-sized round glazed bonsai pot in pale celadon balanced on the fingertip, and in it a tiny seedling tree only a few centimetres tall: a short thickened trunk, three or four miniature branches and a few tiny green leaves, soil covered with a pinch of fine moss. The thumb steadies the pot from the side; light linen shirt cuff barely visible at the edge, no face, no rings. Real bonsai pot with solid side walls and tiny feet. Plain paper background, soft shadow, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-051 · Mame (cabe na palma) · 4:5

Arquivo: `IMG-051.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of an open adult hand, palm up, holding three tiny mame bonsai at once: a juniper with dense green foliage, a serissa with tiny white flowers and a small-leaved elm, each tree only a few centimetres tall in a thimble-sized glazed pot (one cream, one deep blue, one red-brown), soil covered with fine moss. The hand comes from the lower edge, light linen shirt cuff visible, no face, no rings. Real bonsai pots with solid side walls and tiny feet. Plain paper background, soft shadow under the hand, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-052 · Shohin / komono (na mão) · 4:5

Arquivo: `IMG-052.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An adult hand holding a small shohin bonsai on the open palm, the pot resting on the palm and the fingers just reaching its edges: a dwarf pomegranate in informal upright style with a short thick aged trunk, small glossy leaves, two orange-red flowers and one small fruit, the tree about as tall as the hand is long, in a small oval pot with matte cream glaze. Light linen shirt cuff visible, no face. Real bonsai pot with solid side walls and small feet, soil covered with fine moss. Plain paper background, soft shadow, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-053 · Katade-mochi (levanta com uma mão) · 4:5

Arquivo: `IMG-053.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Waist-height view of an adult in a light linen shirt and brown canvas apron lifting a bonsai with one hand, fingers under the rim of the pot, arm slightly bent, easily carried: a Chinese elm bonsai in informal upright style, about the length of a forearm tall, fine twigs and small green leaves, in a shallow unglazed red-brown rectangular pot. Only the torso, arm and hand are in frame, no face. Real bonsai pot with solid side walls and small feet, soil covered with moss. Plain paper background, soft shadow, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-054 · Chumono (uma pessoa carrega) · 4:5

Arquivo: `IMG-054.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An adult in a light linen shirt and brown canvas apron carrying a medium-size bonsai in front of the body with both hands under the pot, elbows bent, the canopy reaching from the waist to about the chin: a fig (Ficus) bonsai in informal upright style with a thick pale grey trunk, visible surface roots and dense glossy green foliage, in an oval pot with matte cream glaze. The figure is seen from the side three-quarters, cropped from the knees up, head turned away or cut by the foliage so no face detail is visible. Real bonsai pot with solid side walls and feet, soil covered with moss. Plain paper background, soft shadow, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-055 · Omono (duas pessoas carregam) · 3:2

Arquivo: `IMG-055.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two adults in light linen shirts and brown canvas aprons, one on each side, lifting a large bonsai together by the pot, knees slightly bent, careful posture: a Japanese black pine bonsai in informal upright style with a thick plated dark bark trunk and layered needle pads, the tree reaching about the chest of the people, in a large deep unglazed dark brown rectangular pot with strong feet. Full figures visible, seen from the front three-quarters, faces simplified and turned toward the tree with no detail. Real bonsai pot with solid side walls. Plain paper background, soft shadows on the ground, no scenery. Landscape 3:2 aspect ratio.
```

### IMG-056 · Hachi-uye (bonsai de pátio) · 4:5

Arquivo: `IMG-056.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A very large bonsai standing on a stone-paved patio with an adult in a light linen shirt and brown canvas apron standing beside it, the tree about as tall as the person: a jabuticaba (Plinia cauliflora) bonsai with a massive smooth mottled trunk and dark purple fruits growing directly on the trunk and thick branches, dense small dark green leaves, in a massive low wide oval pot of unglazed grey-brown clay on the ground. The person is seen in profile from a short distance, one hand resting on the pot rim, face without detail. Real bonsai pot with solid side walls and feet. Pale paper-toned background above the patio, no buildings, no other plants. Portrait 4:5 aspect ratio.
```

---

## Já no site

Logo: LOGO-A (traço) e LOGO-B (círculo), vetorizados dos originais em `src/assets/brand/`.

IMG-001 (início), IMG-003 (anatomia), IMG-004 (aramação), IMG-005 (rega), IMG-010 (primeiros dias), IMG-011 (ferramentas), IMG-012 (luz e local), IMG-013 (substrato), IMG-015 (transplante), IMG-016 (propagação; versão 1:1 em `src/assets/generated/IMG-016-1x1.jpg` para o Instagram) IMG-014 (poda), IMG-020 a IMG-025 (intermediário), IMG-030 a IMG-035 (avançado) e os retratos de 68 espécies no padrão novo (refeitos em 2026-12-02). IMG-040 (problemas comuns).

Os 14 estilos clássicos não precisam de imagem: são diagramas desenhados em SVG no próprio site.

---

## Guia de compra (IMG-060 a IMG-069)

Lição `/trilha/comprando-um-bonsai/` (trilha Iniciante). Os rótulos ("evite", "procure", os itens do checklist) entram
pelo site, em cada idioma, nunca desenhados. Quando o arquivo existir em `src/assets/generated/`, eu coloco a imagem na
seção indicada. IMG-062 a IMG-069 ficam reservadas para esta lição.

### IMG-060 · Bonsai de shopping com pedras coladas × planta saudável · 3:2

Arquivo: `IMG-060.jpg` · Onde entra: Seção "Armadilhas", no topo.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no labels, no price tags, consistent light from upper left, educational style similar to a modern horticulture handbook. Two small trees side by side on a plain background, same size, clearly separated by empty space. On the left, a typical mass-market "bonsai": a thin straight juniper seedling with a few pale yellowing tips, in a cheap shiny glazed pot, the whole soil surface hidden under a hard crust of small coloured pebbles glued together, a tiny ceramic figurine stuck beside the trunk, no visible roots. On the right, a healthy young bonsai of a small-leaved broadleaf species: dense deep green foliage, new light green shoots also on the lower branches, a trunk that flares at the base into visible spreading surface roots, firm in an unglazed brown pot, soil surface of loose granular substrate partly covered with fresh green moss. Real bonsai pots with solid side walls and small feet, no holes on the sides, no inscription or stamp. Soft contact shadows only, no table, no people, no scenery. Landscape 3:2 aspect ratio.
```

### IMG-061 · Checklist visual: folha, tronco, raiz, vaso · 4:5

Arquivo: `IMG-061.jpg` · Onde entra: Seção "Como avaliar a planta", acima da lista.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no labels, no check marks, consistent light from upper left, educational style similar to a modern horticulture handbook. A two-by-two grid of four square vignettes with generous white space between them, each a close-up detail of the same healthy small broadleaf bonsai being examined before purchase. Top left: a hand gently turning a twig to show the underside of healthy green leaves, clean, with a fresh light green shoot. Top right: a hand holding the base of the trunk and gently rocking it, the tree firmly anchored in its pot. Bottom left: the tree eased out of its pot, showing a root ball with light-coloured, firm, fibrous roots held together by gritty substrate. Bottom right: an unglazed brown bonsai pot tilted to show its underside, with a large drainage hole covered by a small square of mesh and small feet. Same hands in every vignette, sleeves of a light linen shirt, no face. Real bonsai pots with solid side walls, no holes on the sides, no inscription or stamp. Portrait 4:5 aspect ratio.
```
