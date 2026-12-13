# Edição das fotos das revistas (Nano Banana)

Padrão para tratar os recortes das demonstrações (`/projetos/`, "Passo a passo das revistas") antes de irem ao site.
Cada foto vai ao Nano Banana com o **prompt-padrão** (igual para todas) e a **linha da foto** (o que muda de uma
para outra). Os prompts ficam em inglês, como os outros do projeto ([prompts-de-imagem.md](prompts-de-imagem.md)).

**O ponto que não pode falhar:** são fotos documentais de uma demonstração real. O site ensina pelo que elas mostram.
Um galho, um arame ou um jin que o modelo inventar, apagar ou mudar de lugar ensina errado. Por isso o prompt proíbe
mexer no assunto, e toda saída passa pela conferência no fim desta página.

## O padrão

| Item           | Padrão                                                                                                                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Proporção      | **1:1** em todas. A grade do site tem 3 colunas, e foto quadrada deixa as fileiras alinhadas. Exceção: quando não dá para fechar o quadrado sem cortar o assunto nem inventar cena (ver "Detalhe" abaixo), fica a proporção original. |
| Tamanho        | Pelo menos **1000 px** no lado menor (o site publica com 1000 px). Mais que isso não melhora a página e aumenta o risco de o modelo inventar detalhe.                                                                                 |
| Fundo          | Fundo liso de estúdio, cinza-claro quente, **`#E9E7E1`**, iluminação uniforme, sem degradê. Fica só a sombra natural do vaso e da mesa. Em cena de oficina (mãos, ferramentas, gente), o fundo real fica; só se corrige a cor.        |
| Árvore inteira | Tronco centralizado na largura; árvore com cerca de 80% da largura (ou 75% da altura, o que limitar antes); base do vaso a cerca de 85% da altura. Mesinha de exposição fica como no original, sem completar partes que não aparecem. |
| Pares          | Antes e depois do mesmo ângulo saem com o **mesmo enquadramento, escala, fundo e luz**. O site passa de um para o outro pelas setas, e qualquer diferença de enquadramento salta aos olhos.                                           |
| Cor            | Tirar a retícula da impressão (moiré), o amarelado do papel e a sombra da dobra da revista. Verdes e cascas naturais, sem saturar. Foto em preto e branco continua em preto e branco.                                                 |
| Texto          | Nenhuma letra na imagem: nem legenda, nem número de página, nem logotipo, nem pedaço de foto vizinha ou borda de papel. Setas e números impressos saem ou ficam conforme a linha da foto.                                             |
| Rostos         | Ficam como estão, sem embelezar nem mudar.                                                                                                                                                                                            |
| Desenhos       | Traço e proporções iguais aos da revista, sobre o mesmo fundo `#E9E7E1`. Sem redesenhar nem acrescentar detalhe.                                                                                                                      |

## Prompt-padrão (copie igual, toda vez)

```text
Restore and standardize this photo, cropped from a printed bonsai magazine, for a website gallery. It documents a real bonsai demonstration: fidelity to the subject comes first.

FIDELITY (most important):
- Do not add, remove, move, reshape or "improve" anything in the subject: trunk, branches, foliage pads, needles, leaves, wire, raffia, jin, shari, bark, pot, display stand, tools, hands or people. Every branch and wire stays exactly where it is.
- Faces stay exactly as they are. Do not beautify or change anyone.
- A black-and-white photo stays black-and-white. Do not colorize.
- Do not invent scenery. Only plain studio backdrop may be extended.

CLEAN-UP:
- Remove the printing halftone/moiré, paper texture, dust, scratches and the yellow cast of aged paper. Remove the shadow or distortion of the magazine's center fold.
- Remove every letter, number, caption, page number and logo, any fragment of a neighboring photo, and paper edges or page borders.
- Correct white balance to neutral. Keep natural colors: real foliage greens, real bark tones, white deadwood. No added saturation, no HDR look, no sharpening halos, no smoothing that turns foliage into mush.

STANDARD:
- Square 1:1 image, at least 1000 px on each side.
- Plain studio backdrop: flat, evenly lit, light warm gray #E9E7E1, no gradient, no vignette. Keep only the natural soft shadow of the pot and stand.
- Whole tree: trunk centered horizontally, tree about 80% of the image width (or 75% of the height, whichever limits first), bottom of the pot at about 85% of the image height. Keep the display stand as in the original; do not complete parts of it that the original does not show.
- Straighten: pot rim and stand top level, verticals vertical.
- Detail or workshop scene: crop to a square around the action. Keep the real background, only correct its color. If a square crop would cut the subject, keep the original proportions instead.

OUTPUT: a single photo, no text, no frame, no border, no watermark.
```

## Linha da foto (preencha e cole depois do prompt)

```text
Photo type: [whole tree | detail | workshop scene | drawing].
Printed arrows and numbers: [remove | keep].
Pair: [none | match exactly the framing, scale, backdrop and light of the attached reference image].
Note: [o que a coluna "mostra" do INDICE diz desta foto, se houver algo a limpar, em inglês curto].
```

Exemplo, para o "depois" de um par:

```text
Photo type: whole tree.
Printed arrows and numbers: remove.
Pair: match exactly the framing, scale, backdrop and light of the attached reference image.
Note: a corner of the neighboring photo's table shows at the top left; remove it.
```

Em par, edite primeiro o "antes" e mande a versão editada dele **junto** com o "depois", como imagem de referência.

## Como fazer, foto a foto

1. Abra o original em `_acervo/fotos-revistas/<projeto>/originais/` e veja no `INDICE.md` o que ele mostra.
2. Mande ao Nano Banana: a foto, o prompt-padrão e a linha da foto (e, em par, o "antes" já editado).
3. Confira a saída com o original lado a lado (lista abaixo). Se algo mudou no assunto, gere de novo ou fique com o
   original.
4. Salve em `_acervo/fotos-revistas/<projeto>/editadas/` com **o mesmo nome** do original (a extensão pode mudar).
5. Quando terminar um lote, rode `publicar` (comando no `LEIA-ME.md` da pasta) e me avise: eu confiro no site e faço o
   commit. Foto marcada `so_editada` (como a 04 do Kimura) só entra na página depois disso.

## Conferência da saída

- Mesmo número de galhos principais, nos mesmos lugares; mesmas almofadas de folhagem.
- Arame e ráfia onde estavam, sem fios a mais ou a menos.
- Jin, shari e madeira morta com a mesma forma.
- Mesmo vaso (forma, cor, pés) e mesma mesinha.
- Mãos, ferramentas e pessoas iguais ao original.
- Nenhuma letra, número ou marca d'água; fundo na cor do padrão.
- Em par: os dois com o mesmo enquadramento (passe de um para o outro no visualizador de imagens).
- Foto pequena no original (menos de 500 px no lado menor): ampliar duas a quatro vezes é onde o modelo mais inventa
  textura de casca, acículas e raminhos. E é a maioria: no Kimura, 42 dos 54 originais. Confira de perto, com zoom; se
  inventou, fique com o original, que no site sai menor mas certo.
