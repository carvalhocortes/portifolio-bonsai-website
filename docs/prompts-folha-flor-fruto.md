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

**Já no site** (em 2026-12-03), e por isso fora deste arquivo: as três ilustrações das categorias e as 73 pranchas de espécie. Só a da benjamina vai ser refeita: a versão atual fica no site até chegar a nova, e o prompt está em [`prompts-melhorias.md`](prompts-melhorias.md#4-refações-de-imagens-existentes-fora-da-trilha) (seção 4), junto com as outras refações. Novas pranchas entram aqui no mesmo formato. Os prompts usados estão no histórico do git; as versões alternativas e as descartadas ficam no acervo.

As espécies estão agrupadas pelas categorias da lista de espécies. Para mudar a categoria de uma espécie, edite o
campo `foliage` da ficha nos três idiomas.
