# Prompts de imagem: folha, flor e fruto

Uma prancha por espécie, para a seção "Folha, flor e fruto" da ficha (nas coníferas, "Folhagem e cones"). O arquivo só
guarda as pranchas que faltam: quando a imagem entra no site, o bloco sai daqui. Cada bloco já está completo: copie e
cole no Nano Banana como está.

**Como entregar:** salve com o nome indicado em "Arquivo" em `src/assets/botany/`. A prancha aparece sozinha no fim da
ficha, nos três idiomas, assim que o arquivo existir. Se preferir, deixe em Downloads e me avise, que eu renomeio.

**Regras da prancha:**

- Proporção 3:2, três estudos lado a lado na mesma ordem em todas as espécies: à esquerda o ramo com folhas, no centro
  a flor, à direita o fruto. Nas coníferas: ramo com a folhagem, cone masculino (de pólen) e cone feminino, ou o fruto
  nas que não formam pinha (teixo, podocarpo, junípero). A legenda vem do site, em cada idioma.
- Mesmo estilo dos retratos (aquarela e nanquim sobre o papel #F6F2EA), sem vaso, sem árvore inteira, sem mão.
- Flores e frutos pequenos aparecem ampliados; a prancha é para reconhecer a forma, não para medir.
- Nas fichas que tratam de várias espécies do gênero, a prancha mostra a mesma espécie do retrato ou a mais usada em
  bonsai, indicada no título de cada bloco.
- Texto não é permitido: nem título, nem nome científico, nem legenda embaixo dos estudos. No primeiro lote, 10 das 26
  pranchas vieram com o nome da espécie ou com trechos do próprio prompt escritos embaixo dos desenhos e foram
  descartadas. Por isso todo prompt termina com a frase "The image is completely wordless…"; não a apague. Os rótulos também vinham do próprio prompt: ele dizia "Left, the leaves: … Centre, the flower: … Right, the fruit:", e o modelo copiava "LEAVES / FLOWER / FRUIT" embaixo dos estudos (aconteceu com o ginkgo). Agora os estudos são descritos só pela posição ("On the left, …") e uma frase pede o papel vazio embaixo de cada estudo. A primeira versão dessa frase listava as palavras proibidas ("leaves", "flower", "cone"…), e a metassequoia veio justamente com "leaves / flower / cone" escrito: citar a palavra, mesmo para proibir, faz o modelo escrevê-la. Pelo mesmo motivo saiu "Flowers and fruits shown enlarged", que virou "Enlarged view: tiny flowers" embaixo da zelkova. Não cite no prompt nenhuma palavra que não deva aparecer na imagem. Se vier
  qualquer letra, número, seta ou moldura, gere de novo.

**Já no site** (em 2026-12-03), e por isso fora deste arquivo: as três ilustrações das categorias e 71 das 73 pranchas de espécie. Dez delas vão ser refeitas: cipreste, hinoki, os três ficus, ligustro e sageretia ficaram parecidas demais umas com as outras, e os três pinheiros precisam mostrar quantas agulhas saem de cada feixe: os prompts novos estão aqui, marcados com **Refazer**, e a versão atual fica no site até chegar a nova. Os prompts usados estão no histórico do git; as versões alternativas e as descartadas ficam no acervo.

As espécies estão agrupadas pelas categorias da lista de espécies. Para mudar a categoria de uma espécie, edite o
campo `foliage` da ficha nos três idiomas.

---

## Árvores decíduas

### Zelkova · _Zelkova serrata_

Arquivo: `zelkova.jpg` · Mostra: Japanese zelkova (Zelkova serrata)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Japanese zelkova (Zelkova serrata) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with alternate oval leaves with sharp regular teeth and a pointed tip, some turning orange and russet. In the middle, tiny pale green flowers clustered in the leaf axils of a young shoot. On the right, small hard, irregular, green-brown nutlets sitting directly in the leaf axils, with no stalk. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

---

## Perenes de folhas largas

### Laurel-da-índia (ficus) · _Ficus microcarpa_

Arquivo: `ficus-microcarpa.jpg` · Mostra: Chinese banyan (Ficus microcarpa)

**Refazer:** os três ficus saíram com o mesmo figo cortado no meio. O prompt agora dá a cada um um figo de tamanho e cor próprios (aqui, do tamanho de uma ervilha e roxo-escuro) e folhas bem diferentes (aqui, pequenas, grossas e arredondadas, com raízes aéreas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Chinese banyan (Ficus microcarpa) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a short shoot with small, very thick, glossy dark green leaves, broad and rounded at the tip like a spoon, each only about the length of a thumb, with several thin brown aerial roots hanging from the stem below the leaves. In the middle, a tiny fig the size of a pea with dark purple skin, cut in half to show the cream-coloured flowers lining the inside (the flowers of a fig are hidden inside it); this fig is drawn small. On the right, pea-sized figs with no stalk sitting in pairs in the leaf axils, from green to pink to dark purple-black. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Figueira-branca · _Ficus guaranitica_

Arquivo: `ficus-guaranitica.jpg` · Mostra: white fig (Ficus guaranitica)

**Refazer:** os três ficus saíram com o mesmo figo cortado no meio. O prompt agora dá a cada um um figo de tamanho e cor próprios (aqui, do tamanho de uma cereja, verde com pintas brancas) e folhas bem diferentes (aqui, grandes e compridas, com a nervura central clara).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of white fig (Ficus guaranitica) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a shoot with large, long elliptic leaves, mid green and only slightly glossy, with a bold pale yellow-white midrib and pale side veins running in parallel towards the edge, each leaf two or three times longer than a thumb. In the middle, a round green fig the size of a cherry, its green skin dotted with small white spots, cut in half to show the cream-coloured flowers lining the inside (the flowers of a fig are hidden inside it). On the right, round green figs dotted with white spots, on short stalks, in pairs in the leaf axils, staying green and never ripening dark. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Ficus-benjamina · _Ficus benjamina_

Arquivo: `weeping-fig.jpg` · Mostra: weeping fig (Ficus benjamina)

**Refazer:** os três ficus saíram com o mesmo figo cortado no meio. O prompt agora dá a cada um um figo de tamanho e cor próprios (aqui, pequeno e vermelho-alaranjado) e folhas bem diferentes (aqui, finas, pendentes, com a ponta comprida).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of weeping fig (Ficus benjamina) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a long arching twig hanging downward, with thin, glossy, slightly wavy-edged oval leaves that narrow into a long slender drip tip, all leaves pointing down. In the middle, a small fig the size of a pea with orange-red skin, cut in half to show the cream-coloured flowers lining the inside (the flowers of a fig are hidden inside it). On the right, small figs in pairs in the leaf axils, ripening from yellow to orange to deep red, never purple. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Ligustro · _Ligustrum sinense_

Arquivo: `privet.jpg` · Mostra: Chinese privet (Ligustrum sinense)

**Refazer:** o ligustro e a sageretia saíram quase iguais (cacho de flores brancas e bolinhas azul-escuras). O prompt agora pede o cacho de flores grande e em cone, como o de um lilás, e as frutas num cacho pesado, como de uva.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Chinese privet (Ligustrum sinense) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a shoot with opposite, smooth-edged, matte light green elliptic leaves, each about the length of a thumb, with no teeth, no thorns and no red tint. In the middle, a large, dense, cone-shaped cluster of tiny pure white four-petalled flowers with protruding stamens, like a small lilac bloom, at the end of the shoot. On the right, a heavy hanging bunch of many oval matte blue-black berries with a dusty bloom, packed tightly like a small bunch of grapes. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Sageretia · _Sageretia thea_

Arquivo: `sageretia.jpg` · Mostra: sageretia (Sageretia thea)

**Refazer:** a sageretia e o ligustro saíram quase iguais (cacho de flores brancas e bolinhas azul-escuras). O prompt agora pede folhas minúsculas com a ponta da brotação vermelha e um espinho, flores espaçadas em espigas finas e frutinhas soltas, nunca em cacho.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of sageretia (Sageretia thea) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a thin zigzag twig with tiny glossy dark green oval leaves, finely toothed, each about the size of a fingernail, set in near-opposite pairs; the newest leaves at the tip are bronze-red and the twig ends in a sharp thorn. In the middle, long, very slender, sparse spikes of minute greenish-cream flowers spaced out along a thin stalk, nothing like a dense round cluster. On the right, a thin twig with a few small round glossy dark purple fruits scattered along it one by one, never in a bunch. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

---

## Pinheiros e coníferas

### Cipreste · _Cupressus spp._

Arquivo: `cypress.jpg` · Mostra: Italian cypress (Cupressus sempervirens)

**Refazer:** as folhagens do cipreste, do hinoki e do junípero saíram quase iguais. O prompt agora descreve a do cipreste como ramos redondos, em cordão, apontando para todos os lados, e os cones grandes como nozes.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Italian cypress (Cupressus sempervirens) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, an upright, bushy spray of Italian cypress foliage: the twigs are thin, round and cord-like, covered in tiny dark green scales pressed tightly against them, and they point in every direction like a small bottle brush; nothing in it is flat. In the middle, tiny yellow-green male pollen cones at the tips of those cord-like twigs. On the right, two large round woody seed cones, as big as walnuts and grey-brown, each made of about ten shield-shaped scales with a small central point, cracked open along the seams. The foliage is dark, dense and three-dimensional, never a flat fern-like spray. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Hinoki · _Chamaecyparis obtusa_

Arquivo: `hinoki.jpg` · Mostra: hinoki cypress (Chamaecyparis obtusa)

**Refazer:** as folhagens do hinoki, do cipreste e do junípero saíram quase iguais. O prompt agora pede a folhagem achatada como uma samambaia prensada, com o verso à mostra e as marcas brancas em Y bem visíveis, e os cones pequenos como ervilhas.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of hinoki cypress (Chamaecyparis obtusa) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, two sprays of hinoki foliage drawn flat, every twig lying in one plane like a pressed fern frond or a piece of coral, made of soft bright green rounded scales; the second spray is turned over and its underside shows bold, clearly visible white Y-shaped marks on every scale. In the middle, one small flat spray with tiny dark red male pollen cones at the very tips. On the right, three small round seed cones the size of peas, orange-brown, clustered at a twig tip, each made of eight to ten shield-shaped scales. The foliage is flat and fan-shaped, never bushy or rounded like a bottle brush. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Pinheiro-negro · _Pinus thunbergii_

Arquivo: `black-pine.jpg` · Mostra: Japanese black pine (Pinus thunbergii)

**Refazer:** os três pinheiros saíram parecidos, e o que separa um do outro é o número de agulhas em cada feixe. O prompt agora pede, ao lado do ramo, um feixe solto e ampliado com as agulhas abertas para contar: no pinheiro-negro são duas, duras e escuras.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Japanese black pine (Pinus thunbergii) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The cones are drawn larger than life so their shape is easy to see. On the left, a stout twig of Japanese black pine with stiff, straight, sharp, dark green needles about the length of a hand, growing in pairs, and a thick silvery-white candle bud at the tip; next to the twig, one single bundle pulled off and drawn enlarged, its two needles spread slightly apart in a narrow V so it is plain there are exactly two, joined at the base by a short brown papery sheath. In the middle, a cluster of small cylindrical yellow male pollen cones around the base of a new candle. On the right, a mature egg-shaped brown seed cone about the size of a hen's egg with open woody scales, and a small young red female conelet at a shoot tip. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Pinheiro-branco-japonês · _Pinus parviflora_

Arquivo: `japanese-white-pine.jpg` · Mostra: Japanese white pine (Pinus parviflora)

**Refazer:** os três pinheiros saíram parecidos, e o que separa um do outro é o número de agulhas em cada feixe. O prompt agora pede, ao lado do ramo, um feixe solto e ampliado com as agulhas abertas para contar: no pinheiro-branco são cinco, curtas, macias e azuladas.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Japanese white pine (Pinus parviflora) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The cones are drawn larger than life so their shape is easy to see. On the left, a twig of Japanese white pine with dense tufts of short, soft, slightly twisted blue-green needles, each no longer than a finger, crowded at the shoot tips, with fine white lines on their inner side that give the foliage a silvery look; next to the twig, one single bundle pulled off and drawn enlarged, its five needles fanned out like the fingers of an open hand so it is plain there are exactly five, joined at the base. In the middle, a cluster of small oval reddish-yellow male pollen cones at the base of a new shoot. On the right, a short, almost round seed cone with few, thick, broad scales spread wide open, rounded at the tips, much shorter and wider than a black pine cone. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Pínus · _Pinus elliottii_

Arquivo: `slash-pine.jpg` · Mostra: slash pine (Pinus elliottii)

**Refazer:** os três pinheiros saíram parecidos, e o que separa um do outro é o número de agulhas em cada feixe. O prompt agora pede, ao lado do ramo, dois feixes soltos e ampliados com as agulhas abertas para contar: no pínus vêm em feixes de duas e de três, muito compridas.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of slash pine (Pinus elliottii) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The cones are drawn larger than life so their shape is easy to see. On the left, a twig of slash pine with very long, glossy, dark green needles, each as long as a forearm, gently drooping in a loose brush at the shoot tip; next to the twig, two single bundles pulled off and drawn enlarged, one with its three needles fanned apart so it is plain there are exactly three, the other with exactly two, each joined at the base by a long brown papery sheath. In the middle, a cluster of long, slender purplish-brown male pollen cones. On the right, a long, glossy reddish-brown seed cone, narrow and tapering, about twice as long as it is wide, with a small sharp prickle on each scale. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

### Metassequoia · _Metasequoia glyptostroboides_

Arquivo: `dawn-redwood.jpg` · Mostra: dawn redwood (Metasequoia glyptostroboides)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of dawn redwood (Metasequoia glyptostroboides) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a soft feathery shoot of flat bright green needles in opposite pairs, arranged in two rows like a comb. In the middle, a hanging spray of small round male pollen cones. On the right, small round brown seed cones on long stalks, with opposite pairs of scales. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```
