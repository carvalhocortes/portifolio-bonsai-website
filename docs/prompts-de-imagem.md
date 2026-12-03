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

## Identificador de árvore (IMG-070 a IMG-079)

Página `/identificar/` (view `src/views/IdentifyView.astro`). Cada imagem aparece sozinha na página quando o arquivo
existir em `src/assets/generated/`. Os três primeiros cartões do passo 1 (decíduas, perenes de folhas largas e coníferas)
reaproveitam as ilustrações das categorias da lista de espécies, em
[prompts-folha-flor-fruto.md](prompts-folha-flor-fruto.md); os cartões de resultado usam a prancha de folha, flor e fruto
de cada espécie, do mesmo arquivo. Enquanto nada disso existir, a página mostra o retrato da espécie. Usados até aqui:
IMG-070 e IMG-071; IMG-072 a IMG-079 ficam livres para o identificador.

### IMG-070 · Cartão "Suculentas" do passo 1 · 4:3

Arquivo: `IMG-070.jpg`. Enquanto não existir, o cartão mostra o retrato da planta-jade.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two cut sprigs of succulent plants overlapping slightly: a short thick sprig of jade plant (Crassula ovata) with plump, glossy, oval grey-green leaves in opposite pairs, a few with thin red edges, and beside it a slender reddish-brown stem of elephant bush (Portulacaria afra) with small round fleshy bright green leaves in opposite pairs, centred and isolated on the plain paper background, with generous empty margin and only a soft contact shadow, drawn in the manner of a classic herbarium specimen. No pot, no tree, no hand, no scenery. Landscape 4:3 aspect ratio.
```

### IMG-071 · Topo da página: comparando a folha · 3:2

Arquivo: `IMG-071.jpg`. Enquanto não existir, a página abre direto no passo 1.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small unnamed broadleaf bonsai in informal upright style, in a plain unglazed brown oval pot, on the left; on the right an adult hand, light linen shirt cuff visible, holds a single detached leaf up to a round hand lens, the leaf's toothed edge and veins clearly visible and enlarged inside the lens. Next to the pot lie three more detached leaves for comparison on the paper: a smooth oval leaf, a deeply lobed maple-like leaf and a compound leaf with small paired leaflets. No face, no rings, no book, no labels. Plain paper background, soft shadows, no table, no scenery. Landscape 3:2 aspect ratio.

## Artes relacionadas (IMG-080 a IMG-089)

Páginas `/artes-relacionadas/` (índice), `/artes-relacionadas/suiseki/`, `/artes-relacionadas/kusamono/` e
`/artes-relacionadas/kokedama/`. Enquanto o arquivo não existir em `src/assets/generated/`, a página fica só com o texto
e o diagrama em SVG; quando existir, eu coloco a imagem na seção indicada. A IMG-043 (suiseki na daiza e no suiban), do
guia de exposição, também serve para a página de suiseki e não precisa ser refeita.

### IMG-080 · As três artes ao redor do bonsai · 3:2

Arquivo: `IMG-080.jpg` · Onde entra: Índice das artes relacionadas, logo abaixo da introdução.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. A calm still-life arrangement on a long low dark wooden board against a plain warm beige wall: on the left, a natural dark grey viewing stone shaped like a distant mountain range, set in a fitted carved dark wooden base; in the centre, a small accent plant arrangement of fine grass, a tiny white flower and a cushion of moss in a shallow rustic glazed dish; on the right, a kokedama moss ball tied with thin brown string, holding a small maidenhair fern, resting on a round unglazed clay saucer. Generous empty space between the three objects, asymmetric placement, soft contact shadows. No bonsai tree, no people, no other furniture. Landscape 3:2 aspect ratio.
```

### IMG-081 · Tipos de suiseki · 3:2

