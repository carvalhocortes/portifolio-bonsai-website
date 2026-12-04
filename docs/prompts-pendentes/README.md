# Prompts pendentes (fragmentos por frente)

Pasta temporária do plano de melhorias ([`docs/plano-melhorias.md`](../plano-melhorias.md)). Cada frente da Onda 1
escreve os prompts das imagens de que precisa num arquivo só seu, **`docs/prompts-pendentes/<frente>.md`** (`L1.md` …
`L9.md`, `D.md`, `E.md`, `I.md`), e não mexe no arquivo de outra frente nem em
[`docs/prompts-de-imagem.md`](../prompts-de-imagem.md). Na Onda 2 o orquestrador junta tudo num arquivo novo,
`docs/prompts-melhorias.md`, e apaga esta pasta.

## Como a imagem entra na lição antes de existir

No MDX, a imagem prevista entra com o id do prompt no lugar do arquivo:

```mdx
<Step pending="IMG-204" ratio="4:3" alt="Descrição da imagem final.">
  Texto do passo.
</Step>
<Figure pending="IMG-205" ratio="4:5" alt="…" caption="O que observar." />
<Compare good={{ pending: 'IMG-206', alt: '…' }} bad={{ pending: 'IMG-207', alt: '…' }} />
```

O site mostra um marcador discreto ("Ilustração em preparo") na proporção indicada. Quando o arquivo chegar em
`src/assets/generated/IMG-204.jpg`, troca-se `pending="IMG-204"` por `img={img204}` (ou `src={img204}` na
`<Figure>`) com o import no topo do MDX. `npm run images:pending` lista todos os ids pendentes, onde aparecem e se já
têm prompt. **Todo `pending` precisa de um bloco aqui** (o teste que confere isso liga na Onda 2).

## Formato de cada bloco

O mesmo de `docs/prompts-de-imagem.md`: o dono copia o bloco de código inteiro e cola no Nano Banana, então ele já
traz o prefixo de estilo, a descrição, a frase final e a proporção.

````md
### IMG-204 · L1 · Aramação, passo 3 de 6 (Ancore o arame) · 4:3

Arquivo: `IMG-204.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Step pending="IMG-204">`, passo 3 "Ancore o arame".
Sequência: quadros IMG-202 a IMG-207, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. <descrição da cena>. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture. Landscape 4:3 aspect ratio.
```
````

Regras do bloco:

- **Cabeçalho** começa com `### IMG-<número> ` (com o espaço depois do número: é o que o teste procura), seguido da
  frente, da lição e do passo, e termina com a proporção.
- **Arquivo**, **Onde entra** (arquivo da lição, componente e passo ou seção) e, se houver, **Sequência** ou
  **Refaz** (para imagem existente refeita: o id não muda e o arquivo novo substitui o antigo).
- **Prefixo de estilo** vigente, sem mudar uma vírgula:

  ```
  Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook.
  ```

- **Frase final**, sempre, antes da proporção (o modelo tende a escrever trechos do prompt na imagem):

  ```
  Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless: do not write a title, captions, labels, numbers or any sentence from this description anywhere on the picture.
  ```

- **Proporção** por extenso na última frase e igual ao `ratio` do MDX: `Landscape 4:3 aspect ratio.` (padrão do
  `<Step>`), `Portrait 4:5 aspect ratio.` (padrão da `<Figure>`), `Square 1:1 aspect ratio.` (padrão do
  `<Compare>`).
- Descrição em inglês, concreta: espécie e porte da árvore, o que as mãos e a ferramenta fazem, de que ângulo se vê,
  o que fica em primeiro plano. Uma ação por imagem.

### Quadros de passo a passo

- **Sem texto e sem número na imagem.** O número do passo vem do HTML (`<Steps>`); nada de setas, círculos, setas
  numeradas nem quadros dentro do quadro. Seta, ângulo e ponto de corte são diagrama SVG (`<Diagram>`), não imagem.
- **A mesma cena em todos os quadros:** repita em cada prompt a mesma descrição da árvore, do vaso, das mãos e da
  ferramenta ("Same tree, pot and hands as the other frames of this sequence"), mesmo ângulo de câmera e mesma luz.
  Indique no bloco que a sequência deve ser gerada na mesma conversa, em ordem, usando o quadro anterior como
  referência.
- **Certo × errado** (`<Compare>`): dois prompts separados, com a mesma árvore e o mesmo enquadramento, mudando só o
  detalhe comparado. Nada de "X" ou "✓" desenhado: o rótulo vem do site.

## Faixas de id por frente

| Frente | Ids                   | Lições                                                                             |
| ------ | --------------------- | ---------------------------------------------------------------------------------- |
| L1     | `IMG-200` a `IMG-219` | aramação, ferramentas e materiais                                                  |
| L2     | `IMG-220` a `IMG-239` | poda de manutenção, ramificação e desfolha, poda de formação                       |
| L3     | `IMG-240` a `IMG-259` | transplante, substrato, vasos                                                      |
| L4     | `IMG-260` a `IMG-279` | propagação, alporquia, enxertia                                                    |
| L5     | `IMG-280` a `IMG-299` | frente e desenho, viveiro, tronco e nebari, design, reestilização, estilos         |
| L6     | `IMG-300` a `IMG-319` | madeira morta, pinheiro-negro, juníperos                                           |
| L7     | `IMG-320` a `IMG-339` | rega, adubação, luz e local, pragas e doenças                                      |
| L8     | `IMG-340` a `IMG-359` | satsuki, floríferas e frutíferas, florestas e rochas                               |
| L9     | `IMG-360` a `IMG-379` | o que é bonsai, primeiros dias, espécie, compra, Hidaka, coleta, shohin, exposição |

- **Refazer imagem existente mantém o id** (ex.: `IMG-004`, `IMG-014`, `IMG-021`, `IMG-024`, `IMG-030`): o bloco usa o
  id antigo, com a linha **Refaz** dizendo o que estava errado.
- Retratos e pranchas de espécie (frente E) e refações da frente I seguem os nomes de arquivo de
  [`prompts-de-imagem.md`](../prompts-de-imagem.md) e [`prompts-folha-flor-fruto.md`](../prompts-folha-flor-fruto.md)
  (`species/<key>.jpg`, `botany/<key>.jpg`). Quem precisar de id `IMG-` fora da sua faixa pede no relatório.
