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

**Já no site** (em 2026-12-03), e por isso fora deste arquivo: as três ilustrações das categorias e 71 das 73 pranchas de espécie. Os prompts usados estão no histórico do git; as versões alternativas e as descartadas ficam no acervo.

As espécies estão agrupadas pelas categorias da lista de espécies. Para mudar a categoria de uma espécie, edite o
campo `foliage` da ficha nos três idiomas.

---

## Árvores decíduas (falta 1)

### Zelkova · _Zelkova serrata_

Arquivo: `zelkova.jpg` · Mostra: Japanese zelkova (Zelkova serrata)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Japanese zelkova (Zelkova serrata) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with alternate oval leaves with sharp regular teeth and a pointed tip, some turning orange and russet. In the middle, tiny pale green flowers clustered in the leaf axils of a young shoot. On the right, small hard, irregular, green-brown nutlets sitting directly in the leaf axils, with no stalk. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```

---

## Pinheiros e coníferas (falta 1)

### Metassequoia · _Metasequoia glyptostroboides_

Arquivo: `dawn-redwood.jpg` · Mostra: dawn redwood (Metasequoia glyptostroboides)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of dawn redwood (Metasequoia glyptostroboides) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a soft feathery shoot of flat bright green needles in opposite pairs, arranged in two rows like a comb. In the middle, a hanging spray of small round male pollen cones. On the right, small round brown seed cones on long stalks, with opposite pairs of scales. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless: do not write the species name, a title, captions, labels, numbers or any sentence from this description anywhere on the picture; the paper around and below the studies stays blank. Landscape 3:2 aspect ratio.
```