Arquivo: `IMG-081.jpg` · Onde entra: Página de suiseki, seção "Tipos de pedra".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Four natural uncarved viewing stones in a row on a plain paper background, each on its own simple fitted dark wooden base, evenly spaced, similar size: a distant-mountain stone with one main peak and lower ridges; a waterfall stone, dark with a thin pale quartz vein running down its face like falling water; a low flat plateau stone with a level top and a gentle slope; a stone with a small natural hollow on top holding a little water like a pond. Dark grey and black stones with subtle natural texture and patina, no polish, no cut marks. Soft contact shadows only, no plants, no tray, no table, no scenery. Landscape 3:2 aspect ratio.
```

### IMG-082 · Kusamono em três andares · 4:5

Arquivo: `IMG-082.jpg` · Onde entra: Página de kusamono, seção "Que plantas servem".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of a single kusamono accent-plant arrangement in a shallow oval rustic stoneware dish with a matte dark brown glaze and no feet: at the back, a slender clump of fine upright grass; in the middle, a small maidenhair fern with delicate fan-shaped leaflets and one tiny pink oxalis flower; at the front, a low rounded cushion of bright green moss covering the soil. Three clear height levels, asymmetric, the tallest grass slightly off-centre. The dish sits on a thin round slab of dark wood. Plain paper background, soft contact shadow, no tree, no table with legs, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-083 · Três jeitos de montar um kusamono · 3:2

Arquivo: `IMG-083.jpg` · Onde entra: Página de kusamono, seção "Três jeitos de montar".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Three small plant arrangements side by side on a plain paper background, evenly spaced: on the left, small grasses and a tiny flower planted in a shallow round glazed ceramic pot; in the centre, a low rounded mound of mixed small plants completely covered in green moss, sitting directly on a flat slate plate with no pot; on the right, a compact root ball of grass lifted out of its pot and set on a long shallow oval ceramic plate, its soil hidden under moss (nearai). Same soft daylight on all three, soft contact shadows, no tree, no people, no table. Landscape 3:2 aspect ratio.
```

### IMG-084 · Kokedama pronta · 4:5

Arquivo: `IMG-084.jpg` · Onde entra: Topo da página de kokedama, logo abaixo da introdução.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. A single kokedama: a round ball about the size of a grapefruit, wrapped in fresh green sheet moss and tied with thin dark brown cotton string in a loose criss-cross pattern, holding a small Boston-type fern with arching fronds. The ball rests on a shallow round unglazed terracotta saucer with a few drops of water on the rim. Plain paper background, soft contact shadow, no pot, no table, no scenery, no people. Portrait 4:5 aspect ratio.
```

### IMG-085 · Kokedama: o material · 3:2

Arquivo: `IMG-085.jpg` · Onde entra: Página de kokedama, seção "Material".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Flat-lay view from above of the materials for making a kokedama, neatly spaced on a plain paper background: a small potted fern in a plastic nursery pot, a shallow bowl of dark potting mix mixed with small round orange-brown akadama granules, a flat sheet of green moss, a small ball of dark brown cotton string, a pair of small scissors and a shallow basin of clear water. Even soft light, soft shadows, no hands, no text, no labels on any item. Landscape 3:2 aspect ratio.
```

### IMG-086 · Kokedama: a bola e as raízes · 4:5

Arquivo: `IMG-086.jpg` · Onde entra: Página de kokedama, seção "Passo a passo", junto dos passos 2 a 4.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of two adult hands holding a firm ball of damp dark soil split into two halves, with the loosened roots of a small fern nestled into the hollow of the lower half, the upper half about to close around them. Light linen shirt cuffs visible at the lower edge, no face, no rings. A few crumbs of soil on the plain paper background, soft shadow under the hands, no pot, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-087 · Kokedama: musgo e barbante · 4:5

Arquivo: `IMG-087.jpg` · Onde entra: Página de kokedama, seção "Passo a passo", junto do passo 5.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of two adult hands wrapping a soil ball fully covered in green sheet moss with thin dark brown cotton string, the string already passing around the ball in several directions, one hand holding the ball and the other pulling the string taut. A small fern grows from the top of the ball. Light linen shirt cuffs visible at the lower edge, no face, no rings. Plain paper background, soft shadow, no pot, no table, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-088 · Kokedama: rega por imersão · 4:5

