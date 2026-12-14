# Edição das fotos das revistas (Nano Banana)

Padrão para tratar os recortes das demonstrações (`/projetos/`, "Passo a passo das revistas") antes de irem ao site.
O trabalho tem duas partes:

1. **O Nano Banana restaura:** amplia, limpa a impressão e deixa liso o fundo de estúdio, **na proporção original da
   foto**. Cada foto vai com o **prompt-padrão** (igual para todas) e a **linha da foto**. Os prompts ficam em inglês,
   como os outros do projeto ([prompts-de-imagem.md](prompts-de-imagem.md)).
2. **A ferramenta endireita e enquadra:** `publicar` gira a foto pelo ângulo medido (campo `girar`), cortando as
   quinas, e deixa quadradas as fotos de árvore inteira e os desenhos, completando com a cor do fundo. É conta, não IA:
   nada é inventado. Detalhe e cena ficam na proporção própria.

A divisão veio do teste com o Kimura: forçado ao quadrado, o modelo inventou galhos e chão que não existiam na foto
para preencher o espaço, e enquadrou a árvore inteira encostada nas bordas.

**O ponto que não pode falhar:** são fotos documentais de uma demonstração real. O site ensina pelo que elas mostram.
Um galho, um arame ou um jin que o modelo inventar, apagar ou mudar de lugar ensina errado. Por isso o prompt proíbe
mexer no assunto, e toda saída passa pela conferência no fim desta página.

## O padrão

| Item           | Padrão                                                                                                                                                                                                                                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Proporção      | O Nano Banana devolve na proporção do original, sem cortar nem estender. A ferramenta deixa **1:1** na publicação, para as fileiras da grade (3 colunas) ficarem alinhadas.                                                                                                                                          |
| Tamanho        | O Nano Banana devolve cerca de 1000 px; o site publica com até 1000 px. Ampliar mais não melhora a página e aumenta o risco de o modelo inventar detalhe.                                                                                                                                                            |
| Fundo          | Foto de estúdio (árvore inteira): fundo liso, o mesmo creme-claro de papel das ilustrações do site, **`#F6F2EA`**, iluminação uniforme, sem degradê; fica só a sombra natural do vaso e da mesa. Cena de oficina e detalhe: o fundo real fica; só se corrige a cor.                                                  |
| Árvore inteira | O Nano Banana abre margem de fundo dos lados e em cima (a árvore, centralizada, ocupa cerca de 75% da largura) e mantém a borda de baixo. A ferramenta depois completa o quadrado com a cor do fundo.                                                                                                                |
| Detalhe e cena | O fundo real fica (não vira creme liso) e a foto sai na proporção própria, sem faixas: numa foto que vai até a borda, fundo trocado ou faixa acrescentada deixam a cena com cara de recorte colado (foi o que aconteceu com a 04 do Kimura).                                                                         |
| Pares          | Antes e depois do mesmo ângulo passam pela mesma conta, então saem com o mesmo enquadramento quando os originais têm o mesmo tamanho.                                                                                                                                                                                |
| Cor            | Tirar a retícula da impressão (moiré), o amarelado do papel e a sombra da dobra da revista. Verdes e cascas naturais, sem saturar. Foto em preto e branco continua em preto e branco.                                                                                                                                |
| Texto          | Nenhuma letra da revista na imagem: nem legenda, nem número de página, nem logotipo, nem pedaço de foto vizinha ou borda de papel. Texto em japonês pode ficar: o da cena (no vaso, numa placa, num rolo) e os rótulos do artigo japonês original. Setas e números impressos saem ou ficam conforme a linha da foto. |
| Rostos         | Ficam como estão, sem embelezar nem mudar.                                                                                                                                                                                                                                                                           |
| Desenhos       | Traço e proporções iguais aos da revista, sobre o mesmo fundo `#F6F2EA`. Sem redesenhar nem acrescentar detalhe.                                                                                                                                                                                                     |

## Prompt-padrão (copie igual, toda vez)

No Nano Banana, deixe a **proporção sem escolher** (o padrão), para ele seguir a do original.

```text
Restore this photo, cropped from a printed bonsai magazine, for a website gallery. It documents a real bonsai demonstration: fidelity to the subject comes first.

FIDELITY (most important):
- Do not add, remove, move, reshape or "improve" anything in the subject: trunk, branches, foliage pads, needles, leaves, wire, raffia, jin, shari, bark, pot, display stand, tools, hands or people. Every branch and wire stays exactly where it is.
- Faces stay exactly as they are. Do not beautify or change anyone.
- A black-and-white photo stays black-and-white. Do not colorize.
- Keep the original framing and proportions exactly: do not crop, zoom, extend or recompose the picture, and do not invent anything beyond its edges.

CLEAN-UP:
- Remove the printing halftone/moiré, paper texture, dust, scratches and the yellow cast of aged paper. Remove the shadow or distortion of the magazine's center fold.
- Remove every letter, number, caption, page number and logo, any fragment of a neighboring photo, and paper edges or page borders; fill those spots with the surrounding background only.
- Exception: any Japanese text stays exactly as it is (characters on a pot, a tag, a sign or a scroll, and Japanese labels or handwriting in a drawing).
- Correct white balance to neutral. Keep natural colors: real foliage greens, real bark tones, white deadwood. No added saturation, no HDR look, no sharpening halos, no smoothing that turns foliage into mush.
- Make it sharp and clean at about 1000 px on the longest side, restoring only detail that is really in the photo.

BACKDROP:
- If the photo was taken against a plain studio backdrop, make the backdrop flat, evenly lit, warm off-white paper tone #F6F2EA, with no gradient and no vignette, keeping only the natural soft shadow of the pot and stand.
- If the background is a real scene (workshop, garden, people), keep it as it is and only correct its color.

OUTPUT: a single photo, no text, no frame, no border, no watermark.
```