Arquivo: `IMG-088.jpg` · Onde entra: Página de kokedama, seção "Rega por imersão".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Side view of a kokedama moss ball with a small fern, sitting submerged up to the base of the plant in a wide shallow glass bowl of clear water, a few small air bubbles rising from the moss. Next to the bowl, on the plain paper background, a round unglazed terracotta saucer waiting for the ball. Soft light, soft contact shadows, no hands, no tap, no sink, no scenery. Portrait 4:5 aspect ratio.
```

### IMG-089 · Kokedama não é bonsai · 3:2

Arquivo: `IMG-089.jpg` · Onde entra: Página de kokedama, seção "Por que kokedama não é bonsai".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, no calligraphy, consistent light from upper left, educational style similar to a modern horticulture handbook. Two plants side by side on a plain paper background, same scale, generous space between them: on the left, a kokedama moss ball tied with thin brown string holding a trailing pothos with heart-shaped leaves, resting on a round terracotta saucer; on the right, a small Chinese elm bonsai in informal upright style with a tapered aged trunk, visible surface roots and fine ramified branches, in a shallow unglazed red-brown rectangular bonsai pot with small feet, soil covered with moss. Soft contact shadows only, no table, no stand, no scenery, no people. Real bonsai pot with solid side walls, no holes on the sides, no inscription or stamp. Landscape 3:2 aspect ratio.

## Inspiração (IMG-090 a IMG-099)

Seção `/inspiracao/` (EN `/inspiration/`, ES `/inspiracion/`). As fotos das espécies vêm de outras fontes, com crédito
(`src/data/web-photos.yaml`); a única imagem gerada é a capa da seção, que aparece no topo da página quando o arquivo
existir em `src/assets/generated/`. O texto alternativo está em `inspiration.imageAlt`. IMG-091 a IMG-099 ficam
reservadas para a seção.

### IMG-090 · Capa da seção Inspiração · 3:2

Arquivo: `IMG-090.jpg`

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A quiet bonsai exhibition gallery seen from the front: a long low wooden display bench with four bonsai of different species spaced apart, from left to right a Japanese black pine in informal upright style with layered needle pads, a satsuki azalea covered in white and pink flowers, a jaboticaba with a smooth mottled trunk and dark purple fruits on the trunk, and a small-leaved Chinese elm forest planting in a shallow oval tray. Each tree sits on its own small stand, in real bonsai pots with solid side walls and feet, soil covered with moss. On the plain pale wall behind, three simple empty wooden frames hang at different heights, suggesting a photo gallery, with no pictures, words or labels inside them. No people. Soft daylight. Landscape 3:2 aspect ratio.

## Diários de projeto (IMG-110 a IMG-169)

Páginas `/projetos/<slug>/`. Cada projeto é uma **árvore imaginária** acompanhada de etapa em etapa, por isso os prompts de um mesmo projeto repetem a mesma descrição da árvore: gere-os em sequência, na mesma conversa do Nano Banana, e use a imagem anterior como referência para manter tronco, casca, vaso e luz. Nada de texto, números ou setas na imagem. Basta salvar o arquivo em `src/assets/generated/` com o nome indicado: ele aparece sozinho na etapa (e o último de cada projeto vira a capa no índice). IDs de IMG-159 a IMG-169 ficam livres para projetos novos.

**Junípero de viveiro** · `/projetos/junipero-de-viveiro/`

Identidade da árvore: junípero-chinês de folhagem em escama, tronco com curva suave para a esquerda na base e uma raiz grossa à direita; vaso plástico preto de viveiro, depois vaso de treino marrom sem esmalte.

### IMG-110 · Muda no viveiro · 4:5

Arquivo: `IMG-110.jpg` · Onde entra: Junípero de viveiro, etapa 1 (Escolha da muda).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Nursery scene: the juniper as a bushy, untrained shrub about 60 cm tall in a black plastic nursery pot, crowded foliage hiding the trunk, standing among two or three similar out-of-focus nursery plants on a simple wooden bench. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-111 · Mãos revelando a base · 4:5

Arquivo: `IMG-111.jpg` · Onde entra: Junípero de viveiro, etapa 1 (Escolha da muda).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of two hands scraping away the top soil at the base of the juniper in its black plastic nursery pot, revealing the thick surface root on the right and the gentle leftward curve of the trunk; one hand parts the dense foliage to show the lower trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-112 · Depois da primeira poda · 4:5

Arquivo: `IMG-112.jpg` · Onde entra: Junípero de viveiro, etapa 2 (Primeira poda e limpeza da base).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper after its first light pruning, still in the black plastic nursery pot: interior and downward-hanging foliage removed, the curving trunk now visible, two short stubs of cut thicker branches left on the trunk, about two thirds of the foliage kept, top soil lowered to show the root flare. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-113 · Recuperação ao sol · 4:5

Arquivo: `IMG-113.jpg` · Onde entra: Junípero de viveiro, etapa 3 (Deixar a árvore se recuperar).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper in its black plastic pot in full summer sun on a garden bench, a fine mist of water from a hand sprayer over the foliage, small fresh light-green shoots appearing near the trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-114 · Árvore aramada · 4:5

Arquivo: `IMG-114.jpg` · Onde entra: Junípero de viveiro, etapa 4 (Primeira aramação).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper just after wiring, still in the black plastic pot: copper-coloured wire spiralling along the trunk's upper part and every main branch, lower branches slightly lowered, branch tips turned upward, sub-branches spread like the fingers of an open hand. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-115 · Detalhe do arame · 4:5

Arquivo: `IMG-115.jpg` · Onde entra: Junípero de viveiro, etapa 4 (Primeira aramação).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of one wired branch of the same juniper: copper-coloured wire at about 45 degrees, evenly spaced coils not touching each other, anchored around the trunk, with a hand gently bending the branch downward. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-116 · Jin e shari · 4:5

Arquivo: `IMG-116.jpg` · Onde entra: Junípero de viveiro, etapa 5 (Jin e shari no repouso).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper in winter light: the two former stubs are now short stripped silver-white jin, and a narrow stripped strip of deadwood (shari) runs up the front of the trunk beside a clear living vein of reddish-brown bark; a small carving knife and jin pliers lie beside the pot. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-117 · Vaso de treino · 4:5

Arquivo: `IMG-117.jpg` · Onde entra: Junípero de viveiro, etapa 6 (Vaso de treino).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper transplanted into a wider, shallower unglazed brown rectangular training pot with simple feet, gritty orange-brown soil of crushed roof tile, the thick right root and the root flare visible at the surface, the tree tilted slightly so the trunk curve reads well. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-118 · Forma inicial · 4:5

Arquivo: `IMG-118.jpg` · Onde entra: Junípero de viveiro, etapa 7 (Forma inicial).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper three years after purchase, in the brown training pot: a moving trunk with the silver jin and shari, a new apex, low branches defined in compact green pads with space between them, no wire left, healthy dense foliage. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-119 · Antes e depois · 3:2

Arquivo: `IMG-119.jpg` · Onde entra: Junípero de viveiro, etapa 7 (Forma inicial).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Side-by-side comparison on the same baseline: on the left the bushy untrained juniper in the black plastic nursery pot; on the right the same tree three years later as a pre-bonsai in the brown training pot, with jin, shari and defined branch pads. Two clearly separated trees. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Landscape 3:2 aspect ratio.
```

**Ficus de estaca** · `/projetos/ficus-de-estaca/`

Identidade da árvore: Ficus microcarpa de casca cinza-clara lisa, folhas pequenas verde-escuras brilhantes; tronco que nasce de uma estaca grossa e se abre em raízes em leque.

### IMG-120 · A estaca · 4:5

Arquivo: `IMG-120.jpg` · Onde entra: Ficus de estaca, etapa 1 (A estaca).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of hands preparing a finger-thick woody ficus branch about 25 cm long as a cutting: lower leaves removed, upper leaves cut in half with scissors, a clean angled cut just below a node; beside it a pot of washed sand with three bent wires and a clear plastic bag ready to cover it. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-121 · Enraizada · 4:5

Arquivo: `IMG-121.jpg` · Onde entra: Ficus de estaca, etapa 2 (Raízes e brotos).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus cutting a few weeks later in its pot, the clear plastic tent opened at one side, fresh glossy shoots at the top, and in a small cut-away of the pot white new roots growing in the sand. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-122 · Raízes em leque sobre a telha · 4:5

Arquivo: `IMG-122.jpg` · Onde entra: Ficus de estaca, etapa 3 (Raízes em leque, direto no chão).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young ficus lifted out of its pot, its washed roots spread out flat like a fan over an old curved terracotta roof tile, the downward roots cut off, ready to be planted in a garden bed; a trowel and dark soil nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-123 · Crescimento livre · 4:5

Arquivo: `IMG-123.jpg` · Onde entra: Ficus de estaca, etapa 4 (Crescimento livre).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The ficus growing freely in a sunny garden bed, now about 1.2 m tall, trunk thickening at the base, one long low sacrifice branch growing out unchecked to the side, lush glossy foliage, a terracotta tile edge just showing at the soil line. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-124 · Corte de redução · 4:5