## Linha da foto (preencha e cole depois do prompt)

```text
Photo type: [whole tree on a studio backdrop | detail | workshop scene | drawing].
Printed arrows and numbers: [remove | keep].
Note: [o que a coluna "mostra" do INDICE diz desta foto, se houver algo a limpar, em inglês curto].
```

Na foto de árvore inteira, a linha leva também o fundo e a margem:

```text
Photo type: whole tree on a studio backdrop.
Printed arrows and numbers: remove.
Backdrop: one flat, even #F6F2EA (very light warm cream, not gray) from corner to corner, with no gradient, no vignette and no darker corners.
Margins (exception to keeping the framing): extend the canvas with that same backdrop on the left, on the right and above the crown, so the tree, centered, takes up only about 75% of the image width, with clear empty space above it. Keep the bottom edge where it is. Only plain backdrop is added: do not redraw, reshape, move or add any branch or foliage.
Note: none.
```

Na cena (pessoa trabalhando, foto ao ar livre), a linha manda manter o fundo real, mesmo que seja de estúdio: trocado
por creme liso, a cena fica com cara de recorte colado (foi o que aconteceu com a 04 do Kimura):

```text
Photo type: workshop scene.
Printed arrows and numbers: remove.
Backdrop: keep the real background exactly as it is, with its natural tone and light falloff; only fix the faded color. Do not replace it with a flat color.
Note: none.
```

Se o fundo da árvore inteira vier acinzentado ou com cantos escuros, peça na mesma conversa:

```text
Good. Now only fix the backdrop: make it one flat, even #F6F2EA (very light warm cream, not gray) from corner to corner, with no gradient and no darker corners. Keep the tree, pot, stand, framing and size exactly as they are.
```

Exemplo com nota:

```text
Photo type: whole tree on a studio backdrop.
Printed arrows and numbers: remove.
Note: a corner of the neighboring photo's table shows at the top left, and part of a caption at the bottom left; remove both.
```

## Como fazer, foto a foto

1. Abra o original em `_acervo/fotos-revistas/<projeto>/originais/` e veja no `INDICE.md` o que ele mostra.
2. Mande ao Nano Banana, numa conversa nova: a foto, o prompt-padrão e a linha da foto.
3. Confira a saída com o original lado a lado (lista abaixo). Se algo mudou no assunto, gere de novo ou fique com o
   original.
4. Salve em `_acervo/fotos-revistas/<projeto>/editadas/` com **o mesmo nome** do original (a extensão pode mudar).
5. Marque no `recortes.yaml` o `tipo` de cada foto (`arvore`, `detalhe`, `cena` ou `desenho`): é o que diz à
   ferramenta como enquadrar. Se a mesa ou a boca do vaso estiverem tortas, marque também `girar` (graus, positivo =
   anti-horário), medido nas duas pontas de uma borda reta (topo da mesa, boca do vaso).
6. Quando terminar um lote, rode `publicar` (comando no `LEIA-ME.md` da pasta) e me avise: eu confiro no site e faço o
   commit. Foto marcada `so_editada` (como a 04 do Kimura) só entra na página depois disso.

## Conferência da saída

- Mesmo enquadramento do original: nada cortado; nas fotos de árvore inteira, só fundo liso acrescentado dos lados e em cima.
- Mesmo número de galhos principais, nos mesmos lugares; mesmas almofadas de folhagem.
- Arame e ráfia onde estavam, sem fios a mais ou a menos.
- Jin, shari e madeira morta com a mesma forma.
- Mesmo vaso (forma, cor, pés) e mesma mesinha.
- Mãos, ferramentas e pessoas iguais ao original.
- Nenhuma letra da revista, número ou marca d'água (texto em japonês pode ficar); fundo de estúdio na cor do padrão.
- Foto pequena no original (menos de 500 px no lado menor): ampliar duas a quatro vezes é onde o modelo mais inventa
  textura de casca, acículas e raminhos. E é a maioria: no Kimura, 42 dos 54 originais. Confira de perto, com zoom; se
  inventou, fique com o original, que no site sai menor mas certo.

## Papel padrão e ilustrações (2026-12-14)

- Fotos e ilustrações novas usam o papel `#F6F2EA`. As 9 árvores do Kimura ficaram em ≈`#F3EFE4` e não foram refeitas.
- Ilustrações (`tipo: desenho`): redesenhar em **aquarela e nanquim** sobre o papel, sem cortar nas bordas e sem inclinar; todas as setas saem (decisão do dono em 2026-12-14; as do Kato 55, 56, 60, 61 e 70 foram refeitas sem elas). Em desenho não use `tipo: desenho`: a ferramenta completaria com a cor de fundo fixa e criaria faixas; corte a margem que sobra e endireite pela linha da mesa ou da terra. Se a cor original é amarela (hastes, placa), pedir que continue amarela.
- Todo texto tirado da ilustração aparece na página: campo `labels` da foto no MDX (PT/EN/ES), mostrado na legenda.
- Fotos: o mesmo prompt de antes, com o fundo limpo no papel; escolher `arvore`, `detalhe` ou `cena` pelo tipo.