Arquivo: `IMG-124.jpg` · Onde entra: Ficus de estaca, etapa 5 (Corte de redução).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The ficus after the trunk chop, still in the ground: a thick tapering grey trunk about 25 cm tall, cut at an angle at the back just above a young branch that becomes the new leader, the sacrifice branch removed, a little white latex and dark cut paste on the wounds. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-125 · Vaso de treino · 4:5

Arquivo: `IMG-125.jpg` · Onde entra: Ficus de estaca, etapa 6 (Do chão para o vaso de treino).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The chopped ficus moved into a wide, shallow unglazed brown training pot: radial surface roots spread evenly from the base, fresh shoots sprouting around the top of the trunk, gritty soil. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-126 · Galhos novos e raízes aéreas · 4:5

Arquivo: `IMG-126.jpg` · Onde entra: Ficus de estaca, etapa 7 (Galhos novos e raízes aéreas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus in summer: new branches wired with thin aluminium wire, one or two thin aerial roots hanging from a branch towards the soil, glossy dense leaves, humid atmosphere suggested by a soft light. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-127 · Desfolha · 4:5

Arquivo: `IMG-127.jpg` · Onde entra: Ficus de estaca, etapa 8 (Primeira desfolha e forma inicial).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus right after full defoliation: the bare branch structure visible, two levels of ramification, the tapering grey trunk and radial roots; a small heap of removed leaves and a pair of scissors next to the pot. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-128 · Forma inicial · 4:5

Arquivo: `IMG-128.jpg` · Onde entra: Ficus de estaca, etapa 8 (Primeira desfolha e forma inicial).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Ficus microcarpa with smooth pale grey bark, small glossy dark green oval leaves, grown from a finger-thick cutting; its base flares into radial surface roots. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same ficus five years after the cutting, in the brown training pot: a tapering pale grey trunk, wide radial nebari, a rounded canopy of small new glossy leaves in two layers, no wire. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

**Jabuticabeira de muda** · `/projetos/jabuticabeira-de-muda/`

Identidade da árvore: jabuticabeira de casca manchada que solta em placas (bege, cinza e castanho), folhas pequenas brilhantes com brotos rosados, tronco com leve inclinação para a direita.

### IMG-130 · Muda de frutífera · 4:5

Arquivo: `IMG-130.jpg` · Onde entra: Jabuticabeira de muda, etapa 1 (Uma muda de frutífera).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young jaboticaba, about 70 cm tall and still slender, in a black plastic grow bag at a fruit-tree nursery, a few similar plants softly blurred behind; a hand scrapes the soil at the base to show the root flare and a strong low branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-131 · No chão, ao sol · 4:5

Arquivo: `IMG-131.jpg` · Onde entra: Jabuticabeira de muda, etapa 2 (No chão, ao sol).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young jaboticaba just planted in a sunny garden bed of reddish soil, a light shade cloth on two stakes partly shading it, a watering can nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-132 · Crescendo no chão · 4:5

Arquivo: `IMG-132.jpg` · Onde entra: Jabuticabeira de muda, etapa 3 (Crescer devagar).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba two years later in the garden bed, now about 1.8 m tall, trunk thicker at the base with the first mottled patches, dense glossy foliage with pink new shoots, a few high branches shortened. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-133 · Fora do chão · 4:5

Arquivo: `IMG-133.jpg` · Onde entra: Jabuticabeira de muda, etapa 4 (Fora do chão e corte do tronco).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba dug out of the ground with a wide root ball of reddish soil, thick deep roots trimmed back, lying on burlap beside a wide shallow wooden box. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-134 · Tronco cortado na caixa · 4:5

Arquivo: `IMG-134.jpg` · Onde entra: Jabuticabeira de muda, etapa 4 (Fora do chão e corte do tronco).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba after the trunk chop, now a fist-thick mottled trunk about 25 cm tall in a wide wooden growing box, cut just above a young branch that becomes the new leader, cut paste on the wound, few leaves left. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-135 · A rebrota · 4:5

Arquivo: `IMG-135.jpg` · Onde entra: Jabuticabeira de muda, etapa 5 (A rebrota).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba in summer in the wooden box: many new pinkish shoots budding from the old mottled trunk, some selected shoots wired, one thicker branch pulled down with a guy wire tied to the box. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-136 · Vaso mais raso · 4:5

Arquivo: `IMG-136.jpg` · Onde entra: Jabuticabeira de muda, etapa 6 (Menos raiz, vaso mais raso).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba moved into a shallower oval unglazed brown training pot, gritty orange-brown soil of crushed roof tile, the mottled trunk and a young broom-like canopy beginning to form. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-137 · Flores no tronco · 4:5

Arquivo: `IMG-137.jpg` · Onde entra: Jabuticabeira de muda, etapa 7 (Flores no tronco).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of the mottled trunk and thick branches of the same jaboticaba in winter, covered with clusters of small white fluffy flowers growing directly from the bark, a few small glossy leaves around. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-138 · Forma inicial · 4:5

Arquivo: `IMG-138.jpg` · Onde entra: Jabuticabeira de muda, etapa 7 (Flores no tronco).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a jaboticaba (Plinia cauliflora) with smooth mottled bark peeling in small plates in beige, grey and light brown patches, small glossy dark green leaves with pinkish new shoots, and a trunk with a slight lean to the right. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same jaboticaba seven years after purchase in the oval training pot: tapering mottled trunk, a broom-style canopy of small glossy leaves, small white flowers scattered on the trunk and branches. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

**Pinheiro-negro da semente** · `/projetos/pinheiro-negro-da-semente/`

Identidade da árvore: pinheiro-negro (Pinus thunbergii) de agulhas verde-escuras em pares, tronco com duas curvas baixas em S, casca que vai de lisa a escamosa cinza-escura com os anos.

### IMG-140 · Semeadura · 4:5

Arquivo: `IMG-140.jpg` · Onde entra: Pinheiro-negro da semente, etapa 1 (Semeadura).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Black pine seeds being sown in a shallow tray of sand: a glass of water on one side with a few seeds floating at the top and most sunk at the bottom, fingers pressing winged seeds into the sand, a small fridge-cold jar of seeds nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-141 · Estaca da mudinha · 4:5

Arquivo: `IMG-141.jpg` · Onde entra: Pinheiro-negro da semente, etapa 2 (A estaca da mudinha).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of a tiny black pine seedling, seed coat fallen, being cut just below its first needles with a razor blade; beside it a pot of coarse sand with a central cylinder of fine pale sand where several seedling cuttings stand with their needles level with the sand. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-142 · A peneira · 4:5

Arquivo: `IMG-142.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Several one-year-old black pine seedlings laid on a table next to a ballpoint pen for scale: some as thick as the pen and kept, others thinner and set aside in a separate pile. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-143 · Raízes aramadas · 4:5

Arquivo: `IMG-143.jpg` · Onde entra: Pinheiro-negro da semente, etapa 3 (Peneira e raízes).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of a one-year-old black pine seedling with soil removed, its spreading roots gently shaped with thin wire to radiate outward; beside it a kitchen colander filled with 1–2 mm gravel. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-144 · Primeiras curvas · 4:5

Arquivo: `IMG-144.jpg` · Onde entra: Pinheiro-negro da semente, etapa 4 (Primeiras curvas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The young black pine, about 30 cm tall, in a kitchen colander of gravel, its thin trunk wired with copper-coloured wire into two low S-shaped bends, winter light. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-145 · A ponteira livre · 4:5

Arquivo: `IMG-145.jpg` · Onde entra: Pinheiro-negro da semente, etapa 5 (A ponteira livre).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine in a larger kitchen colander, the lower trunk with its two S-bends now thicker, and a long, unpruned leader shooting up to about 1 m with needles only at its tip; small round balls of organic fertilizer on the gravel surface. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-146 · Corte do galho de engrossamento · 4:5

Arquivo: `IMG-146.jpg` · Onde entra: Pinheiro-negro da semente, etapa 6 (Corte do galho de engrossamento).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine after the long leader was cut in winter, leaving a short stub with sealing paste above the chosen new leader; the thick S-curved lower trunk now clearly tapering. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-147 · Vaso de treino · 4:5

Arquivo: `IMG-147.jpg` · Onde entra: Pinheiro-negro da semente, etapa 7 (Vaso de treino).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine repotted in late winter into a shallow unglazed brown rectangular training pot with gritty grey gravel soil; in a cut-away of the root ball, white mycorrhizal fungus threads among the roots. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-148 · O mekiri · 4:5

Arquivo: `IMG-148.jpg` · Onde entra: Pinheiro-negro da semente, etapa 8 (O primeiro mekiri).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Close-up of hands with small scissors cutting off this year's elongated candles on a branch of the same black pine, leaving tiny stubs, a few cut candles lying on the soil. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-149 · Forma inicial · 4:5

Arquivo: `IMG-149.jpg` · Onde entra: Pinheiro-negro da semente, etapa 8 (O primeiro mekiri).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Japanese black pine (Pinus thunbergii) with stiff dark green paired needles and a trunk with two low S-shaped bends, bark smooth when young and becoming flaky dark grey with age. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same black pine seven years after sowing, in the brown training pot: tapering S-curved trunk with flaky dark grey bark at the base, the first tiers of wired branches with short dark green needle pads. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

**Floresta de olmo-chinês** · `/projetos/floresta-de-olmo-chines/`

Identidade das árvores: olmo-chinês de folhas pequenas serrilhadas e casca cinza-acastanhada; sete troncos finos de alturas diferentes, sempre na mesma disposição a partir da montagem.

### IMG-150 · Quinze estacas · 4:5

Arquivo: `IMG-150.jpg` · Onde entra: Floresta de olmo-chinês, etapa 1 (Quinze estacas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Fifteen short softwood elm tip cuttings with lower leaves removed and upper leaves halved, set at an angle in a tray of washed sand under a clear plastic cover, in dappled shade. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-151 · Cada muda no seu vaso · 4:5

Arquivo: `IMG-151.jpg` · Onde entra: Floresta de olmo-chinês, etapa 2 (Cada muda no seu vaso).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Twelve rooted elm cuttings, each in its own small plastic pot, lined up on a bench in morning sun, fresh small leaves. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-152 · Alturas diferentes · 4:5

Arquivo: `IMG-152.jpg` · Onde entra: Floresta de olmo-chinês, etapa 3 (Crescer em alturas diferentes).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The elm plants a year later on the bench: one much taller and thicker growing freely in a larger pot, two medium ones, and the rest kept short and thin by pruning. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-153 · Escolha das sete · 4:5

Arquivo: `IMG-153.jpg` · Onde entra: Floresta de olmo-chinês, etapa 4 (Escolha das sete árvores).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Winter scene: leafless elm plants laid out on a table, seven chosen and arranged by height from the thickest to the thinnest, five spare plants set aside at the edge. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-154 · Montagem vista de cima · 4:5

Arquivo: `IMG-154.jpg` · Onde entra: Floresta de olmo-chinês, etapa 5 (Montagem da floresta).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Top view of a wide shallow oval tray during planting: seven elm root balls placed in unequal triangles, the largest a third of the way from the left and towards the front, more empty space in front. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-155 · Floresta recém-montada · 4:5

Arquivo: `IMG-155.jpg` · Onde entra: Floresta de olmo-chinês, etapa 5 (Montagem da floresta).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. Front view of the newly planted Chinese elm forest in a wide shallow unglazed oval tray: the tallest thickest tree slightly left of centre and forward, smaller trees behind and to the sides, no trunk hiding another, ground covered with fresh moss. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-156 · Poda de dentro para fora · 4:5

Arquivo: `IMG-156.jpg` · Onde entra: Floresta de olmo-chinês, etapa 6 (Poda de dentro para fora).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in summer, inner branches removed so the trunks show clearly, outer branches defining a single asymmetric triangular outline for the group, small dense green leaves. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-157 · Silhueta de inverno · 4:5

Arquivo: `IMG-157.jpg` · Onde entra: Floresta de olmo-chinês, etapa 7 (A silhueta de inverno).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same forest in winter, leafless, showing the fine twig structure of all seven trees against the pale background, a light frost on the moss, the tray placed against a plain wall. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```

### IMG-158 · Forma inicial · 4:5

Arquivo: `IMG-158.jpg` · Onde entra: Floresta de olmo-chinês, etapa 8 (Primeiro transplante da floresta).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The trees: Chinese elm (Ulmus parvifolia) with tiny serrated glossy leaves and fine twigs, grey-brown bark; seven slender trunks of different heights and thicknesses, always in the same arrangement once planted. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same Chinese elm forest five years after the cuttings, in spring: fresh light-green leaves, trunks a little thicker, one rear tree visibly younger than the others (the replacement), the whole group reading as a small grove in the oval tray. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. Portrait 4:5 aspect ratio.
```
