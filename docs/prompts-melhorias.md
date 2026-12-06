# Prompts de imagem da rodada de melhorias (Nano Banana)

Todas as imagens que faltam desde o [plano de melhorias](plano-melhorias.md). O site já mostra cada uma no lugar
certo, com o marcador "Ilustração em preparo" na proporção final. Os prompts das rodadas anteriores continuam em
[`prompts-de-imagem.md`](prompts-de-imagem.md) e [`prompts-folha-flor-fruto.md`](prompts-folha-flor-fruto.md).

## Como entregar cada imagem

1. Copie o bloco de código inteiro e cole no Nano Banana. Ele já traz o prefixo de estilo, a descrição, a frase final
   e a proporção. O nome do arquivo fica só na linha **Arquivo**, fora do prompt.
2. Confira a proporção pedida no título do bloco e na última frase do prompt: **4:3** nos quadros de passo a passo
   (`<Step>`), **4:5** nas figuras (`<Figure>`), **1:1** nos pares certo × errado (`<Compare>`) e nos retratos de
   espécie, **3:2** nas pranchas de folha, flor e fruto, **16:9** na imagem da página inicial.
3. Salve com o nome da linha **Arquivo** do bloco, em JPG:
   - `IMG-<número>.jpg` em `src/assets/generated/` (ilustrações das lições e refações com id `IMG-`);
   - `species/<key>.jpg` em `src/assets/species/` (retrato) e `botany/<key>.jpg` em `src/assets/botany/` (prancha).
4. Refação (linha **Refaz**): o arquivo novo substitui o antigo com o mesmo nome.
5. Imagem nova de lição: troque `pending="IMG-204"` por `img={img204}` no `<Step>` (ou `src={img204}` na
   `<Figure>`, `{ img: img204, … }` no `<Compare>`), com o import no topo do MDX, nos três idiomas.
   `npm run images:pending` lista o que ainda falta e avisa quando o arquivo já chegou.

**Sequências** (linha **Sequência** ou nota no começo da lição): gere os quadros na mesma conversa, em ordem, usando o
quadro anterior como referência, para manter a mesma árvore, o mesmo vaso, as mesmas mãos, o mesmo ângulo e a mesma
luz.

## Regras de todos os prompts

**Sem texto e sem número na imagem.** O número do passo vem do site; nada de título, legenda, rótulo, seta numerada,
círculo, "X" ou "✓" desenhado, nem quadro dentro do quadro. Ângulo, seta e ponto de corte são diagramas SVG da própria
lição, não imagem. Se o modelo escrever algo na imagem, gere de novo; na mesma conversa, costuma bastar pedir
"remove all writing from the picture and keep everything else identical".

O pedido de imagem sem escrita aparece duas vezes em cada prompt: no prefixo de estilo e, reforçado, na frase final. Não apague essas partes ao adaptar
um prompt.

**Arame contínuo.** Nas imagens de aramação, cada arame é um fio só, sem emenda, que dá para seguir da ancoragem
(no substrato ou em voltas no tronco) até a única ponta cortada no fim do galho. O modelo tende a desenhar pontas de
arame saindo do meio do tronco (o primeiro IMG-004 veio com cinco pontas), por isso todo prompt com arame enrolado diz
quantos arames há, onde fica cada ponta e que nenhuma ponta sai do meio do tronco ou do galho. Se vier ponta solta,
gere de novo.

**Uma pessoa só.** Bonsai se trabalha sozinho: as mãos que aparecem são de uma pessoa, vistas do ponto de vista
dela, uma esquerda e uma direita. O modelo tende a desenhar duas mãos direitas (aconteceu no IMG-004), por isso todo
prompt com mãos traz a frase "All the hands in the picture belong to one single person…". O arame que está sendo
enrolado já vem cortado no tamanho, com a ponta presa nos dedos, sem rabicho comprido pendurado.

**Proporção.** O menu do Gemini tem 1:1, 9:16, 3:4, 4:3 e 16:9. Nesses casos, escolha a proporção no menu; para 4:5
e 3:2, deixe o menu em Auto, porque a proporção pedida no fim do prompt basta.

Prefixo de estilo, igual em todos (não mude uma vírgula):

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook.
```

Frase final, antes da proporção:

```
Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper.
```

Cada bloco começa por `#### IMG-<número> ` (ou pelo nome do arquivo, nas espécies): é o que `npm run images:pending`
e os testes procuram. Todo `pending="IMG-…"` das lições precisa de um bloco aqui.

## Índice

**160 imagens a gerar.** As pragas e doenças da lição de pragas usam fotos reais (`src/data/photo-sets.yaml`), fora desta lista.

| Seção                                                                                                | Imagens |
| ---------------------------------------------------------------------------------------------------- | ------- |
| [1. Lições de prioridade 1](#1-lições-de-prioridade-1)                                               | 56      |
| &nbsp;&nbsp;Aramação                                                                                 | 5       |
| &nbsp;&nbsp;Poda de manutenção                                                                       | 6       |
| &nbsp;&nbsp;Transplante                                                                              | 6       |
| &nbsp;&nbsp;Enxertia                                                                                 | 8       |
| &nbsp;&nbsp;Propagação: semente e estaca                                                             | 7       |
| &nbsp;&nbsp;Alporquia                                                                                | 6       |
| &nbsp;&nbsp;Madeira morta                                                                            | 11      |
| &nbsp;&nbsp;Ramificação e desfolha                                                                   | 4       |
| &nbsp;&nbsp;Tronco e nebari                                                                          | 3       |
| [2. Demais lições, na ordem da trilha](#2-demais-lições-na-ordem-da-trilha)                          | 86      |
| &nbsp;&nbsp;Ganhei um bonsai                                                                         | 6       |
| &nbsp;&nbsp;Comprando um bonsai                                                                      | 2       |
| &nbsp;&nbsp;Ferramentas e materiais                                                                  | 2       |
| &nbsp;&nbsp;Luz e local                                                                              | 2       |
| &nbsp;&nbsp;Rega                                                                                     | 4       |
| &nbsp;&nbsp;Substrato                                                                                | 2       |
| &nbsp;&nbsp;Adubação                                                                                 | 2       |
| &nbsp;&nbsp;Frente e desenho                                                                         | 2       |
| &nbsp;&nbsp;Do viveiro ao pré-bonsai                                                                 | 2       |
| &nbsp;&nbsp;Poda de formação                                                                         | 8       |
| &nbsp;&nbsp;Estilos em detalhe                                                                       | 5       |
| &nbsp;&nbsp;Florestas e rochas                                                                       | 7       |
| &nbsp;&nbsp;Floríferas e frutíferas                                                                  | 5       |
| &nbsp;&nbsp;Vasos                                                                                    | 4       |
| &nbsp;&nbsp;Método Hidaka                                                                            | 2       |
| &nbsp;&nbsp;Reestilização                                                                            | 4       |
| &nbsp;&nbsp;Pinheiro-negro no Brasil                                                                 | 5       |
| &nbsp;&nbsp;Juníperos                                                                                | 5       |
| &nbsp;&nbsp;Satsuki                                                                                  | 6       |
| &nbsp;&nbsp;Coleta responsável                                                                       | 4       |
| &nbsp;&nbsp;Shohin e mame                                                                            | 4       |
| &nbsp;&nbsp;Exposição                                                                                | 2       |
| [3. Espécies novas: retrato e prancha](#3-espécies-novas-retrato-e-prancha)                          | 8       |
| [4. Refações de imagens existentes fora da trilha](#4-refações-de-imagens-existentes-fora-da-trilha) | 7       |
| [5. Guia de vasos](#5-guia-de-vasos)                                                                 | 3       |
| **Total a gerar**                                                                                    | **157** |

## 1. Lições de prioridade 1

Aramação, poda de manutenção, transplante, enxertia, propagação, alporquia, madeira morta, ramificação, tronco e nebari.

### Aramação · 5 imagens

Lição `aramacao` (trilha: Iniciante 12), nos três idiomas. Ids: `IMG-200`, `IMG-201`, `IMG-202`, `IMG-203`, `IMG-204`.

#### IMG-200 · L1 · Aramação, passo 4 de 10 (Ancore o tronco) · 4:3

Arquivo: `IMG-200.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Step pending="IMG-200">`, passo 4 "Ancore o tronco".
Sequência: quadros IMG-200 a IMG-203, mesma árvore, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem,
usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of the base of a young Chinese elm about 30 cm tall, trunk 2 cm thick, in a shallow brown rectangular training pot with granular soil, seen from slightly above and from the front. The fingers of the right hand push the straight end of a copper-coloured aluminium wire about 4 to 5 cm deep into the soil just behind the base of the trunk, entering at a diagonal toward the back of the pot; the rest of the wire, already cut to the length needed for the trunk, rises straight up beside the trunk, not yet coiled, and ends in a single cut tip in the air. The left hand steadies the trunk. No other tools in the frame. This is the only wire in the picture: one straight, unbroken length with one end in the soil and the other end above, in the air beside the trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-201 · L1 · Aramação, passo 5 de 10 (Enrole a cerca de 45°) · 4:3

Arquivo: `IMG-201.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Step pending="IMG-201">`, passo 5 "Enrole a cerca de 45°".
Sequência: quadros IMG-200 a IMG-203 (este é o 2º).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same tree, pot and hands as the other frames of this sequence: a young Chinese elm about 30 cm tall in a shallow brown rectangular training pot. The copper-coloured wire, anchored in the soil behind the trunk, now climbs the lower half of the trunk in three even spiral coils at about 45 degrees, evenly spaced and resting against the bark without biting in. The left thumb and index finger pinch the last finished coil against the trunk; the right hand pushes the next coil around the trunk at the same angle. Medium close-up, front view at the height of the hands. This is still the only wire on the tree: one continuous, unbroken strand that starts in the soil, follows the coils up the trunk without any gap, and ends in a short free piece, already cut to length, whose tip is held by the right hand; no other wire ends anywhere on the trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-202 · L1 · Aramação, passo 6 de 10 (Arame os galhos aos pares) · 4:3

Arquivo: `IMG-202.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Step pending="IMG-202">`, passo 6 "Arame os galhos aos pares".
Sequência: quadros IMG-200 a IMG-203 (este é o 3º).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same tree, pot and hands as the other frames of this sequence: a young Chinese elm about 30 cm tall in a shallow brown rectangular training pot, its trunk already wired with one thick copper-coloured wire whose single upper end finishes neatly at the top of the trunk. A single thinner copper-coloured wire is wired on two branches: it is coiled along a low branch on the left, then makes one and a half turns around the trunk, and continues coiled along a higher branch on the right side; the two branches are at clearly different heights, never directly opposite. The coils on both branches are even, at about 45 degrees, and do not cross the trunk wire. The right hand is finishing the coils on the upper branch, the left hand holds the trunk. Front view. There are exactly two wires on the tree, each one continuous and unbroken: the thick trunk wire, and the thinner branch wire, whose only two ends are at the tips of the two branches; no wire ends stick out from the middle of the trunk or of a branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-203 · L1 · Aramação, passo 9 de 10 (Dobre o arame, não o galho) · 4:3

Arquivo: `IMG-203.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Step pending="IMG-203">`, passo 9 "Dobre o arame, não o galho".
Sequência: quadros IMG-200 a IMG-203 (este é o 4º e último).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same tree, pot and hands as the other frames of this sequence: a young Chinese elm about 30 cm tall in a shallow brown rectangular training pot, trunk and branches wired with even copper-coloured coils. Close-up on the low left branch: both thumbs press gently on the inner, lower side of the branch close to the trunk while the fingers wrap over the outside, slowly bending the wired branch downward into a soft curve that starts near the trunk; one coil of wire lies right over the outer side of the bend. The branch tip stays slightly raised. Front view. Every wire on the tree is one continuous, unbroken strand that can be followed from its anchor to its single cut end at the tip of the wired part; no wire ends stick out from the middle of the trunk or of a branch, and there are no loose scraps of wire on the tree. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-204 · L1 · Aramação, "Quando e como tirar" (cortar o arame em pedaços) · 4:3

Arquivo: `IMG-204.jpg` (em `src/assets/generated/`)
Onde entra: `aramacao.mdx` (pt, en, es), `<Figure pending="IMG-204">`, seção "Quando e como tirar".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of a wired branch of a small Chinese elm bonsai whose copper-coloured wire has just started to press lightly on the bark. A pair of blunt-nosed bonsai wire cutters held in the right hand snips the wire coil by coil along the branch; short curled pieces of cut wire lie loose on the table below. The left hand supports the branch. The wire is being cut, not unwound. Side view at the height of the branch. The wire still on the branch is one continuous coil up to the point where it is being cut; the cut pieces fall away to the table, none of them stays hooked on the branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Poda de manutenção · 6 imagens

Lição `poda-de-manutencao` (trilha: Iniciante 10), nos três idiomas. Ids: `IMG-014`, `IMG-220`, `IMG-221`, `IMG-222`, `IMG-223`, `IMG-224`.

#### IMG-014 · L2 · Poda de manutenção, seção "Onde cortar" · 4:3

Arquivo: `IMG-014.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Figure pending="IMG-014">`, seção "Onde cortar".
Refaz: a versão atual mostra dois brotos opostos saindo de um ramo de folhas alternas e tem linha tracejada e moldura
de detalhe desenhadas na imagem. A nova mostra um só broto, saindo da gema certa, e nenhuma marca gráfica.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two cut twigs of Chinese elm (Ulmus parvifolia) lying side by side on the paper, each about 12 cm long, both with small serrated ALTERNATE leaves (one leaf per node, alternating left and right, never in pairs). Left twig: freshly cut at a slight angle just above a small leaf whose tiny axillary bud points outward to the right; the clean pale cut surface is visible. Right twig: the same twig a few weeks later, with exactly ONE new slender shoot with three or four small fresh light-green leaves growing out of that same bud, just below the old cut, heading outward to the right; the rest of the twig unchanged. No dashed lines, no arrows, no circles, no inset frame, no magnifying detail. No hands. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-220 · L2 · Poda de manutenção, passo 1 de 6 (Olhe a árvore de todos os lados) · 4:3

Arquivo: `IMG-220.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Step pending="IMG-220">`, passo 1.
Sequência: quadros IMG-220 a IMG-224, mesma árvore, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem,
usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Chinese elm bonsai (Ulmus parvifolia) about 30 cm tall, informal upright trunk with gentle movement, rounded canopy of small dark-green alternate leaves, in a shallow unglazed brown oval bonsai pot standing on a plain wooden table. Several long, thin new shoots with pale leaves stick out well beyond the rounded outline of the canopy. Two adult hands hold the pot at its rim and turn it slightly, as if examining the tree from another side. Three-quarter view from the front at table height. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-221 · L2 · Poda de manutenção, passo 2 de 6 (Tire primeiro os galhos indesejados) · 4:3

Arquivo: `IMG-221.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Step pending="IMG-221">`, passo 2.
Sequência: quadros IMG-220 a IMG-224, mesma árvore, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese elm bonsai, same shallow unglazed brown oval pot and same hands as the other frames of this sequence. Close view of one horizontal branch: from the middle of its upper side a vigorous shoot grows straight up. One hand steadies the branch while the other closes a small steel concave branch cutter (with rounded jaws) right at the base of that upright shoot, flush with the branch, leaving no stub. Camera slightly closer than the previous frame, same light. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-222 · L2 · Poda de manutenção, passo 3 de 6 (Encurte os ramos longos) · 4:3

Arquivo: `IMG-222.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Step pending="IMG-222">`, passo 3.
Sequência: quadros IMG-220 a IMG-224, mesma árvore, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese elm bonsai, same pot and same hands as the other frames of this sequence. Close view of one long thin shoot that sticks out beyond the canopy outline, with alternate leaves. The blades of slender black bonsai scissors are placed at a slight angle a few millimetres above one leaf whose small axillary bud points outward, away from the tree; the part of the shoot beyond the blades is still attached. The rest of the canopy is visible softly behind. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-223 · L2 · Poda de manutenção, passo 4 de 6 (Pince os brotos novos) · 4:3

Arquivo: `IMG-223.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Step pending="IMG-223">`, passo 4.
Sequência: quadros IMG-220 a IMG-224, mesma árvore, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese elm bonsai and same hands as the other frames of this sequence. Very close view of a short, soft, light-green new shoot at the edge of the canopy, with its first two small leaves fully open and a tiny tender tip with folded leaves above them. The fine pointed tips of small bud-trimming scissors are about to snip off only that soft tip, just above the second leaf; the two leaves stay. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-224 · L2 · Poda de manutenção, passo 5 de 6 (Sele os cortes maiores) · 4:3

Arquivo: `IMG-224.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-manutencao.mdx` (pt, en, es), `<Step pending="IMG-224">`, passo 5.
Sequência: quadros IMG-220 a IMG-224, mesma árvore, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese elm bonsai and same hands as the other frames of this sequence. Close view of the spot on the horizontal branch where the upright shoot was removed: a small round, slightly hollowed fresh cut, about the size of a lentil. An index fingertip spreads a thin, even layer of soft grey-green wound paste over the cut, staying within its edge; a small open tube of paste lies on the table. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Transplante · 6 imagens

Lição `transplante` (trilha: Iniciante 11), nos três idiomas. Ids: `IMG-240`, `IMG-241`, `IMG-242`, `IMG-243`, `IMG-244`, `IMG-245`.

Sequência: quadros IMG-240 a IMG-245, mesma árvore, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem,
usando o quadro anterior como referência). Árvore de referência: a small informal-upright Chinese elm (_Ulmus
parvifolia_), about 25 cm tall, trunk 3 cm thick at the base, small dense green leaves; pot: a shallow unglazed
dark-brown rectangular bonsai pot, about 20 cm long, with one large central drainage hole and four small tie holes;
two adult hands without rings; camera at a three-quarter view from slightly above, on a plain wooden workbench.

#### IMG-240 · L3 · Transplante, passo 1 de 7 (Prepare o vaso) · 4:3

Arquivo: `IMG-240.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-240">`, passo 1 "Prepare o vaso".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An empty shallow unglazed dark-brown rectangular bonsai pot, about 20 cm long, seen at a three-quarter view from slightly above on a plain wooden workbench. Two adult hands press a small square of green plastic mesh over the large central drainage hole and hold it in place with a U-shaped piece of aluminum wire whose two legs pass through the mesh and the hole. Two separate lengths of aluminum wire already come up through the small tie holes near the corners and lie loose over the rim. The bottom of the pot is bare, with no gravel. A small bowl of sieved granular soil and a chopstick wait at the side. Same tree, pot and hands as the other frames of this sequence; the tree is not in the picture yet. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-241 · L3 · Transplante, passo 2 de 7 (Tire a árvore) · 4:3

Arquivo: `IMG-241.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-241">`, passo 2 "Tire a árvore".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small informal-upright Chinese elm bonsai, about 25 cm tall with a 3 cm trunk and small dense green leaves, still in its old shallow round plastic training pot. One hand runs a short flat knife down between the root ball and the inner wall of the pot, as when loosening a cake from its tin; the other hand holds the tree firmly at the base of the trunk, ready to lift. The soil looks slightly dry. Three-quarter view from slightly above, plain wooden workbench, the prepared empty brown bonsai pot with mesh and wires visible in the background. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-242 · L3 · Transplante, passo 3 de 7 (Abra o torrão por baixo) · 4:3

Arquivo: `IMG-242.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-242">`, passo 3 "Abra o torrão por baixo".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small Chinese elm bonsai, out of its pot, lying on its side on the wooden workbench so the bottom of the root ball faces the viewer. The root ball shows a dense mat of roots circling the bottom and sides. One hand steadies the trunk; the other uses a small metal root hook to comb the circling roots outward from the bottom, with a few long freed roots hanging loose and a little old soil falling onto the bench. Three-quarter view from slightly above. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-243 · L3 · Transplante, passo 4 de 7 (Pode as raízes) · 4:3

Arquivo: `IMG-243.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-243">`, passo 4 "Pode as raízes".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small Chinese elm bonsai held upright by one hand at the base of the trunk, its root ball combed out. The other hand uses black bonsai root scissors to trim the long loose roots at the side of the root ball, reducing it by about a third; a small pile of cut roots lies on the bench. The root ball is now flatter and wider than deep, with fine lateral roots kept and the dense core under the trunk intact. Three-quarter view from slightly above, plain wooden workbench. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-244 · L3 · Transplante, passo 5 de 7 (Posicione e amarre) · 4:3

Arquivo: `IMG-244.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-244">`, passo 5 "Posicione e amarre".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small Chinese elm bonsai now seated on a low mound of granular soil inside the shallow unglazed dark-brown rectangular bonsai pot, placed clearly off center to one side and slightly toward the back, leaning a little forward. The base of the trunk sits just above the rim. Two hands twist together the ends of the two aluminum wires that come up from the tie holes and cross over the top of the root ball, holding it firmly down. Three-quarter view from slightly above, plain wooden workbench. Same tree, pot and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-245 · L3 · Transplante, passo 6 de 7 (Preencha com o palito) · 4:3

Arquivo: `IMG-245.jpg` (em `src/assets/generated/`)
Onde entra: `transplante.mdx` (pt, en, es), `<Step pending="IMG-245">`, passo 6 "Preencha com o palito".
Sequência: IMG-240 a IMG-245.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small Chinese elm bonsai tied into the shallow dark-brown rectangular bonsai pot, which is almost full of dry, uniform granular soil in shades of terracotta and grey. One hand pours a little soil from a small scoop near the edge; the other pushes a bamboo chopstick gently down into the soil between the roots to settle it into the gaps. No hand presses on the soil surface. Three-quarter view from slightly above, plain wooden workbench. Same tree, pot and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Enxertia · 8 imagens

Lição `enxertia-e-alporquia` (trilha: Avançado 3), nos três idiomas. Ids: `IMG-273`, `IMG-274`, `IMG-275`, `IMG-276`, `IMG-277`, `IMG-278`, `IMG-279`, `IMG-024`.

#### IMG-273 · L4 · Enxertia, perfuração, passo 1 de 6 (broto longo) · 4:3

Arquivo: `IMG-273.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-273">`, perfuração, passo 1 "Deixe crescer um broto longo".
Sequência: quadros IMG-273 a IMG-276, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A potted trident maple bonsai about 50 cm tall with a gap on the right side of the trunk where a branch is missing, and a long thin flexible shoot growing from a branch near the gap. Same tree in every frame, same front view. The tree stands alone in its pot, with no hands, arms or people anywhere in the picture: the long unpruned shoot, about 40 cm, arches loosely from a lower branch on the left side, clearly longer than the trunk is wide; the bare gap on the right side of the trunk is visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-274 · L4 · Enxertia, perfuração, passo 2 de 6 (furar) · 4:3

Arquivo: `IMG-274.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-274">`, perfuração, passo 2 "Fure a partir da saída".
Sequência: quadros IMG-273 a IMG-276, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A potted trident maple bonsai about 50 cm tall with a gap on the right side of the trunk where a branch is missing, and a long thin flexible shoot growing from a branch near the gap; adult hands with short nails. Same tree and hands in every frame, same front view. One hand holds a small cordless drill with a thin wood bit boring into the right side of the trunk, at the gap, aimed slightly upward and outward; the other hand presses a short piece of broom handle against the opposite side of the trunk where the bit will come out. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-275 · L4 · Enxertia, perfuração, passo 4 de 6 (passar o broto) · 4:3

Arquivo: `IMG-275.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-275">`, perfuração, passo 4 "Passe o broto e calce".
Sequência: quadros IMG-273 a IMG-276, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A potted trident maple bonsai about 50 cm tall with a gap on the right side of the trunk where a branch is missing, and a long thin flexible shoot growing from a branch near the gap; adult hands with short nails. Same tree and hands in every frame, same front view. The hands gently feed the leafless lower part of the long shoot into the hole on the left side of the trunk; its leafy tip already comes out of the hole on the right side, at the gap, pointing outward like a new branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-276 · L4 · Enxertia, perfuração, passo 6 de 6 (cortar na entrada) · 4:3

Arquivo: `IMG-276.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-276">`, perfuração, passo 6 "Corte na entrada quando engrossar".
Sequência: quadros IMG-273 a IMG-276, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A potted trident maple bonsai about 50 cm tall with a gap on the right side of the trunk where a branch is missing, and a long thin flexible shoot growing from a branch near the gap; adult hands with short nails. Same tree and hands in every frame, same front view. A year later: the new branch on the right side is clearly thicker where it leaves the trunk and has its own small twigs; on the left side, concave bonsai cutters cut the thin entering part of the shoot flush with the trunk at the entrance hole. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-277 · L4 · Enxertia, enxerto lateral (encaixe do cavaleiro) · 4:3

Arquivo: `IMG-277.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-277">`, enxerto lateral, passo 2 "Afie o cavaleiro em V assimétrico".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up on the trunk of a young potted Japanese black pine, about 3 cm thick. A slanting knife cut about 1.5 cm long has lifted a thin flap of bark and wood that stays attached at the bottom. Adult hands slide a short pine scion, its base cut into an uneven V point (one long face, one short face), between the trunk and the flap, long face against the trunk. A roll of plastic grafting tape lies nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-278 · L4 · Enxertia, troca de folhagem em junípero (doador preso ao tronco) · 4:3

Arquivo: `IMG-278.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-278">`, troca de folhagem, passo 1 "Prenda o doador ao tronco".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A collected Chinese juniper bonsai with a twisting trunk and long, coarse, sparse foliage, in a wide training pot. A small plastic nursery pot holding a young shimpaku juniper with very fine, dense foliage is tied with wire to the juniper's trunk. One shimpaku branch, bare at its base and leafy at its tip, is led to the trunk and bound into a cut with raffia covered by dark sealing paste. Seen from the front at trunk height, no hands. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-279 · L4 · Enxertia, enxerto de raiz (muda passada pela base) · 4:3

Arquivo: `IMG-279.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Step pending="IMG-279">`, enxerto de raiz, passo 2 "Passe a muda por um furo raso".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Low close view of the base of a trident maple bonsai trunk in a shallow training pot: surface roots spread to the right, but the left side of the base has no roots. A thin seedling rooted in the soil on the left side is threaded through a shallow, slanting hole drilled in the base of the trunk, its leafy top emerging on the other side. Adult hands press a little sealing paste around the hole. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-024 · L4 · Enxertia por aproximação (refeita) · 4:5

Arquivo: `IMG-024.jpg` (em `src/assets/generated/`)
Onde entra: `enxertia-e-alporquia.mdx` (pt), `grafting-and-layering.mdx` (en), `injerto-y-acodo.mdx` (es), `<Figure pending="IMG-024">`, seção "Enxerto por aproximação".
Refaz: a imagem atual mostra a face cortada do cavaleiro virada para fora e a fita só abaixo da união, o que ensina errado. O arquivo novo substitui `IMG-024.jpg`; até lá a lição usa `pending`.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A potted trident maple bonsai trunk, about 5 cm thick, seen from the side at trunk height. Next to it, a small nursery pot with a young seedling of the same species; the seedling's flexible stem is bent and laid into a shallow vertical groove cut in the bonsai trunk, growing upward in the same direction as the trunk. The stem's scraped face rests flat against the groove, facing the trunk, so no cut surface shows outward. Clear plastic grafting tape is wrapped tightly over the whole length of the union, from below to above the groove. Above the union the seedling's leafy tip continues outward as the new branch. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

### Propagação: semente e estaca · 7 imagens

Lição `propagacao` (trilha: Iniciante 14), nos três idiomas. Ids: `IMG-260`, `IMG-261`, `IMG-262`, `IMG-263`, `IMG-264`, `IMG-265`, `IMG-266`.

#### IMG-260 · L4 · Propagação, estaca, passo 1 de 6 (corte abaixo do nó) · 4:3

Arquivo: `IMG-260.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-260">`, passo 1 da estaca "Corte cedo, logo abaixo de um nó".
Sequência: quadros IMG-260 a IMG-264, mesma planta, mesma bandeja e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Surinam cherry (pitanga) shrub with glossy small leaves; adult hands with short nails; sharp bypass pruning shears with dark handles; a shallow round terracotta-colored plastic nursery tray with drainage holes filled with washed light sand. Same plant, tray, hands and tools in every frame of this sequence, same three-quarter view from slightly above. Early morning soft light. One hand holds a green semi-hardwood shoot of the shrub while the other closes the shears on the stem just below a leaf node; the cut point is clearly below the node. A small clear plastic bag lies open nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-261 · L4 · Propagação, estaca, passo 2 de 6 (tirar as folhas de baixo) · 4:3

Arquivo: `IMG-261.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-261">`, passo 2 da estaca "Tire as folhas de baixo".
Sequência: quadros IMG-260 a IMG-264, mesma planta, mesma bandeja e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Surinam cherry (pitanga) shrub with glossy small leaves; adult hands with short nails; sharp bypass pruning shears with dark handles; a shallow round terracotta-colored plastic nursery tray with drainage holes filled with washed light sand. Same plant, tray, hands and tools in every frame of this sequence, same three-quarter view from slightly above. Close view: the hands hold a 12 cm cutting with three or four nodes and pull off the leaves from its lower half; the two upper leaves remain, one of them cut in half across. Stripped leaves lie on the table. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-262 · L4 · Propagação, estaca, passo 3 de 6 (enterrar inclinada) · 4:3

Arquivo: `IMG-262.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-262">`, passo 3 da estaca "Enterre inclinada, de um terço à metade".
Sequência: quadros IMG-260 a IMG-264, mesma planta, mesma bandeja e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Surinam cherry (pitanga) shrub with glossy small leaves; adult hands with short nails; sharp bypass pruning shears with dark handles; a shallow round terracotta-colored plastic nursery tray with drainage holes filled with washed light sand. Same plant, tray, hands and tools in every frame of this sequence, same three-quarter view from slightly above. One finger firms the sand around a cutting set at a clear slant (about 30 degrees from vertical) in the tray; roughly the lower half of the cutting is buried and only the leafy upper part shows. Two other cuttings already planted at the same slant. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-263 · L4 · Propagação, estaca, passo 4 de 6 (miniestufa) · 4:3

Arquivo: `IMG-263.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-263">`, passo 4 da estaca "Monte a miniestufa".
Sequência: quadros IMG-260 a IMG-264, mesma planta, mesma bandeja e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Surinam cherry (pitanga) shrub with glossy small leaves; adult hands with short nails; sharp bypass pruning shears with dark handles; a shallow round terracotta-colored plastic nursery tray with drainage holes filled with washed light sand. Same plant, tray, hands and tools in every frame of this sequence, same three-quarter view from slightly above. The tray of slanted cuttings now has two thin wires bent into arches over it, and the hands lower a clear plastic bag over the arches like a small tent. The tray sits in bright shade under a slatted roof shadow, no direct sun. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-264 · L4 · Propagação, estaca, passo 5 de 6 (arejar) · 4:3

Arquivo: `IMG-264.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-264">`, passo 5 da estaca "Areje uma vez por semana".
Sequência: quadros IMG-260 a IMG-264, mesma planta, mesma bandeja e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Surinam cherry (pitanga) shrub with glossy small leaves; adult hands with short nails; sharp bypass pruning shears with dark handles; a shallow round terracotta-colored plastic nursery tray with drainage holes filled with washed light sand. Same plant, tray, hands and tools in every frame of this sequence, same three-quarter view from slightly above. Some weeks later: one hand lifts a corner of the plastic tent; the cuttings show small fresh light-green shoots at the tips, and a few fine white roots are visible at the drainage holes under the tray, which is tilted slightly toward the viewer. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-265 · L4 · Propagação, semente, estratificação · 4:3

Arquivo: `IMG-265.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-265">`, passo 2 da semente "Estratifique as de clima frio".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Adult hands with short nails, small Japanese maple seeds (winged samaras) and a one-year-old maple seedling; same hands in both frames. The hands close a small clear zip bag holding maple seeds mixed with damp sand, in front of the open door of a household refrigerator, a lower shelf visible. No writing on the bag or anywhere else. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-266 · L4 · Propagação, semente, poda da pivotante · 4:3

Arquivo: `IMG-266.jpg` (em `src/assets/generated/`)
Onde entra: `propagacao.mdx` (pt), `propagation.mdx` (en), `propagacion.mdx` (es), `<Step pending="IMG-266">`, passo 5 da semente "Com um ano, corte a pivotante".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Adult hands with short nails, small Japanese maple seeds (winged samaras) and a one-year-old maple seedling; same hands in both frames. A one-year-old maple seedling lifted out of its pot, soil shaken off: it has a long straight taproot with a few fine side roots near the stem base. One hand holds the seedling, the other closes small scissors across the taproot just below the side roots. A shallow empty pot waits nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Alporquia · 6 imagens

Lição `alporquia` (trilha: Intermediário 6), nos três idiomas. Ids: `IMG-267`, `IMG-268`, `IMG-269`, `IMG-270`, `IMG-271`, `IMG-272`.

#### IMG-267 · L4 · Alporquia, passo 1 de 6 (marcar a futura base) · 4:3

Arquivo: `IMG-267.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-267">`, passo 1 "Marque a futura base".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. One hand draws a thin line around the trunk with a dark felt pen, just below where the first branches start; the other hand steadies the trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-268 · L4 · Alporquia, passo 2 de 6 (tirar o anel) · 4:3

Arquivo: `IMG-268.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-268">`, passo 2 "Tire o anel".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. Two parallel cuts circle the trunk just below the marked line, about one and a half trunk-widths apart, joined by one vertical cut; the hands peel the band of bark away with the knife, revealing pale green-white wood underneath. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-269 · L4 · Alporquia, passo 3 de 6 (raspar o câmbio) · 4:3

Arquivo: `IMG-269.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-269">`, passo 3 "Raspe até a madeira".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. The bark band is gone; the hand scrapes the exposed ring with the knife blade held crosswise until the wood is hard, pale and dry-looking all the way round, with no green left. The upper edge of the ring is ragged and uneven, the lower edge straight. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-270 · L4 · Alporquia, passo 4 de 6 (vaso cortado ao meio com esfagno) · 4:3

Arquivo: `IMG-270.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-270">`, passo 4 "Monte o vaso com esfagno".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. The two halves of the dark plastic pot are closed around the trunk so that the scraped ring sits in the lower half of the pot; the pot is tied with string and its rim tied to the trunk above; one hand packs moist light-brown long-fibered sphagnum moss into the pot. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-271 · L4 · Alporquia, passo 5 de 6 (molhar com seringa) · 4:3

Arquivo: `IMG-271.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-271">`, passo 5 "Mantenha úmido e protegido da luz".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. Weeks later, the split pot is in place on the trunk, shaded by the tree's own leaves; one hand pushes the needle-free tip of a plastic syringe into the moss at the top of the pot and squeezes water in. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-272 · L4 · Alporquia, passo 6 de 6 (separar) · 4:3

Arquivo: `IMG-272.jpg` (em `src/assets/generated/`)
Onde entra: `alporquia.mdx` (pt), `air-layering.mdx` (en), `acodo-aereo.mdx` (es), `<Step pending="IMG-272">`, passo 6 "Separe quando as raízes encherem".
Sequência: quadros IMG-267 a IMG-272, mesma árvore, mesmas mãos e ferramentas (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Japanese maple trunk about 4 cm thick, growing in a large nursery pot, straight lower trunk and a few branches above; adult hands with short nails; a small folding knife and a dark plastic pot split in half. Same tree, hands and tools in every frame, same side view at trunk height. Months later, described from the bottom up: the large black nursery pot with soil; out of it rises the bare old lower trunk for about 10 cm, and a folding pruning saw, held by the right hand, cuts horizontally into this bare lower trunk. Directly above the saw cut sits a round ball of new white and light-brown roots wrapped in moss, firmly attached around the trunk; the two halves of the split pot that held it lie open on the table. Above the root ball, the upper tree; the left hand holds the trunk just above the root ball. The saw is clearly underneath the root ball, never above it. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Madeira morta · 11 imagens

Lição `madeira-morta` (trilha: Avançado 4), nos três idiomas. Ids: `IMG-030`, `IMG-300`, `IMG-301`, `IMG-302`, `IMG-303`, `IMG-304`, `IMG-305`, `IMG-306`, `IMG-307`, `IMG-308`, `IMG-309`.

#### IMG-030 · L6 · Madeira morta, abertura · 4:5

Arquivo: `IMG-030.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Figure src={img030}>` de abertura, logo depois da introdução.
Refaz: a imagem atual mostra só o shari pronto, sem deixar claro por onde passa o veio vivo. A nova continua sendo a
abertura, mas o veio vivo precisa ser lido de cima a baixo, do galho até o substrato. A imagem atual fica no lugar até
a nova chegar.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A mature shimpaku juniper bonsai about 50 cm tall in an unglazed brown rectangular bonsai pot, seen from the front at eye level. The trunk twists to the left; a bleached silver-white shari runs up the front of the trunk in a gentle spiral, with fine natural cracks along the grain, and stops about three centimetres above the soil. Beside it, one continuous strip of reddish-brown living bark, clearly raised and slightly rolled at its edges, climbs from the soil line and twists around the trunk until it reaches the base of the main foliage branch. At the top, a short white jin with an irregular torn tip rises above dense, rounded green pads of scale foliage. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

#### IMG-300 · L6 · Madeira morta, jin, passo 1 de 5 (Corte o galho mais comprido do que o jin) · 4:3

Arquivo: `IMG-300.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-300">`, passo 1 do jin.
Sequência: quadros IMG-300 a IMG-303, mesma árvore, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem,
usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of the upper right part of a juniper bonsai trunk with reddish-brown flaking bark and green scale foliage at the left edge of the frame. A side branch about one centimetre thick comes out to the right. Two adult hands: the left hand steadies the branch, the right hand closes a steel concave cutter on it about eight centimetres from the trunk, leaving a long bare stub; the cut-off leafy tip is falling away. Camera at branch height, slightly from the front. Same tree, branch, hands and tool in all frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-301 · L6 · Madeira morta, jin, passo 2 de 5 (Descasque girando o alicate) · 4:3

Arquivo: `IMG-301.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-301">`, passo 2 do jin.
Sequência: quadros IMG-300 a IMG-303, mesma árvore, mesmo galho e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk and the same eight-centimetre stub from the previous frame. The right hand grips the stub with steel jin pliers that have flat serrated jaws, squeezing the bark and twisting the pliers around the branch; the reddish bark is splitting and coming loose as a short tube, revealing moist, cream-white wood underneath. The left hand steadies the trunk. Same camera angle, same tree, branch and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-302 · L6 · Madeira morta, jin, passo 3 de 5 (Abra a ponta) · 4:3

Arquivo: `IMG-302.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-302">`, passo 3 do jin.
Sequência: quadros IMG-300 a IMG-303, mesma árvore, mesmo galho e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk; the stub is now fully stripped of bark and shows pale, moist wood. The right hand uses a small steel cutter to make vertical splits in the very tip of the stub, opening it into three or four uneven slivers, like the end of a broken branch. The left hand holds the stub near its base. Same camera angle, same tree, branch and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-303 · L6 · Madeira morta, jin, passo 4 de 5 (Afine da ponta para a base, puxando fibra) · 4:3

Arquivo: `IMG-303.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-303">`, passo 4 do jin.
Sequência: quadros IMG-300 a IMG-303, mesma árvore, mesmo galho e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk and stripped stub. The jin pliers grip one thin sliver at the tip and pull it downward toward the trunk, peeling a long thread of wood fibre along the grain; the sliver curls around the jaws. The jin is still thick where it leaves the trunk and becomes thinner and ragged toward the tip, never pencil-shaped. The left hand steadies the trunk. Same camera angle, same tree, branch and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-304 · L6 · Madeira morta, shari, passo 1 de 4 (Marque o veio vivo e a faixa a abrir) · 4:3

Arquivo: `IMG-304.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-304">`, passo 1 do shari.
Sequência: quadros IMG-304 a IMG-307, mesma árvore, mesmo trecho de tronco e mesmas mãos (gerar na mesma conversa, em
ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Front view of the lower half of a juniper bonsai trunk, about six centimetres thick, with reddish-brown stringy bark, standing in an unglazed brown bonsai pot with dark granular soil; one living branch with green scale foliage leaves the trunk on the upper right. A hand holding a white chalk stick draws two parallel lines up the front of the trunk, enclosing a narrow vertical strip; the lines leave untouched a wide band of bark that climbs to the base of the living branch, and they stop three fingers above the soil. Same tree, trunk and hands in all frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-305 · L6 · Madeira morta, shari, passo 2 de 4 (Risque a casca e o câmbio) · 4:3

Arquivo: `IMG-305.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-305">`, passo 2 do shari.
Sequência: quadros IMG-304 a IMG-307.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk with the two chalk lines. A hand draws a small, very sharp craft knife along the left chalk line, cutting through the bark to the wood in one clean line; the right line is already scored. The other hand steadies the trunk from behind. The band of bark leading to the living branch is untouched. Same camera angle, same tree, trunk and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-306 · L6 · Madeira morta, shari, passo 3 de 4 (Levante a casca) · 4:3

Arquivo: `IMG-306.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-306">`, passo 3 do shari.
Sequência: quadros IMG-304 a IMG-307.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk. Steel jin pliers lift and peel the strip of bark between the two scored lines, from the top down, revealing smooth, moist, cream-coloured wood; a long ribbon of bark curls away. The edges of the living bark on both sides are clean and straight. The exposed strip ends three fingers above the soil. Same camera angle, same tree, trunk and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-307 · L6 · Madeira morta, shari, passo 4 de 4 (Alargue ao longo dos anos) · 4:3

Arquivo: `IMG-307.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Step pending="IMG-307">`, passo 4 do shari.
Sequência: quadros IMG-304 a IMG-307.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper trunk one year later. The narrow shari has dried to a pale silver-grey with fine cracks along the grain, and the living bark along both its edges has swollen into a slightly raised, rounded roll. A hand with white chalk draws a new line a little to the left of the old edge, marking a modest widening on one side only; the band of bark that feeds the living branch remains wide and untouched. The foliage on the branch is dense and green. Same camera angle, same tree, trunk and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-308 · L6 · Madeira morta, tanuki · 4:5

Arquivo: `IMG-308.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Figure pending="IMG-308">`, seção "Tanuki".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A piece of bleached, twisted dead juniper trunk about 40 cm tall stands upright in a large plastic training pot filled with granular soil. A deep channel has been carved along its front and side; a young, flexible juniper seedling with a trunk as thick as a finger is set into the channel, following its curve, held by two small screws with washers and by several tight bands of copper wire wrapped around the wood. The seedling's green scale foliage emerges at the top and at two side openings. At the soil line, the seedling's own bark is visible at the front, and its roots sit beside the deadwood, not under it. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

#### IMG-309 · L6 · Madeira morta, calda sulfocálcica · 4:3

Arquivo: `IMG-309.jpg` (em `src/assets/generated/`)
Onde entra: `madeira-morta.mdx` (pt, en, es), `<Figure pending="IMG-309">`, seção "Acabamento e calda sulfocálcica".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A juniper bonsai in an unglazed brown pot, with the soil surface completely covered by a sheet of clear plastic tucked around the trunk. A hand in a nitrile glove holds a small, fine artist's brush and paints pale yellow liquid only onto a jin and the upper part of a shari; the reddish living bark next to it is dry and untouched. A small glass jar with the yellowish liquid stands on the table beside the pot, and a pair of clear safety goggles lies next to it. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Ramificação e desfolha · 4 imagens

Lição `ramificacao-e-desfolha` (trilha: Intermediário 4), nos três idiomas. Ids: `IMG-225`, `IMG-226`, `IMG-227`, `IMG-228`.

#### IMG-225 · L2 · Ramificação e desfolha, passo 2 de 4 do ciclo (Corte de volta a uma ou duas folhas) · 4:3

Arquivo: `IMG-225.jpg` (em `src/assets/generated/`)
Onde entra: `ramificacao-e-desfolha.mdx` (pt, en, es), `<Step pending="IMG-225">`, "Passo a passo: crescer e cortar", passo 2.
Sequência: mesma árvore de IMG-226 a IMG-228 (gerar na mesma conversa).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A trident maple bonsai (Acer buergerianum) about 35 cm tall, thick tapering trunk, in a shallow unglazed oval bonsai pot, seen in early summer with three-lobed leaves. Close view of one branch with a long new shoot carrying six mature three-lobed leaves in opposite pairs. Slender bud-trimming scissors are positioned just above the second pair of leaves from the base of the shoot; the rest of the shoot, with its remaining leaves, is still attached above the blades. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-226 · L2 · Ramificação e desfolha, passo 2 de 6 da desfolha (Corte cada folha no pecíolo) · 4:3

Arquivo: `IMG-226.jpg` (em `src/assets/generated/`)
Onde entra: `ramificacao-e-desfolha.mdx` (pt, en, es), `<Step pending="IMG-226">`, "Passo a passo: desfolha", passo 2.
Sequência: IMG-226 a IMG-228, mesma árvore de IMG-225, mesmo vaso e mesmas mãos (gerar em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same trident maple bonsai and pot as the previous frame. Very close view of a twig: fine tweezer-shaped defoliating shears cut through the MIDDLE of a leaf stalk, so the leaf blade falls away while the lower half of the stalk stays on the twig; the small pointed bud in the leaf axil, right where the stalk joins the twig, is untouched. Further down the same twig, two other leaves have already been removed the same way, leaving short bare stalks. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-227 · L2 · Ramificação e desfolha, passo 4 de 6 da desfolha (Corrija os galhos agora) · 4:3

Arquivo: `IMG-227.jpg` (em `src/assets/generated/`)
Onde entra: `ramificacao-e-desfolha.mdx` (pt, en, es), `<Step pending="IMG-227">`, "Passo a passo: desfolha", passo 4.
Sequência: IMG-226 a IMG-228, mesma árvore, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same trident maple bonsai in the same shallow oval pot, now completely without leaves: the whole branch structure is visible, fine twigs with small leftover leaf stalks, and a few leaves still kept on two weak lower branches. One long thin shoot near the top sticks out of the silhouette; a pair of hands holds it and slender scissors are about to shorten it. Full tree in view, three-quarter front angle. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-228 · L2 · Ramificação e desfolha, passo 6 de 6 da desfolha (Espere a rebrota) · 4:3

Arquivo: `IMG-228.jpg` (em `src/assets/generated/`)
Onde entra: `ramificacao-e-desfolha.mdx` (pt, en, es), `<Step pending="IMG-228">`, "Passo a passo: desfolha", passo 6.
Sequência: IMG-226 a IMG-228, mesma árvore e mesmo vaso.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same trident maple bonsai in the same pot, about a month after defoliation: the canopy is covered again with fresh light-green three-lobed leaves that are clearly SMALLER than before, and the branch tips show more fine twigs than in the previous frame; the silhouette is compact and even. No hands. Same three-quarter front angle and light as the previous frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Tronco e nebari · 3 imagens

Lição `tronco-e-nebari` (trilha: Intermediário 3), nos três idiomas. Ids: `IMG-021`, `IMG-284`, `IMG-285`.

#### IMG-021 · L5 · Tronco e nebari, seção "Nebari: raízes em leque" (telha sob a base) · 4:5

Arquivo: `IMG-021.jpg` (em `src/assets/generated/`, substitui o atual)
Onde entra: `tronco-e-nebari.mdx` (pt, en, es), `<Figure src={img021}>` depois do passo a passo do nebari.
Refaz: a imagem atual junta a telha sob as raízes e um galho de sacrifício alto numa cena só, sem legenda; o galho de sacrifício passou para o diagrama `trunk-and-nebari/sacrifice-branch`, e esta imagem mostra só a telha.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Cutaway cross-section of garden soil showing a young deciduous tree, about 50 cm tall, with no long sacrifice branch, only a small balanced crown. Its trunk base sits on a round terracotta roof tile buried a few centimeters below the surface; thick surface roots spread out flat in every direction over the tile like the spokes of a wheel, and a few thin roots curl down over the edge of the tile into the soil below. A thin layer of soil covers the roots. The soil layers are shown in soft brown washes. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

#### IMG-284 · L5 · Tronco e nebari, passo do nebari 2 de 4 (Espalhe e prenda as laterais) · 4:3

Arquivo: `IMG-284.jpg` (em `src/assets/generated/`)
Onde entra: `tronco-e-nebari.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-284">`, "Espalhe e prenda as laterais".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young trident maple, about 30 cm tall, bare-rooted on a workbench, its base resting on a round wooden board about 20 cm across with small holes drilled near the edge. The lateral roots are combed out flat in a radial fan over the board. Two adult hands pass a cotton string through one of the holes and tie a root down against the board. Seen from slightly above, so the fan of roots is clearly visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-285 · L5 · Tronco e nebari, passo da conicidade 2 de 4 (Serre inclinado) · 4:3

Arquivo: `IMG-285.jpg` (em `src/assets/generated/`)
Onde entra: `tronco-e-nebari.mdx` (pt, en, es), primeiro `<Steps>`, `<Step pending="IMG-285">`, "Serre inclinado".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young field-grown trident maple growing in garden soil, with a trunk about 5 cm thick at the base and a tall straight upper trunk. An adult hand holds the upper part while the other hand saws through the trunk with a small pruning saw in a steep diagonal cut, about one third of the way up, just above a pair of small side shoots that remain on the tree. Seen from the side at the height of the cut. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

## 2. Demais lições, na ordem da trilha

Do iniciante ao avançado. "O que é bonsai", "Escolhendo a primeira espécie" e "Design e estética" não têm imagem a gerar; "Pragas e doenças" usa fotos reais e só a podridão de raiz é ilustração.

### Ganhei um bonsai · 6 imagens

Lição `ganhei-um-bonsai` (trilha: Iniciante 2), nos três idiomas. Ids: `IMG-360`, `IMG-361`, `IMG-362`, `IMG-363`, `IMG-364`, `IMG-365`.

Sequência: IMG-360 a IMG-363 são quadros do mesmo `<Steps>` (passos 2, 5, 6 e 7; o passo 4 usa a `IMG-010`, que já
existe). Mesma árvore em todos: um pequeno ficus de folhas miúdas, cerca de 25 cm, num vaso retangular raso marrom
sem esmalte. Gerar na mesma conversa, em ordem, usando a `IMG-010` como referência de árvore e mãos.

#### IMG-360 · L9 · Ganhei um bonsai, passo 2 de 8 (Leve para fora no primeiro dia) · 4:3

Arquivo: `IMG-360.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Step pending="IMG-360">`, passo 2 "Leve para fora no primeiro dia".
Sequência: quadros IMG-360 a IMG-363, mesma árvore e mesmas mãos da IMG-010.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two hands setting down a small ficus bonsai with tiny leaves, about 25 cm tall, in a shallow rectangular unglazed brown pot, onto a simple wooden bench outdoors. Soft, low morning light falls on the foliage from the left; a hint of a balcony railing behind, kept very light. Three-quarter view at bench height, the tree and hands fill the center of the frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-361 · L9 · Ganhei um bonsai, passo 5 de 8 (Regue até escorrer pelo furo) · 4:3

Arquivo: `IMG-361.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Step pending="IMG-361">`, passo 5 "Regue até escorrer pelo furo".
Sequência: quadros IMG-360 a IMG-363, mesma árvore e mesmas mãos da IMG-010.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same small ficus bonsai with tiny leaves, about 25 cm tall, in the same shallow rectangular unglazed brown pot, standing on a slatted wooden bench with no saucer. One hand holds a small watering can with a fine rose, sprinkling a gentle shower over the whole soil surface; clear water drips from the drainage holes under the pot through the slats. Side view at pot height so both the shower and the dripping underneath are visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-362 · L9 · Ganhei um bonsai, passo 6 de 8 (Se secou demais, mergulhe) · 4:3

Arquivo: `IMG-362.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Step pending="IMG-362">`, passo 6 "Se secou demais, mergulhe".
Sequência: quadros IMG-360 a IMG-363, mesma árvore e mesmas mãos da IMG-010.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same small ficus bonsai with tiny leaves in the same shallow rectangular unglazed brown pot, lowered into a wide plain basin of water so the water reaches just over the pot rim; small air bubbles rise from the soil surface. Two hands are letting go of the pot edges. Slightly elevated side view, the basin seen in partial cross-section so the submerged pot is visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-363 · L9 · Ganhei um bonsai, passo 7 de 8 (Olhe o arame, se houver) · 4:3

Arquivo: `IMG-363.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Step pending="IMG-363">`, passo 7 "Olhe o arame, se houver".
Sequência: quadros IMG-360 a IMG-363, mesma árvore e mesmas mãos da IMG-010.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of one branch of the same small ficus bonsai, wrapped in copper-colored aluminum wire in regular spirals. Between two coils the bark starts to swell slightly around the wire. A fingertip points at that spot without touching it. Close view, the branch crossing the frame diagonally, foliage soft and out of focus at the edge. Every wire on the tree is one continuous, unbroken strand that can be followed from its anchor to its single cut end at the tip of the wired part; no wire ends stick out from the middle of the trunk or of a branch, and there are no loose scraps of wire on the tree. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-364 · L9 · Ganhei um bonsai, erros comuns (prefira: ao ar livre) · 1:1

Arquivo: `IMG-364.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Compare>`, quadro "prefira".
Par: IMG-364 e IMG-365, mesma árvore e mesmo enquadramento; muda só o lugar.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small ficus bonsai with tiny leaves, about 25 cm tall, in a shallow rectangular unglazed brown pot, standing on a wooden table outdoors with no saucer under the pot. Bright direct morning sun lights the foliage, which is dense and deep green; a soft sky tone behind. Frontal view at table height, tree centered. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### IMG-365 · L9 · Ganhei um bonsai, erros comuns (evite: na sala) · 1:1

Arquivo: `IMG-365.jpg` (em `src/assets/generated/`)
Onde entra: `ganhei-um-bonsai.mdx` (pt, en, es), `<Compare>`, quadro "evite".
Par: IMG-364 e IMG-365, mesma árvore e mesmo enquadramento; muda só o lugar.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small ficus bonsai in the same shallow rectangular unglazed brown pot, now on a living-room shelf far from a window, sitting in a saucer with standing water. Dim, flat indoor light; a few leaves have turned yellow and two lie fallen on the shelf. Frontal view at shelf height, tree centered, the same framing as its outdoor pair. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Comprando um bonsai · 2 imagens

Lição `comprando-um-bonsai` (trilha: Iniciante 4), nos três idiomas. Ids: `IMG-366`, `IMG-367`.

#### IMG-366 · L9 · Comprando um bonsai, erros comuns (certo: raízes saudáveis) · 1:1

Arquivo: `IMG-366.jpg` (em `src/assets/generated/`)
Onde entra: `comprando-um-bonsai.mdx` (pt, en, es), `<Compare>`, quadro "certo".
Par: IMG-366 e IMG-367, mesma árvore, mesmas mãos e mesmo enquadramento; muda só o torrão.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two hands lift a small privet bonsai, about 25 cm tall, straight up out of its shallow oval unglazed brown pot, which rests empty on the table below. The root ball comes out whole, in the shape of the pot, covered with a dense net of fine, pale cream, firm roots; the soil stays in place. Side view at eye level, root ball in the center of the frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### IMG-367 · L9 · Comprando um bonsai, erros comuns (errado: raízes doentes) · 1:1

Arquivo: `IMG-367.jpg` (em `src/assets/generated/`)
Onde entra: `comprando-um-bonsai.mdx` (pt, en, es), `<Compare>`, quadro "errado".
Par: IMG-366 e IMG-367, mesma árvore, mesmas mãos e mesmo enquadramento; muda só o torrão.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same two hands lift the same small privet bonsai out of the same shallow oval unglazed brown pot, but the root ball crumbles: clumps of dark, soggy soil fall back onto the table, and the few roots visible are dark brown, limp and thin. A few leaves are yellowish. Side view at eye level, same framing as its pair. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Ferramentas e materiais · 2 imagens

Lição `ferramentas-e-materiais` (trilha: Iniciante 5), nos três idiomas. Ids: `IMG-205`, `IMG-206`.

#### IMG-205 · L1 · Ferramentas, passo 1 de 4 (Tire a seiva) · 4:3

Arquivo: `IMG-205.jpg` (em `src/assets/generated/`)
Onde entra: `ferramentas-e-materiais.mdx` (pt, en, es), `<Step pending="IMG-205">`, passo 1 "Tire a seiva".
Sequência: quadros IMG-205 e IMG-206, mesmas mãos e mesma tesoura (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of two hands cleaning a small pair of Japanese bonsai pruning scissors with large round finger loops: the scissors are open and the right hand wipes the blades with a damp, well-wrung cotton cloth, removing a faint greenish film of sap. A few freshly cut twigs lie on the wooden bench in the background. Seen from slightly above. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-206 · L1 · Ferramentas, passo 3 de 4 (Seque e lubrifique) · 4:3

Arquivo: `IMG-206.jpg` (em `src/assets/generated/`)
Onde entra: `ferramentas-e-materiais.mdx` (pt, en, es), `<Step pending="IMG-206">`, passo 3 "Seque e lubrifique".
Sequência: quadros IMG-205 e IMG-206 (este é o 2º).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same hands and same small Japanese bonsai pruning scissors as the previous frame, now clean and dry. The left hand holds the scissors half open; the right hand tips a small plain oil can so that a single drop of light oil falls onto the pivot joint of the scissors. A folded dry cloth lies beside them on the wooden bench. Close-up, seen from slightly above. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Luz e local · 2 imagens

Lição `luz-e-local` (trilha: Iniciante 6), nos três idiomas. Ids: `IMG-335`, `IMG-336`.

#### IMG-335 · L7 · Luz e local, Erros comuns (Compare, pouca luz) · 1:1

Arquivo: `IMG-335.jpg` (em `src/assets/generated/`)
Onde entra: `luz-e-local.mdx` / `light-and-placement.mdx` / `luz-y-ubicacion.mdx`, `<Compare>` quadro `bad`.
Par: IMG-336 (mesmo enquadramento, gerar na mesma conversa).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of a single branch tip of a Ficus microcarpa bonsai against plain paper. The new shoot is long and thin, weak and slightly arching, with large pale yellowish-green leaves spaced far apart along the stem, the gaps between leaves clearly long. Seen from the side, the whole shoot filling the frame diagonally. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### IMG-336 · L7 · Luz e local, Erros comuns (Compare, luz suficiente) · 1:1

Arquivo: `IMG-336.jpg` (em `src/assets/generated/`)
Onde entra: `luz-e-local.mdx` / `light-and-placement.mdx` / `luz-y-ubicacion.mdx`, `<Compare>` quadro `good`.
Par: IMG-335 (mesmo enquadramento).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same framing as the companion image: close-up of a single branch tip of a Ficus microcarpa bonsai against plain paper. This shoot is short and sturdy, with small, glossy, dark green leaves set close together along the stem, the gaps between leaves short. Seen from the side, the shoot placed diagonally like in the companion image. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Rega · 4 imagens

Lição `rega` (trilha: Iniciante 7), nos três idiomas. Ids: `IMG-320`, `IMG-321`, `IMG-322`, `IMG-323`.

#### IMG-320 · L7 · Rega, passo 1 de 5 (Confira o vaso) · 4:3

Arquivo: `IMG-320.jpg` (em `src/assets/generated/`)
Onde entra: `rega.mdx` / `watering.mdx` / `riego.mdx`, `<Step pending="IMG-320">`, passo 1 "Confira o vaso".
Sequência: quadros IMG-320 a IMG-322, mesma árvore, vaso e mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small informal-upright Chinese elm bonsai, about 30 cm tall, in a shallow rectangular unglazed brown stoneware pot, standing on a slatted wooden bench. The soil surface is pale and dry-looking. An adult hand is pulling a plain wooden chopstick out of the soil near the rim of the pot; the lower tip of the chopstick is clean and dry. Seen from the front at a slight high angle, pot and hand in the foreground. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-321 · L7 · Rega, passo 2 de 5 (Faça a primeira passada) · 4:3

Arquivo: `IMG-321.jpg` (em `src/assets/generated/`)
Onde entra: `rega.mdx` / `watering.mdx` / `riego.mdx`, `<Step pending="IMG-321">`, passo 2 "Faça a primeira passada".
Sequência: quadros IMG-320 a IMG-322; usar IMG-320 como referência.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same tree, pot, bench and hands as the other frames of this sequence: a small informal-upright Chinese elm bonsai in a shallow rectangular unglazed brown stoneware pot on a slatted wooden bench. An adult hand holds a metal watering can with a long spout and a fine rose, sprinkling a gentle, even shower over the whole soil surface; a thin film of water covers the soil up to the rim of the pot. Same camera angle as the previous frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-322 · L7 · Rega, passo 3 de 5 (Espere e repita até escorrer) · 4:3

Arquivo: `IMG-322.jpg` (em `src/assets/generated/`)
Onde entra: `rega.mdx` / `watering.mdx` / `riego.mdx`, `<Step pending="IMG-322">`, passo 3 "Espere e repita até escorrer".
Sequência: quadros IMG-320 a IMG-322; usar IMG-321 como referência.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same tree, pot and bench as the other frames of this sequence: a small informal-upright Chinese elm bonsai in a shallow rectangular unglazed brown stoneware pot on a slatted wooden bench. The soil surface is now evenly dark and wet. Seen from a lower angle, close to bench level, so the underside of the pot is visible: clear water is running out of the drainage holes and dripping between the slats of the bench. No hands in this frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-323 · L7 · Rega, seção "Férias e fins de semana" (rega por capilaridade) · 4:3

Arquivo: `IMG-323.jpg` (em `src/assets/generated/`)
Onde entra: `rega.mdx` / `watering.mdx` / `riego.mdx`, `<Figure pending="IMG-323">`, na seção de férias.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small broadleaf bonsai in a shallow brown stoneware pot standing in soft shade on a flat wooden board. Two strips of grey felt, each about two fingers wide, come out of the drainage holes under the pot, run along the board and hang down into a wide shallow basin of water placed beside and slightly lower than the board; the free ends of the strips are submerged. The soil surface is covered with a thin layer of loose moss. Seen from the side at a slight high angle, so both the strips leaving the holes and the basin are clearly visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Substrato · 2 imagens

Lição `substrato` (trilha: Iniciante 8), nos três idiomas. Ids: `IMG-246`, `IMG-247`.

Sequência: quadros IMG-246 e IMG-247, mesmas mãos e mesma bancada (gerar na mesma conversa, em ordem).

#### IMG-246 · L3 · Substrato, passo 1 de 6 (Peneire cada material sozinho) · 4:3

Arquivo: `IMG-246.jpg` (em `src/assets/generated/`)
Onde entra: `substrato.mdx` (pt, en, es), `<Step pending="IMG-246">`, passo 1 "Peneire cada material sozinho".
Sequência: IMG-246 e IMG-247.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two adult hands without rings shake a round wooden-framed sieve with square metal mesh over a plastic bucket. The sieve holds crushed terracotta roof tile in orange-red angular grains; fine reddish dust and small grains fall through into the bucket, while the larger grains stay on the mesh. Beside the bucket, on a plain wooden workbench, stand a second sieve with a finer mesh and two small separate heaps: coarse grey river sand and dark leaf compost, not yet mixed. Three-quarter view from slightly above. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-247 · L3 · Substrato, passo 4 de 6 (Meça em volume e misture) · 4:3

Arquivo: `IMG-247.jpg` (em `src/assets/generated/`)
Onde entra: `substrato.mdx` (pt, en, es), `<Step pending="IMG-247">`, passo 4 "Meça em volume e misture".
Sequência: IMG-246 e IMG-247.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same two hands and wooden workbench as the previous frame. One hand pours a plastic measuring cup of sieved crushed terracotta tile into a wide plastic bucket that already holds layers of grey coarse sand and dark leaf compost; the other hand holds a small garden trowel ready to stir. Three small sieved heaps (orange tile grains, grey sand, dark compost) and a few pieces of charcoal wait on the bench, each grain clearly visible and free of dust. Three-quarter view from slightly above. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Adubação · 2 imagens

Lição `adubacao` (trilha: Iniciante 9), nos três idiomas. Ids: `IMG-324`, `IMG-325`.

#### IMG-324 · L7 · Adubação, passo 5 de 7 (Se usar adubo sólido, ponha nos cantos) · 4:3

Arquivo: `IMG-324.jpg` (em `src/assets/generated/`)
Onde entra: `adubacao.mdx` / `fertilizing.mdx` / `abonado.mdx`, `<Step pending="IMG-324">`, passo 5.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small informal-upright ficus bonsai in a shallow rectangular brown stoneware pot, seen from above at a steep angle. Adult fingers are placing a small brown crumbly cake of organic fertilizer, about the size of a hazelnut, on top of the soil in one corner of the pot; three similar cakes already sit on the surface in the other three corners, close to the rim and well away from the trunk. The cakes rest on the soil surface, not pushed in. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-325 · L7 · Adubação, passo 3 de 7 (Meça a dose) · 4:3

Arquivo: `IMG-325.jpg` (em `src/assets/generated/`)
Onde entra: `adubacao.mdx` / `fertilizing.mdx` / `abonado.mdx`, `<Step pending="IMG-325">`, passo 3.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. On a wooden bench, an adult hand holds a small plastic dosing syringe and squeezes a few drops of amber liquid fertilizer into the open top of a metal watering can full of water. A plain unlabeled bottle stands next to the can, and a small ficus bonsai in a shallow brown pot is in the background, slightly out of focus. Seen from the side at eye level with the can opening. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Pragas e doenças · 1 imagem

Lição `pragas-e-doencas` (trilha: Iniciante 13), nos três idiomas. Id: `IMG-334`. As outras pragas e doenças da
seção "Como cada um se parece" usam fotos reais do Wikimedia Commons aprovadas em 2026-12-04
(`src/data/photo-sets.yaml`); a podridão de raiz ficou sem foto, porque as candidatas só mostravam folhas murchas, e
virou ilustração.

#### IMG-334 · L7 · Doenças, podridão de raiz · 4:3

Arquivo: `IMG-334.jpg` (em `src/assets/generated/`)
Onde entra: `pragas-e-doencas.mdx` / `pests-and-diseases.mdx` / `plagas-y-enfermedades.mdx`, `<Figure pending="IMG-334">`, seção "Como cada um se parece".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two young broadleaf bonsai trees of the same kind and size, each lifted out of its shallow brown pot and lying on its side on a plain wooden bench, roots toward the viewer, seen slightly from above. On the left, a healthy root ball: many fine, firm roots, pale cream to light tan, with white growing tips, holding the gritty granular soil together. On the right, a rotting root ball: the roots are dark brown to black, limp and mushy, the outer skin of some roots slipping off to leave bare stringy cores, few fine roots left, the soil wet, dark and clumped; its leaves droop and are slightly yellow, while the healthy tree's leaves are upright and green. Both empty pots stand behind the trees. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Frente e desenho · 2 imagens

Lição `frente-e-desenho` (trilha: Intermediário 1), nos três idiomas. Ids: `IMG-280`, `IMG-281`.

#### IMG-280 · L5 · Frente e desenho, passo 2 de 7 (Gire na altura dos olhos) · 4:3

Arquivo: `IMG-280.jpg` (em `src/assets/generated/`)
Onde entra: `frente-e-desenho.mdx` (pt, en, es), `<Step pending="IMG-280">`, passo 2 "Gire na altura dos olhos".
Sequência: com IMG-281, mesma árvore e mesmo vaso (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young informal upright Chinese elm pre-bonsai, about 40 cm tall, with a thick flaring base and exposed surface roots, planted in a plain brown plastic training pot that sits on a small wooden turntable on a workbench. Two adult hands hold the rim of the pot and turn it slowly. The viewpoint is low, at the height of the base of the trunk, as if the viewer's eyes were level with the roots. Some soil has been brushed away from the base so the roots are visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-281 · L5 · Frente e desenho, passo 5 de 7 (Teste a inclinação) · 4:3

Arquivo: `IMG-281.jpg` (em `src/assets/generated/`)
Onde entra: `frente-e-desenho.mdx` (pt, en, es), `<Step pending="IMG-281">`, passo 5 "Teste a inclinação".
Sequência: com IMG-280, mesma árvore e mesmo vaso.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same young informal upright Chinese elm pre-bonsai and same plain brown plastic training pot as the previous frame, now seen exactly from the side on a workbench. A small wooden wedge is pushed under the back of the pot, so the whole tree leans gently forward toward the right side of the picture, where the viewer would stand; the top of the crown is directly above the front rim of the pot. One adult hand steadies the pot, the other holds the wedge. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Do viveiro ao pré-bonsai · 2 imagens

Lição `do-viveiro-ao-pre-bonsai` (trilha: Intermediário 2), nos três idiomas. Ids: `IMG-282`, `IMG-283`.

#### IMG-282 · L5 · Do viveiro ao pré-bonsai, passo 3 de 6 (Encurte o tronco) · 4:3

Arquivo: `IMG-282.jpg` (em `src/assets/generated/`)
Onde entra: `do-viveiro-ao-pre-bonsai.mdx` (pt, en, es), `<Step pending="IMG-282">`, passo 3 "Encurte o tronco".
Sequência: com IMG-283, mesma muda, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A nursery-grown juniper shrub about 70 cm tall in a black plastic nursery pot on a workbench, with a straight vertical tapering main trunk about 3 cm thick. About one third of the way up, a healthy leafy side branch leaves the trunk toward the left side of the picture; it is untouched. Higher up, between that side branch and the upper crown, a small folding pruning saw held by a RIGHT hand coming from the right edge of the picture lies across the MAIN trunk and is cutting diagonally into the main trunk itself. A LEFT hand coming from the left edge of the picture holds the upper trunk above the saw. Seen slightly from the side. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-283 · L5 · Do viveiro ao pré-bonsai, passo 5 de 6 (Levante o novo ápice) · 4:3

Arquivo: `IMG-283.jpg` (em `src/assets/generated/`)
Onde entra: `do-viveiro-ao-pre-bonsai.mdx` (pt, en, es), `<Step pending="IMG-283">`, passo 5 "Levante o novo ápice".
Sequência: com IMG-282, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same nursery juniper in the same black plastic nursery pot as the previous frame, now shorter: the trunk ends in a fresh slanted cut, and the side branch just below the cut is being wrapped with copper-colored aluminium wire in even spirals by two adult hands and gently raised toward vertical, so it continues the line of the trunk. Seen from the front, the cut is hidden behind the new top. The wire is one continuous, unbroken strand that starts with two turns around the trunk below the branch, follows the branch without any gap and ends at its tip; no other wire ends stick out anywhere. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Poda de formação · 8 imagens

Lição `poda-de-formacao` (trilha: Intermediário 5), nos três idiomas. Ids: `IMG-229`, `IMG-230`, `IMG-231`, `IMG-232`, `IMG-233`, `IMG-234`, `IMG-235`, `IMG-236`.

#### IMG-229 · L2 · Poda de formação, passo 1 de 8 (Fotografe a árvore dos quatro lados) · 4:3

Arquivo: `IMG-229.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-229">`, passo 1.
Sequência: quadros IMG-229 a IMG-234, mesma muda de ligustro, mesmo vaso e mesmas mãos (gerar na mesma conversa,
em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An untrained nursery Chinese privet (Ligustrum sinense) about 60 cm tall, trunk about as thick as a thumb at the base with a gentle curve, crowded with many long straight branches of small opposite glossy leaves, some branches thick and too long, in a black plastic nursery pot standing on a small round turntable on a wooden table. Two hands hold a smartphone upright in front of the tree, as if taking a photo of its front; the phone screen is blank. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-230 · L2 · Poda de formação, passo 3 de 8 (Serre os galhos grossos em dois tempos) · 4:3

Arquivo: `IMG-230.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-230">`, passo 3.
Sequência: quadros IMG-229 a IMG-234, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of the lower part of an untrained nursery Chinese privet (Ligustrum sinense) with small opposite glossy leaves, its trunk rising from a black plastic nursery pot at the lower left of the picture. One thick, long low branch leaves the trunk almost horizontally toward the right. A small fine-toothed folding pruning saw, held by a right hand coming from below right, is placed UNDER the branch with its teeth pointing up, cutting upward into the underside of the branch about a hand's width from the trunk; a small notch, only a third of the way through, is visible on the bottom of the branch. A left hand rests on top of the branch further out, supporting it. Only one pot in the picture. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-231 · L2 · Poda de formação, passo 4 de 8 (Acabe rente, com o alicate côncavo) · 4:3

Arquivo: `IMG-231.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-231">`, passo 4.
Sequência: quadros IMG-229 a IMG-234, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of the trunk of a young Chinese privet (Ligustrum sinense), about as thick as a thumb, filling the centre of the picture vertically, with some small glossy leafy branches higher up and the rim of a black plastic nursery pot at the bottom. On the right side of the trunk there is a very short, stubby branch stump, only about two centimetres long, with a flat freshly sawn end; no other branch on that side. A steel concave branch cutter, held by a right hand coming from the right, has its two rounded jaws placed around the base of that stump, pressed flat against the trunk, ready to bite it off. A left hand coming from the left steadies the trunk below. Nothing floats in the air. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-232 · L2 · Poda de formação, passo 5 de 8 (Encurte os galhos longos até um ramo menor) · 4:3

Arquivo: `IMG-232.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-232">`, passo 5.
Sequência: quadros IMG-229 a IMG-234, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese privet, same pot and same hands as the other frames of this sequence. Close view of a long, thick, almost straight branch with a much thinner leafy side shoot growing outward from it about halfway along. Bonsai pruning shears are cutting the thick branch about one centimetre beyond the point where the side shoot starts, so that a short shoulder of the old branch remains above the side shoot; the long outer part of the branch, with its foliage, is just falling away. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-233 · L2 · Poda de formação, passo 6 de 8 (Sele as bordas) · 4:3

Arquivo: `IMG-233.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-233">`, passo 6.
Sequência: quadros IMG-229 a IMG-234, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same Chinese privet, same pot and same hands as the other frames of this sequence. Very close view of the large, round, slightly hollowed cut on the trunk where the thick branch was removed, its pale wood visible in the centre and a thin ring of green living bark around the edge. An index fingertip presses a soft grey-green paste along that ring of bark, covering the cut edge; the centre of the wound is only lightly covered. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-234 · L2 · Poda de formação, passo 8 de 8 (Um ano depois, tire o ombro) · 4:3

Arquivo: `IMG-234.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Step pending="IMG-234">`, passo 8.
Sequência: quadros IMG-229 a IMG-234, mesma muda, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same Chinese privet one year later, now fuller and more compact in the same black plastic pot, with the large trunk wound partly closed by a rolled ring of bark. Close view of the shortened branch from the earlier frame: the side shoot has become thick and woody and is now the tip of the branch, and the short old shoulder sits just above where it starts. A concave branch cutter removes that shoulder at a diagonal that follows the line of the new tip. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-235 · L2 · Poda de formação, "Erros comuns", certo: conífera encurtada com folhagem · 1:1

Arquivo: `IMG-235.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Compare good={{ pending: 'IMG-235' }}>`, seção "Erros comuns".
Par com IMG-236: mesmo galho e mesmo enquadramento, mudando só o ponto do corte.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close side view of one branch of a young juniper bonsai (Juniperus chinensis) with scale-like blue-green foliage, growing out of a trunk at the left edge of the frame. The branch has been shortened: it now ends in a healthy tuft of green foliage at its tip, and smaller green tufts remain along its length; the small clean cut is just beyond the last tuft. The bark is reddish-brown and healthy. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### IMG-236 · L2 · Poda de formação, "Erros comuns", errado: conífera cortada até a madeira nua · 1:1

Arquivo: `IMG-236.jpg` (em `src/assets/generated/`)
Onde entra: `poda-de-formacao.mdx` (pt, en, es), `<Compare bad={{ pending: 'IMG-236' }}>`, seção "Erros comuns".
Par com IMG-235: mesmo galho e mesmo enquadramento, mudando só o ponto do corte.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same close side view of the same juniper branch growing from a trunk at the left edge of the frame, but this time it has been cut back to a bare section with no foliage left at all: a leafless stick of branch ending in a cut, its bark turning dull grey and slightly wrinkled as it dries. The rest of the trunk keeps its healthy blue-green foliage out of focus in the background. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Estilos em detalhe · 5 imagens

Lição `estilos-em-detalhe` (trilha: Intermediário 7), nos três idiomas. Ids: `IMG-290`, `IMG-291`, `IMG-292`, `IMG-293`, `IMG-294`.

#### IMG-290 · L5 · Estilos em detalhe, Cascata e semicascata, passo 2 de 5 (Arame e desça o tronco) · 4:3

Arquivo: `IMG-290.jpg` (em `src/assets/generated/`)
Onde entra: `estilos-em-detalhe.mdx` (pt, en, es), `<Step pending="IMG-290">`, "Arame e desça o tronco".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A prostrate juniper with a flexible trunk about 2 cm thick, planted in a tall, deep square brown unglazed cascade pot on the edge of a workbench. The trunk is wrapped in copper wire in even spirals; two adult hands bend it down over the rim of the pot at about 45 degrees, so the trunk starts to fall below the rim. Seen from the front of the pot, slightly from the side. Every wire on the tree is one continuous, unbroken strand that can be followed from its anchor to its single cut end at the tip of the wired part; no wire ends stick out from the middle of the trunk or of a branch, and there are no loose scraps of wire on the tree. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-291 · L5 · Estilos em detalhe, Bunjin, passo 3 de 5 (Contrabalance) · 4:3

Arquivo: `IMG-291.jpg` (em `src/assets/generated/`)
Onde entra: `estilos-em-detalhe.mdx` (pt, en, es), `<Step pending="IMG-291">`, "Contrabalance".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An old juniper with a long, slender, bare curving trunk about 50 cm tall and a single branch of foliage near the top, planted tilted in a small round shallow unglazed pot; the top of the trunk above the branch is a bleached white deadwood spike. Two adult hands wrap copper wire on the single foliage branch and bend it downward, to the side opposite the lean of the trunk. The wire is one continuous, unbroken strand: anchored with two turns around the trunk, it follows the branch without any gap and ends at its tip; no other wire ends stick out anywhere. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-292 · L5 · Estilos em detalhe, Raiz exposta, passo 2 de 4 (Monte o tubo) · 4:3

Arquivo: `IMG-292.jpg` (em `src/assets/generated/`)
Onde entra: `estilos-em-detalhe.mdx` (pt, en, es), `<Step pending="IMG-292">`, "Monte o tubo".
Sequência: IMG-292 e IMG-293, mesma árvore e mesmo tubo (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young trident maple, about 25 cm tall, bare-rooted, with several long roots. Its long roots lie parallel inside one half of a white PVC pipe, about 10 cm wide, cut lengthwise and partly filled with gritty bonsai soil; the other half of the pipe lies beside it on the workbench. Two adult hands spread the roots along the soil in the open half-pipe. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-293 · L5 · Estilos em detalhe, Raiz exposta, passo 4 de 4 (Exponha aos poucos) · 4:3

Arquivo: `IMG-293.jpg` (em `src/assets/generated/`)
Onde entra: `estilos-em-detalhe.mdx` (pt, en, es), `<Step pending="IMG-293">`, "Exponha aos poucos".
Sequência: IMG-292 e IMG-293, mesma árvore e mesmo tubo (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same young trident maple as the previous frame, now standing upright: the white PVC pipe tied with wire is buried at its lower end in a large plastic training pot. The top part of the pipe has been cut away, and one adult hand removes a thin layer of soil from the top with a chopstick, revealing the upper part of several thick parallel roots below the trunk. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-294 · L5 · Estilos em detalhe, Vassoura, passo 2 de 4 (Envolva o topo) · 4:3

Arquivo: `IMG-294.jpg` (em `src/assets/generated/`)
Onde entra: `estilos-em-detalhe.mdx` (pt, en, es), `<Step pending="IMG-294">`, "Envolva o topo".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A young Chinese elm with a straight trunk about 4 cm thick, recently cut across with a V-shaped cut slightly off center at the top, no branches left, planted in a plastic training pot. Two adult hands wrap a band of natural raffia tightly around the trunk just below the cut. A few tiny buds are visible near the top. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Florestas e rochas · 7 imagens

Lição `florestas-e-rochas` (trilha: Intermediário 8), nos três idiomas. Ids: `IMG-351`, `IMG-352`, `IMG-353`, `IMG-354`, `IMG-355`, `IMG-356`, `IMG-357`.

#### IMG-351 · L8 · Florestas e rochas, floresta passo 1 de 7 (Separe e ordene as mudas) · 4:3

Arquivo: `IMG-351.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-351">`, passo 1 "Separe e ordene as mudas".
Sequência: quadros IMG-351 a IMG-354, mesmas mudas, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three-quarter view from slightly above of a wooden workbench. Seven young Chinese elm saplings with bare-root, freshly washed root systems lie side by side in a row, sorted from the thickest trunk (about 2 cm, 40 cm tall) on the left to the thinnest (pencil-thin, 20 cm tall) on the right; each has small serrated leaves and slender upright trunks. Two adult hands are moving the thickest sapling to the head of the row. Behind them sits an empty wide, shallow, unglazed brown oval bonsai pot about 45 cm long, with plastic mesh over the drainage holes and loose aluminium tie-down wires sticking up, plus a small heap of granular soil and a pair of root scissors. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-352 · L8 · Florestas e rochas, floresta passo 3 de 7 (Plante a principal) · 4:3

Arquivo: `IMG-352.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-352">`, passo 3 "Plante a principal".
Sequência: quadros IMG-351 a IMG-354, mesmas mudas, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same workbench, same seven young Chinese elm saplings, same wide shallow unglazed brown oval bonsai pot and same hands as the other frames of this sequence, seen from the front at a slight angle from above. The pot now holds a thin layer of granular soil. One hand holds the thickest sapling upright in the pot, placed about one third of the way in from the left end and slightly towards the front edge, while the other hand twists an aluminium tie-down wire over its flattened root ball. The six thinner saplings still lie on the bench behind the pot, in order of size. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-353 · L8 · Florestas e rochas, floresta passo 4 de 7 (Ponha a segunda e depois as outras) · 4:3

Arquivo: `IMG-353.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-353">`, passo 4 "Ponha a segunda e depois as outras".
Sequência: quadros IMG-351 a IMG-354, mesmas mudas, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same workbench, same Chinese elm saplings, same shallow unglazed brown oval bonsai pot and same hands as the other frames of this sequence, same camera angle. The thickest sapling already stands firm one third of the way in from the left. One hand is setting the second-thickest sapling close beside it, its trunk leaning gently outwards to the right. Two thin saplings already stand further back and to the left, at uneven distances, and the three thinnest still lie on the bench. No trunk stands directly behind another. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-354 · L8 · Florestas e rochas, floresta passo 7 de 7 (Complete, cubra com musgo e regue) · 4:3

Arquivo: `IMG-354.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-354">`, passo 7 "Complete, cubra com musgo e regue".
Sequência: quadros IMG-351 a IMG-354, mesmas mudas, mesmo vaso e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same workbench, same shallow unglazed brown oval bonsai pot and same hands as the other frames of this sequence, same camera angle. All seven Chinese elm saplings now stand in the pot as a small forest: the thickest one third of the way in from the left and slightly forward, the thinner ones set back towards the rear and the sides at uneven spacings, the whole group forming an uneven triangle; inner branches have been removed. Both hands are pressing small pads of green cushion moss onto the soil between the trunks, and a hand mister rests on the bench beside the pot. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-355 · L8 · Florestas e rochas, plantado na rocha passo 1 de 4 (Cole as âncoras) · 4:3

Arquivo: `IMG-355.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-355">`, passo 1 "Cole as âncoras" (plantado na rocha).
Sequência: quadros IMG-355 a IMG-357, mesma pedra e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three-quarter view from above of a flat, dark grey granite slab about 40 cm long and 4 cm thick, with rough chiselled edges and a shallow hollow carved in the middle of its top surface, resting on a wooden workbench. Inside the hollow, four short pieces of thin aluminium wire folded in half form small loops whose bases are fixed to the stone with small dabs of grey epoxy putty; their two loose ends stick up. Two adult hands press the putty of the last loop into place. A small tub of epoxy putty and a coil of aluminium wire lie beside the slab. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-356 · L8 · Florestas e rochas, plantado na rocha passo 2 de 4 (Faça a mureta) · 4:3

Arquivo: `IMG-356.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-356">`, passo 2 "Faça a mureta" (plantado na rocha).
Sequência: quadros IMG-355 a IMG-357, mesma pedra e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same dark grey granite slab, same glued aluminium wire loops and same hands as the other frames of this sequence, same camera angle. The fingers roll and press finger-thick rolls of moist reddish-brown clay around the rim of the hollow, building a low continuous wall about 2 cm high that encloses the wire loops. A lump of moist clay sits on the bench beside the slab. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-357 · L8 · Florestas e rochas, plantado na rocha passo 4 de 4 (Cubra com musgo) · 4:3

Arquivo: `IMG-357.jpg` (em `src/assets/generated/`)
Onde entra: `florestas-e-rochas.mdx` (pt, en, es), `<Step pending="IMG-357">`, passo 4 "Cubra com musgo" (plantado na rocha).
Sequência: quadros IMG-355 a IMG-357, mesma pedra e mesmas mãos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Same dark grey granite slab, same clay wall and same hands as the other frames of this sequence, same camera angle. Inside the clay wall, a small group of five young Chinese elm saplings of different heights now grows in dark granular soil, the tallest one third of the way in from the left; thin aluminium wires from the glued loops cross over their roots. Both hands are laying pads of green cushion moss over the soil and the clay wall, so that the wall disappears under the moss. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Floríferas e frutíferas · 5 imagens

Lição `floriferas-e-frutiferas` (trilha: Intermediário 9), nos três idiomas. Ids: `IMG-346`, `IMG-347`, `IMG-348`, `IMG-349`, `IMG-350`.

#### IMG-346 · L8 · Floríferas e frutíferas, passo 1 de 7 (Marque onde saíram as flores) · 4:3

Arquivo: `IMG-346.jpg` (em `src/assets/generated/`)
Onde entra: `floriferas-e-frutiferas.mdx` (pt, en, es), `<Step pending="IMG-346">`, passo 1 "Marque onde saíram as flores".
Sequência: quadros IMG-346 a IMG-350, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three-quarter view of a dwarf pomegranate bonsai about 35 cm tall in informal upright style, with a twisted, fissured grey-brown trunk, small narrow glossy leaves on reddish stalks, in a fairly deep unglazed brown rectangular pot, in full bloom with bright scarlet, crinkled single flowers at the tips of short twigs. An adult hand ties a small loop of coloured ribbon around the base of one flowering twig; another ribbon is already tied on a twig nearby. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-347 · L8 · Floríferas e frutíferas, passo 2 de 7 (Garanta a polinização) · 4:3

Arquivo: `IMG-347.jpg` (em `src/assets/generated/`)
Onde entra: `floriferas-e-frutiferas.mdx` (pt, en, es), `<Step pending="IMG-347">`, passo 2 "Garanta a polinização".
Sequência: quadros IMG-346 a IMG-350, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of one branch of a dwarf pomegranate bonsai about 35 cm tall in informal upright style, with a twisted, fissured grey-brown trunk, small narrow glossy leaves on reddish stalks, in a fairly deep unglazed brown rectangular pot, in morning light, with three open scarlet flowers showing their yellow stamens. An adult hand moves a small soft watercolour brush from the centre of one flower towards the centre of the next, with a faint dusting of yellow pollen on the bristles. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-348 · L8 · Floríferas e frutíferas, passo 3 de 7 (Regue sem molhar as flores) · 4:3

Arquivo: `IMG-348.jpg` (em `src/assets/generated/`)
Onde entra: `floriferas-e-frutiferas.mdx` (pt, en, es), `<Step pending="IMG-348">`, passo 3 "Regue sem molhar as flores".
Sequência: quadros IMG-346 a IMG-350, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Side view of a dwarf pomegranate bonsai about 35 cm tall in informal upright style, with a twisted, fissured grey-brown trunk, small narrow glossy leaves on reddish stalks, in a fairly deep unglazed brown rectangular pot, in flower, on a wooden bench. A hand holds a small watering can with a long fine spout, reaching under the crown so that a gentle stream falls only on the soil surface at the edge of the pot; the flowers and leaves above stay dry. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-349 · L8 · Floríferas e frutíferas, passo 5 de 7 (Desbaste os frutos) · 4:3

Arquivo: `IMG-349.jpg` (em `src/assets/generated/`)
Onde entra: `floriferas-e-frutiferas.mdx` (pt, en, es), `<Step pending="IMG-349">`, passo 5 "Desbaste os frutos".
Sequência: quadros IMG-346 a IMG-350, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of one branch of a dwarf pomegranate bonsai about 35 cm tall in informal upright style, with a twisted, fissured grey-brown trunk, small narrow glossy leaves on reddish stalks, in a fairly deep unglazed brown rectangular pot, after flowering, carrying three small round green young pomegranates, each still crowned by its dried calyx. Fine pointed bonsai scissors held by an adult hand are cutting the stalk of one of the three fruits; a fruit already removed lies on the soil. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-350 · L8 · Floríferas e frutíferas, passo 7 de 7 (Dê o descanso e a reserva de outono) · 4:3

Arquivo: `IMG-350.jpg` (em `src/assets/generated/`)
Onde entra: `floriferas-e-frutiferas.mdx` (pt, en, es), `<Step pending="IMG-350">`, passo 7 "Dê o descanso e a reserva de outono".
Sequência: quadros IMG-346 a IMG-350, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three-quarter view of a dwarf pomegranate bonsai about 35 cm tall in informal upright style, with a twisted, fissured grey-brown trunk, small narrow glossy leaves on reddish stalks, in a fairly deep unglazed brown rectangular pot, in autumn, with no fruit left and some leaves turning yellow. An adult hand sprinkles a small spoonful of pale bone meal around the edge of the soil surface, away from the trunk. A small open jar of bone meal sits on the bench. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Vasos · 4 imagens

Lição `vasos` (trilha: Intermediário 10), nos três idiomas. Ids: `IMG-248`, `IMG-249`, `IMG-250`, `IMG-251`.

Sequência: quadros IMG-248 e IMG-249, mesmo vaso e mesmas mãos (gerar na mesma conversa, em ordem). O vaso é o
mesmo da sequência do transplante (shallow unglazed dark-brown rectangular bonsai pot, about 20 cm long).

#### IMG-248 · L3 · Vasos, passo 6 de 7 (Prenda a tela) · 4:3

Arquivo: `IMG-248.jpg` (em `src/assets/generated/`)
Onde entra: `vasos.mdx` (pt, en, es), `<Step pending="IMG-248">`, passo 6 "Prenda a tela".
Sequência: IMG-248 e IMG-249.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A shallow unglazed dark-brown rectangular bonsai pot, about 20 cm long, tipped on its long side on a plain wooden workbench so both the inside floor and the underside with its small feet are visible. One adult hand holds a small square of green plastic mesh over the large central drainage hole from the inside; the other hand pushes the two legs of a U-shaped piece of aluminum wire through the mesh and the hole, and their ends show underneath, about to be bent flat against the bottom. A spool of aluminum wire and small wire cutters lie beside the pot. Close three-quarter view. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-249 · L3 · Vasos, passo 7 de 7 (Passe os arames de amarração) · 4:3

Arquivo: `IMG-249.jpg` (em `src/assets/generated/`)
Onde entra: `vasos.mdx` (pt, en, es), `<Step pending="IMG-249">`, passo 7 "Passe os arames de amarração".
Sequência: IMG-248 e IMG-249.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same shallow unglazed dark-brown rectangular bonsai pot, now standing on its feet and seen almost straight from above on the wooden workbench. Green plastic mesh is fixed over the drainage hole. One long aluminum wire runs under the pot and its two ends come up through two small tie holes near opposite corners, rising well above the pot and resting loosely over the rim, ready to be twisted over a root ball. One hand gently pulls one end up to check that it slides. The pot is empty, with no soil and no gravel. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

Par certo × errado: IMG-250 e IMG-251, mesma árvore, mesmo enquadramento, mesmo fundo; muda só o vaso.

#### IMG-250 · L3 · Vasos, erros comuns (certo: vaso proporcional) · 1:1

Arquivo: `IMG-250.jpg` (em `src/assets/generated/`)
Onde entra: `vasos.mdx` (pt, en, es), `<Compare good={{ pending: 'IMG-250' }}>`, seção "Erros comuns".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small informal-upright Chinese juniper bonsai, about 30 cm tall, with a reddish-brown trunk 3 cm thick at the base, gentle curves and dense blue-green foliage pads, seen straight from the front at eye level. It sits slightly off center in a shallow unglazed dark-brown rectangular bonsai pot whose length is about two thirds of the tree's height and whose depth is about the thickness of the trunk base, with small feet. The tree clearly dominates the composition. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### IMG-251 · L3 · Vasos, erros comuns (errado: vaso grande demais) · 1:1

Arquivo: `IMG-251.jpg` (em `src/assets/generated/`)
Onde entra: `vasos.mdx` (pt, en, es), `<Compare bad={{ pending: 'IMG-251' }}>`, seção "Erros comuns".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small informal-upright Chinese juniper bonsai, about 30 cm tall, with a reddish-brown trunk 3 cm thick at the base, gentle curves and dense blue-green foliage pads, seen straight from the front at eye level with the same framing. This time it sits in an oversized deep unglazed dark-brown rectangular pot almost as long as the tree is tall and about three times deeper than the trunk is thick, so the pot looks heavy and the tree looks small, like a nursery seedling. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Método Hidaka · 2 imagens

Lição `metodo-hidaka` (trilha: Intermediário 11), nos três idiomas. Ids: `IMG-378`, `IMG-379`.

IMG-378 e IMG-379 são quadros do mesmo `<Steps>` (passos 3 e 5), com as mesmas mudas de pinheiro-negro e os mesmos
potes plásticos rasos. Gerar na mesma conversa, em ordem.

#### IMG-378 · L9 · Método Hidaka, passo 3 de 10 (Aos 40 dias, transforme a muda em estaca) · 4:3

Arquivo: `IMG-378.jpg` (em `src/assets/generated/`)
Onde entra: `metodo-hidaka.mdx` (pt, en, es), `<Step pending="IMG-378">`, passo 3.
Sequência: IMG-378 e IMG-379, mesmas mudas e mesmos potes.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Seen from above at a slight angle: a small round black plastic pot filled with coarse beige builder's sand, with a lighter, finer circle of sand about 2.5 cm wide in its center, slightly raised. Two fingers press a tiny black pine seedling, a short pale stem with a crown of thin green needles and no roots (cut cleanly at the base), into the middle of that fine-sand circle, the needles almost touching the sand. Beside the pot, on the table, lie a wooden skewer, a short cut plastic tube and a few more seedlings in a shallow dish of water. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-379 · L9 · Método Hidaka, passo 5 de 10 (Com um ano, selecione) · 4:3

Arquivo: `IMG-379.jpg` (em `src/assets/generated/`)
Onde entra: `metodo-hidaka.mdx` (pt, en, es), `<Step pending="IMG-379">`, passo 5.
Sequência: IMG-378 e IMG-379, mesmas mudas e mesmos potes.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A row of six one-year-old black pine seedlings in the same small black plastic pots of sand, standing side by side on a bench. One hand holds a plain ballpoint pen upright beside the trunk of one seedling to compare thickness: some trunks are as thick as the pen, with dense needles, others are clearly thinner and spindly. Side view at pot height, the pen and the trunks in sharp focus. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Reestilização · 4 imagens

Lição `reestilizacao` (trilha: Avançado 2), nos três idiomas. Ids: `IMG-286`, `IMG-287`, `IMG-288`, `IMG-289`.

#### IMG-286 · L5 · Reestilização, dobra forte, passo 1 de 5 (Enrole a ráfia) · 4:3

Arquivo: `IMG-286.jpg` (em `src/assets/generated/`)
Onde entra: `reestilizacao.mdx` (pt, en, es), seção "5. Dobras fortes", `<Step pending="IMG-286">`, "Enrole a ráfia".
Sequência: quadros IMG-286 a IMG-289, mesma árvore, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An old Chinese juniper bonsai, about 60 cm tall, in a brown unglazed rectangular pot on a workbench; the focus is one thick lower branch, about 2.5 cm across, with rough reddish bark. Two adult hands wrap a damp strip of pale natural raffia tightly around the thick branch, each turn overlapping half of the previous one, covering the stretch that will be bent; the rest of the branch and its green foliage pads are visible. Close view of the branch and hands. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-287 · L5 · Reestilização, dobra forte, passo 2 de 5 (Ponha o arame) · 4:3

Arquivo: `IMG-287.jpg` (em `src/assets/generated/`)
Onde entra: `reestilizacao.mdx` (pt, en, es), seção "5. Dobras fortes", `<Step pending="IMG-287">`, "Ponha o arame".
Sequência: quadros IMG-286 a IMG-289, mesma árvore, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An old Chinese juniper bonsai, about 60 cm tall, in a brown unglazed rectangular pot on a workbench; the focus is one thick lower branch, about 2.5 cm across, with rough reddish bark. Same tree, same branch, same hands as the previous frame. The branch is already wrapped in raffia; one or two straight lengths of thick copper wire are laid along the outer side of the branch, and the hands wind a thicker copper wire in even spirals over the raffia. Close view of the branch and hands. Each wire is one continuous, unbroken strand; the spiral wire is anchored with two turns around the trunk and ends at the tip of the branch, with no ends sticking out in between. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-288 · L5 · Reestilização, dobra forte, passo 3 de 5 (Dobre em etapas) · 4:3

Arquivo: `IMG-288.jpg` (em `src/assets/generated/`)
Onde entra: `reestilizacao.mdx` (pt, en, es), seção "5. Dobras fortes", `<Step pending="IMG-288">`, "Dobre em etapas".
Sequência: quadros IMG-286 a IMG-289, mesma árvore, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An old Chinese juniper bonsai, about 60 cm tall, in a brown unglazed rectangular pot on a workbench; the focus is one thick lower branch, about 2.5 cm across, with rough reddish bark. Same tree, same branch, same hands as the previous frames. The branch, wrapped in raffia with copper wire over it, is being bent slowly downward by two hands, thumbs pressed on the inside of the curve, fingers pulling the tip; the curve is gentle, nothing is broken. Close view of the branch and hands. The spiral wire is one continuous, unbroken strand from its anchor on the trunk to the tip of the branch, with no ends sticking out in between. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-289 · L5 · Reestilização, dobra forte, passo 4 de 5 (Puxe com tensor) · 4:3

Arquivo: `IMG-289.jpg` (em `src/assets/generated/`)
Onde entra: `reestilizacao.mdx` (pt, en, es), seção "5. Dobras fortes", `<Step pending="IMG-289">`, "Puxe com tensor".
Sequência: quadros IMG-286 a IMG-289, mesma árvore, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An old Chinese juniper bonsai, about 60 cm tall, in a brown unglazed rectangular pot on a workbench; the focus is one thick lower branch, about 2.5 cm across, with rough reddish bark. Same tree and same branch as the previous frames, seen a little further back so the trunk is visible. No hands. A small metal turnbuckle on a thick guy wire links the tip of the raffia-wrapped branch to a low point on the tree's own trunk; short pieces of black rubber hose protect the bark at both anchor points. The branch has been pulled lower than in the previous frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Pinheiro-negro no Brasil · 5 imagens

Lição `pinheiro-negro-no-brasil` (trilha: Avançado 5), nos três idiomas. Ids: `IMG-310`, `IMG-311`, `IMG-312`, `IMG-313`, `IMG-314`.

#### IMG-310 · L6 · Pinheiro-negro, ano do formado, passo 2 de 7 (Corte o broto do ano, mekiri) · 4:3

Arquivo: `IMG-310.jpg` (em `src/assets/generated/`)
Onde entra: `pinheiro-negro-no-brasil.mdx` (pt, en, es), `<Step pending="IMG-310">`, passo "Dezembro a fevereiro".
Sequência: quadros IMG-310 a IMG-312, mesmo galho de pinheiro-negro e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of one branch tip of a Japanese black pine bonsai with dark grey flaky bark. Below, a whorl of last year's dark green, stiff paired needles; above it, this year's mature shoot, about eight centimetres long, with fresh lighter green needles spreading out. A hand holds slim, fine-tipped bonsai scissors and cuts the new shoot right at its base, just above last year's needles, leaving a stub only one or two millimetres long; the cut shoot is falling away. Camera at branch height, from the side. Same branch and hands in all frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-311 · L6 · Pinheiro-negro, ano do formado, passo 4 de 7 (Escolha os brotos novos, mekaki) · 4:3

Arquivo: `IMG-311.jpg` (em `src/assets/generated/`)
Onde entra: `pinheiro-negro-no-brasil.mdx` (pt, en, es), `<Step pending="IMG-311">`, passo "Março: escolha os brotos
novos".
Sequência: quadros IMG-310 a IMG-312.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same Japanese black pine branch tip about a month later. At the tiny stub left by the cut, a small cluster of four new pale green buds, each about half a centimetre long, has appeared among last year's dark needles. Fine steel tweezers pinch off the bud pointing straight up; one bud pointing down has already been removed and lies on the paper below, and the two buds pointing left and right remain. Same camera angle, same branch and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-312 · L6 · Pinheiro-negro, ano do formado, passo 6 de 7 (Tire as agulhas velhas) · 4:3

Arquivo: `IMG-312.jpg` (em `src/assets/generated/`)
Onde entra: `pinheiro-negro-no-brasil.mdx` (pt, en, es), `<Step pending="IMG-312">`, passo "Abril e maio".
Sequência: quadros IMG-310 a IMG-312.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same Japanese black pine branch in autumn. Two short new shoots now carry fresh, short dark green needles. Below them, on the older part of the branch, last year's needles are dull and turning yellow. Fine steel tweezers grip a pair of yellowing old needles and pull them downward, away from the branch; a small pile of pulled old needles lies on the paper below. The branch is visibly more open, with light reaching the bark. Same camera angle, same branch and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-313 · L6 · Pinheiro-negro, dobra forte, passo 1 de 4 (Enrole ráfia molhada) · 4:3

Arquivo: `IMG-313.jpg` (em `src/assets/generated/`)
Onde entra: `pinheiro-negro-no-brasil.mdx` (pt, en, es), `<Step pending="IMG-313">`, passo 1 da dobra de galho grosso.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of a thick, rough-barked branch of an old Japanese black pine bonsai, about four centimetres in diameter, leaving the trunk at the left edge of the frame, with dark green needle tufts at its far end. Two adult hands wrap a long strip of wet, pale straw-coloured raffia tightly around the branch in overlapping turns, covering the stretch near the trunk that will be bent; a shallow bowl of water with more soaking raffia sits on the table below. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-314 · L6 · Pinheiro-negro, transplante e micorriza · 4:3

Arquivo: `IMG-314.jpg` (em `src/assets/generated/`)
Onde entra: `pinheiro-negro-no-brasil.mdx` (pt, en, es), `<Figure pending="IMG-314">`, seção "Transplante e micorriza".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A small Japanese black pine bonsai lifted out of its pot and lying on its side on a work table, its root ball partly opened. Among the brown roots and granular soil, a dense white felt and fine white threads of mycorrhizal fungus are clearly visible. One hand uses a wooden chopstick to loosen the outer roots; the other hand drops a handful of this white-threaded old soil into a small clay bowl to keep it. The empty unglazed bonsai pot stands nearby. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Juníperos · 5 imagens

Lição `juniperos` (trilha: Avançado 6), nos três idiomas. Ids: `IMG-315`, `IMG-316`, `IMG-317`, `IMG-318`, `IMG-319`.

#### IMG-315 · L6 · Juníperos, manutenção da almofada, passo 1 de 5 (Pince o que passou do contorno) · 4:3

Arquivo: `IMG-315.jpg` (em `src/assets/generated/`)
Onde entra: `juniperos.mdx` (pt, en, es), `<Step pending="IMG-315">`, passo 1 da manutenção de uma almofada.
Sequência: quadros IMG-315 e IMG-316, mesmo junípero e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of one rounded foliage pad of a shimpaku juniper bonsai, dense bright green scale foliage on a reddish-brown branch, seen from the side. A single soft new shoot, lighter green and longer than the rest, sticks out beyond the rounded outline of the pad. The left hand gently holds the base of the twig; the thumb and forefinger of the right hand grip the protruding shoot by its fingertips and pull it out, leaving the other scale tips whole and intact. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-316 · L6 · Juníperos, manutenção da almofada, passo 2 de 5 (Limpe por baixo) · 4:3

Arquivo: `IMG-316.jpg` (em `src/assets/generated/`)
Onde entra: `juniperos.mdx` (pt, en, es), `<Step pending="IMG-316">`, passo 2 da manutenção de uma almofada.
Sequência: quadros IMG-315 e IMG-316.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same shimpaku juniper branch, now seen from slightly below and to the side. Several thin twigs of scale foliage hang down from the underside of the branch. A hand holds slim fine-tipped bonsai scissors and cuts one of these hanging twigs at its base, flush with the branch; two twigs already removed lie on the paper below. The upper surface of the pad, with foliage tips pointing upward, stays untouched. Same branch and hands as the previous frame of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-317 · L6 · Juníperos, dobra forte, passo 1 de 4 (Arame grosso ao longo do galho e ráfia) · 4:3

Arquivo: `IMG-317.jpg` (em `src/assets/generated/`)
Onde entra: `juniperos.mdx` (pt, en, es), `<Step pending="IMG-317">`, passo 1 da dobra forte.
Sequência: quadros IMG-317 e IMG-318, mesmo junípero, mesmo galho e mesmas mãos (gerar na mesma conversa, em ordem).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A juniper bonsai in a plastic training pot with a thick, straight side branch about two and a half centimetres in diameter, leaving the trunk horizontally, with green scale foliage at its far end. A heavy copper wire lies straight along the top of the branch, from the trunk to the middle of the branch. Two hands wrap long strips of wet, pale straw-coloured raffia tightly around the branch and the copper wire together, in overlapping spiral turns, working from the trunk outward. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-318 · L6 · Juníperos, dobra forte, passo 2 de 4 (Arame por cima e dobre devagar) · 4:3

Arquivo: `IMG-318.jpg` (em `src/assets/generated/`)
Onde entra: `juniperos.mdx` (pt, en, es), `<Step pending="IMG-318">`, passo 2 da dobra forte.
Sequência: quadros IMG-317 e IMG-318.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper and the same thick branch, now fully wrapped in raffia, with a thick copper wire coiled in an even spiral over the raffia and anchored around the trunk. Both hands hold the branch: the thumbs press on the inside of the curve while the fingers pull the far end gently downward, and the branch shows a smooth, moderate downward curve. Same pot, branch and hands as the previous frame of this sequence. The spiral wire is one continuous, unbroken strand from its anchor on the trunk to the tip of the branch, with no ends sticking out in between. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-319 · L6 · Juníperos, teste do papel para o ácaro · 4:3

Arquivo: `IMG-319.jpg` (em `src/assets/generated/`)
Onde entra: `juniperos.mdx` (pt, en, es), `<Figure pending="IMG-319">`, seção "Ácaro e outras pragas".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A hand holds a branch of a juniper bonsai with scale foliage and shakes it over a plain sheet of white paper laid on a wooden table beside the pot. On the paper, many tiny dark reddish specks are scattered, a few of them with faint motion trails as if crawling; a few bits of dry brown foliage also lie on the paper. Some foliage tips on the branch look dull and greyish. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Satsuki · 6 imagens

Lição `satsuki` (trilha: Avançado 7), nos três idiomas. Ids: `IMG-340`, `IMG-341`, `IMG-342`, `IMG-343`, `IMG-344`, `IMG-345`.

#### IMG-340 · L8 · Satsuki, depois da floração passo 1 de 7 (Tire todas as flores com 70% a 80% abertas) · 4:3

Arquivo: `IMG-340.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Step pending="IMG-340">`, passo 1 de "Passo a passo: depois da floração".
Sequência: quadros IMG-340 a IMG-344, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up from the front of one branch of a satsuki azalea bonsai about 40 cm tall in informal upright style, with a thick tapering grey-brown trunk with fine flaking bark, in a shallow unglazed brown oval pot, in late bloom. Most flowers are open: large pink flowers with white edges and a few red-striped ones; some are fading and limp. Adult fingers pinch off one faded flower together with its green stalk and the pistil at its centre, leaving the small dark leaves behind. A few removed flowers lie on the soil. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-341 · L8 · Satsuki, depois da floração passo 3 de 7 (Deixe dois brotos por ponta) · 4:3

Arquivo: `IMG-341.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Step pending="IMG-341">`, passo 3 de "Passo a passo: depois da floração".
Sequência: quadros IMG-340 a IMG-344, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up of the tip of one branch of a satsuki azalea bonsai about 40 cm tall in informal upright style, with a thick tapering grey-brown trunk with fine flaking bark, in a shallow unglazed brown oval pot, now without flowers. At the branch tip, a whorl of five fresh light-green shoots radiates outwards. Fine pointed bonsai scissors held by an adult hand are cutting away one of the extra shoots at its base; two shoots of similar size, forming a V-shaped fork, are left. Two cut shoots lie on the soil below. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-342 · L8 · Satsuki, depois da floração passo 5 de 7 (Arame o que precisa mudar de lugar) · 4:3

Arquivo: `IMG-342.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Step pending="IMG-342">`, passo 5 de "Passo a passo: depois da floração".
Sequência: quadros IMG-340 a IMG-344, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three-quarter view of a satsuki azalea bonsai about 40 cm tall in informal upright style, with a thick tapering grey-brown trunk with fine flaking bark, in a shallow unglazed brown oval pot, freshly pruned so that its crown looks sparse, each twig ending in two short shoots with two leaves. One hand winds thin aluminium wire wrapped in brown paper tape around a secondary branch at about 45 degrees, while the thumb of the other hand supports the base of that branch from underneath. A small coil of paper-wrapped wire lies on the bench. Same tree and hands as the other frames of this sequence. The wire is one continuous, unbroken strand: anchored with a turn around the parent branch, it follows the secondary branch without any gap, and its other end is still held in the winding hand; no other wire ends stick out anywhere. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-343 · L8 · Satsuki, depois da floração passo 6 de 7 (Transplante, se for o ano) · 4:3

Arquivo: `IMG-343.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Step pending="IMG-343">`, passo 6 de "Passo a passo: depois da floração".
Sequência: quadros IMG-340 a IMG-344, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Side view on a wooden workbench of the same satsuki azalea, lifted out of its shallow oval pot and laid on its side. Its root ball is a dense mat of extremely fine, hair-like light-brown roots; the bottom third has been sliced flat and four V-shaped wedges have been cut into the sides of the root mass, like slices removed from a cake. A root hook and a root knife lie beside it, and the empty pot with fresh mesh and a heap of pale granular acidic soil mix with bark pieces sits behind. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-344 · L8 · Satsuki, desbaste de botões passo 1 de 4 (Deixe um botão por ponta) · 4:3

Arquivo: `IMG-344.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Step pending="IMG-344">`, passo 1 de "Passo a passo: desbaste de botões no inverno".
Sequência: quadros IMG-340 a IMG-344, mesma árvore e mesmas mãos (gerar na mesma conversa, em ordem, usando o quadro anterior como referência).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close-up in winter of a foliage pad of a satsuki azalea bonsai about 40 cm tall in informal upright style, with a thick tapering grey-brown trunk with fine flaking bark, in a shallow unglazed brown oval pot. The small leaves are dark green, some tinged reddish, and each twig tip carries a plump round flower bud. At one tip there are three buds; fine bonsai tweezers held by an adult hand are removing the bud that points downwards, leaving one bud pointing outwards. On the neighbouring tips, single buds already line up at the same height. Same tree and hands as the other frames of this sequence. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-345 · L8 · Satsuki, figura de abertura · 4:5

Arquivo: `IMG-345.jpg` (em `src/assets/generated/`)
Onde entra: `satsuki.mdx` (pt, en, es), `<Figure pending="IMG-345">` no início da lição.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Front view of a mature satsuki azalea bonsai about 50 cm tall in informal upright style, with a thick, tapering, gently curving grey-brown trunk and a wide, flaring root base, in a shallow unglazed brown oval pot on a simple wooden stand. The rounded crown is divided into broad foliage pads completely covered with large flowers arranged in neat horizontal tiers, without overlapping: most are pink with a white edge, some white with red flecks and stripes, and one branch on the right carries solid red flowers. Small dark green leaves show between the flowers. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

### Coleta responsável · 4 imagens

Lição `coleta-responsavel` (trilha: Avançado 8), nos três idiomas. Ids: `IMG-368`, `IMG-369`, `IMG-370`, `IMG-371`.

Sequência: IMG-368 (coleta, passo 3) e IMG-369 a IMG-371 (pós-coleta, passos 1 a 3). Mesma árvore em todos e na
`IMG-031`, que já existe: um junípero baixo e retorcido, tronco de uns 8 cm na base, com um pequeno jin no ápice.
Gerar na mesma conversa, em ordem, usando a `IMG-031` como referência.

#### IMG-368 · L9 · Coleta responsável, coleta passo 3 de 8 (Primeira visita: corte metade das raízes) · 4:3

Arquivo: `IMG-368.jpg` (em `src/assets/generated/`)
Onde entra: `coleta-responsavel.mdx` (pt, en, es), primeiro `<Steps>`, `<Step pending="IMG-368">`, passo 3.
Sequência: IMG-368 a IMG-371, mesma árvore da IMG-031.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A low, twisted juniper growing in rocky pasture ground, trunk about 8 cm thick at the base, with a small bleached deadwood tip at the apex. A flat garden spade is pushed vertically into the soil in a half-circle arc on one side of the tree only, about four trunk widths away from the base; the soil on the other side is untouched. One boot rests on the spade. Three-quarter view from slightly above, the tree and the arc of the cut fill the frame, a few clumps of grass around. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-369 · L9 · Coleta responsável, pós-coleta passo 1 de 8 (Plante numa caixa de cultivo) · 4:3

Arquivo: `IMG-369.jpg` (em `src/assets/generated/`)
Onde entra: `coleta-responsavel.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-369">`, passo 1.
Sequência: IMG-368 a IMG-371, mesma árvore da IMG-031.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same low, twisted juniper with a small deadwood tip, its compact root ball just unwrapped from damp moss and jute, is being set by two hands into a wide, shallow wooden grow box with drainage holes, partly filled with coarse light-grey gravel and pumice. The burlap lies folded beside the box. Three-quarter view from slightly above, box and tree centered. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-370 · L9 · Coleta responsável, pós-coleta passo 2 de 8 (Firme a árvore) · 4:3

Arquivo: `IMG-370.jpg` (em `src/assets/generated/`)
Onde entra: `coleta-responsavel.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-370">`, passo 2.
Sequência: IMG-368 a IMG-371, mesma árvore da IMG-031.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of the same juniper in the same wooden grow box of gravel: a length of aluminum wire runs from the drainage holes up over the root ball and crosses the base of the trunk, and two hands twist its ends together with pliers so the tree cannot rock. A piece of rubber tubing protects the bark where the wire crosses. View from slightly above, the trunk base and the wire in the center. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-371 · L9 · Coleta responsável, pós-coleta passo 3 de 8 (Meia-sombra e umidade) · 4:3

Arquivo: `IMG-371.jpg` (em `src/assets/generated/`)
Onde entra: `coleta-responsavel.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-371">`, passo 3.
Sequência: IMG-368 a IMG-371, mesma árvore da IMG-031.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same juniper in the same wooden grow box, now completely covered by a clear plastic bag gathered and tied around the box, with fine droplets of condensation inside. The box stands on a bench under a dark green shade cloth stretched overhead, which casts soft, even dappled shade. Side view at bench height, the whole box and bag visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Shohin e mame · 4 imagens

Lição `shohin-e-mame` (trilha: Avançado 9), nos três idiomas. Ids: `IMG-372`, `IMG-373`, `IMG-374`, `IMG-375`.

IMG-372 e IMG-373 são quadros da rotina diária (passos 2 e 3, mesma bancada e mesmas árvores: um shohin de
romãzeira anã com frutinhos e dois ou três outros shohin pequenos em vasos esmaltados). IMG-374 e IMG-375 são da
formação (passos 3 e 5), mesma árvore em dois momentos: um olmo-chinês. Gerar cada par na mesma conversa, em ordem.

#### IMG-372 · L9 · Shohin e mame, rotina passo 2 de 5 (Mergulhe o vaso) · 4:3

Arquivo: `IMG-372.jpg` (em `src/assets/generated/`)
Onde entra: `shohin-e-mame.mdx` (pt, en, es), primeiro `<Steps>`, `<Step pending="IMG-372">`, passo 2.
Sequência: IMG-372 e IMG-373, mesmas árvores e mesma bancada.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two hands hold a dwarf pomegranate shohin bonsai, about 15 cm tall with a few tiny red fruits, by the rim of its small round blue-glazed pot, lowering it into a wide shallow basin of water until the water reaches the pot rim; small air bubbles rise from the soil. Two other tiny bonsai in glazed pots wait on the bench beside the basin. Three-quarter view from slightly above, basin in the center. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-373 · L9 · Shohin e mame, rotina passo 3 de 5 (Ponha sob a tela à tarde) · 4:3

Arquivo: `IMG-373.jpg` (em `src/assets/generated/`)
Onde entra: `shohin-e-mame.mdx` (pt, en, es), primeiro `<Steps>`, `<Step pending="IMG-373">`, passo 3.
Sequência: IMG-372 e IMG-373, mesmas árvores e mesma bancada.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same dwarf pomegranate shohin and two other tiny bonsai in small glazed pots stand spaced apart on a shallow tray filled with damp pebbles, on a wooden bench. A dark green shade cloth is stretched on a light frame above the bench, casting soft, even, dappled shade over the trees, while a strip of bright sunlight falls on the ground just outside the shaded area. Side view at bench height. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-374 · L9 · Shohin e mame, formação passo 3 de 5 (Corte forte acima do novo ápice) · 4:3

Arquivo: `IMG-374.jpg` (em `src/assets/generated/`)
Onde entra: `shohin-e-mame.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-374">`, passo 3.
Sequência: IMG-374 e IMG-375, mesma árvore em dois momentos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A vigorous young Chinese elm grown in a large black plastic nursery pot, trunk about 3 cm thick and 60 cm tall, with a low side branch about 12 cm above the soil. The open jaws of a concave bonsai cutter are placed on the main trunk just above that low branch, ready to cut; one hand steadies the trunk. The tall upper part of the trunk is still attached. Side view at eye level, the cut point in the center of the frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-375 · L9 · Shohin e mame, formação passo 5 de 5 (Passe para o vaso pequeno no fim) · 4:3

Arquivo: `IMG-375.jpg` (em `src/assets/generated/`)
Onde entra: `shohin-e-mame.mdx` (pt, en, es), segundo `<Steps>`, `<Step pending="IMG-375">`, passo 5.
Sequência: IMG-374 e IMG-375, mesma árvore em dois momentos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Years later, the same Chinese elm is now a compact shohin about 18 cm tall, with a thick, short, tapering trunk, a healed cut scar near the apex and a fine, dense branch structure. Two hands set it into a small oval cream-glazed bonsai pot partly filled with fine granular soil; the larger empty training pot lies on its side next to it. Three-quarter view from slightly above. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

### Exposição · 2 imagens

Lição `exposicao` (trilha: Avançado 10), nos três idiomas. Ids: `IMG-376`, `IMG-377`.

IMG-376 e IMG-377 são quadros do preparo da árvore (passos 1 e 4). Mesma árvore nos dois: um bordo tridente
pequeno, de uns 35 cm, num vaso oval marrom sem esmalte. Gerar na mesma conversa, em ordem.

#### IMG-376 · L9 · Exposição, preparo passo 1 de 5 (Dois meses antes: plante o musgo) · 4:3

Arquivo: `IMG-376.jpg` (em `src/assets/generated/`)
Onde entra: `exposicao.mdx` (pt, en, es), `<Steps>` do preparo, `<Step pending="IMG-376">`, passo 1.
Sequência: IMG-376 e IMG-377, mesma árvore e mesmo vaso.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Close view of the soil surface of a small trident maple bonsai, about 35 cm tall, in a shallow oval unglazed brown pot. Two fingertips press a small cushion of green moss onto the damp soil beside the flaring surface roots; a few more small tufts of moss lie on a saucer at the edge of the frame, and part of the surface is still bare soil. View from slightly above, the trunk base and the fingers in the center. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

#### IMG-377 · L9 · Exposição, preparo passo 4 de 5 (Na véspera: limpe o vaso) · 4:3

Arquivo: `IMG-377.jpg` (em `src/assets/generated/`)
Onde entra: `exposicao.mdx` (pt, en, es), `<Steps>` do preparo, `<Step pending="IMG-377">`, passo 4.
Sequência: IMG-376 e IMG-377, mesma árvore e mesmo vaso.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The same small trident maple bonsai in the same shallow oval unglazed brown pot, now with an even carpet of moss. One hand wipes the side wall of the pot with a soft cloth lightly dampened with oil: the wiped half of the pot looks a richer, deeper brown, the other half still dusty and pale. A small dish of oil stands beside the pot. Side view at pot height, the pot wall filling the lower half of the frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

## 3. Espécies novas: retrato e prancha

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

### Retratos · 4 imagens

#### Pingo-de-ouro · _Duranta erecta_ · 1:1

Arquivo: `golden-dewdrop.jpg` (em `src/assets/species/`)
Onde entra: ficha `pingo-de-ouro.mdx` / `golden-dewdrop.mdx` / `duranta.mdx`, retrato no topo e miniatura da lista.
Vaso: oval raso, esmalte fosco azul profundo, que destaca a folhagem amarela (DeGroot, p. 135 e 145).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A golden dewdrop (Duranta erecta 'Aurea') bonsai in informal upright style, about the size of a medium bonsai, short gently curving light grey-brown trunk with a wide base, rounded compact canopy of small opposite oval leaves that are bright golden yellow at the shoot tips and yellow-green inside the canopy, no flowers and no fruit. Pot: shallow oval, matte deep blue glaze, thin wall with a discreet rim, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### Eugênia · _Eugenia sprengelii_ · 1:1

Arquivo: `eugenia.jpg` (em `src/assets/species/`)
Onde entra: ficha `eugenia.mdx` (pt, en, es), retrato no topo e miniatura da lista.
Vaso: retângulo raso, esmalte fosco creme, parede fina: folhagem verde-escura e miúda (DeGroot, p. 136 e 139).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A Brazilian eugenia (Eugenia sprengelii) bonsai in formal upright style, straight tapering trunk with smooth grey-brown bark, thick at the base as if grown for years as a hedge plant, dense cone-shaped canopy made of many small pads of tiny, narrow, glossy dark green opposite leaves, a few reddish-bronze new shoots at the tips, no flowers and no fruit. Pot: shallow rectangle, matte cream glaze, thin walls and a discreet rim, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### Araçá · _Psidium cattleianum_ · 1:1

Arquivo: `strawberry-guava.jpg` (em `src/assets/species/`)
Onde entra: ficha `araca.mdx` / `strawberry-guava.mdx` / `araza.mdx`, retrato no topo e miniatura da lista.
Vaso: oval raso, esmalte fosco azul médio: fruto vermelho com folha verde (DeGroot, p. 135 e 141).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A strawberry guava (Psidium cattleianum) bonsai in informal upright style, smooth trunk shedding thin plates to reveal mottled cream, pale grey and cinnamon bark, open rounded canopy of thick, smooth, very glossy dark green oval leaves in opposite pairs, a few reddish new shoots, a few small white flowers with many stamens and several small round deep red fruits. Pot: shallow oval, matte medium blue glaze, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### Macieira · _Malus halliana_ · 1:1

Arquivo: `crabapple.jpg` (em `src/assets/species/`)
Onde entra: ficha `macieira.mdx` / `crabapple.mdx` / `manzano.mdx`, retrato no topo e miniatura da lista.
Vaso: retângulo de cantos arredondados, um pouco mais fundo que o usual (frutífera), esmalte brilhante azul profundo
para a flor rosa (DeGroot, p. 137 e 143).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A crab apple (Malus halliana) bonsai in informal upright style in spring bloom, sturdy trunk with rough grey-brown bark and rounded, slightly coarse branches, canopy covered with clusters of pink five-petalled flowers and deep pink buds hanging on slender stalks among fresh glossy green oval toothed leaves. Pot: rectangle with rounded corners, a little deeper than a standard shallow pot, glossy deep blue glaze, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

### Pranchas de folha, flor e fruto · 4 imagens

Onde entram: na seção da prancha da ficha correspondente (pt, en, es), que só aparece quando o arquivo existe.

#### Pingo-de-ouro · _Duranta erecta_ · 3:2

Arquivo: `golden-dewdrop.jpg` (em `src/assets/botany/`) · Mostra: golden dewdrop (Duranta erecta 'Aurea')

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of golden dewdrop (Duranta erecta 'Aurea') side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a young square-stemmed twig with opposite oval leaves, bright golden yellow at the tip and yellow-green lower down, a few leaves with small teeth near the tip, and one short sharp spine at a leaf node. In the middle, a drooping cluster of small tubular lilac-blue flowers with five spreading lobes, a darker violet stripe on the two upper lobes. On the right, a hanging cluster of small round glossy orange-yellow berries. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

#### Eugênia · _Eugenia sprengelii_ · 3:2

Arquivo: `eugenia.jpg` (em `src/assets/botany/`) · Mostra: Brazilian hedge eugenia (Eugenia sprengelii)

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Brazilian eugenia (Eugenia sprengelii) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a thin twig densely set with tiny narrow lance-shaped glossy dark green leaves in opposite pairs, smooth edges, the newest pair at the tip reddish bronze. In the middle, one small white flower with four rounded petals and a puff of many fine white stamens. On the right, a few small round smooth fruits on short stalks, ripening from red to dark purple, with the remains of the sepals at the tip. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

Conferir antes de gerar: a cor do fruto maduro de _E. sprengelii_ não está no acervo. Se a foto de referência
mostrar outra cor, ajuste a frase do estudo da direita.

#### Araçá · _Psidium cattleianum_ · 3:2

Arquivo: `strawberry-guava.jpg` (em `src/assets/botany/`) · Mostra: strawberry guava (Psidium cattleianum), forma de fruto vermelho

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of strawberry guava (Psidium cattleianum) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with thick, smooth, very glossy dark green obovate leaves in opposite pairs, with faint veins and smooth edges, the youngest pair tinged red. In the middle, one white flower with five rounded petals and a dense spray of many long white stamens with pale yellow tips. On the right, three small round fruits with smooth deep red skin and a small crown of dried sepals at the tip, one of them cut in half to show the white juicy flesh and small pale seeds. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

#### Macieira · _Malus halliana_ · 3:2

Arquivo: `crabapple.jpg` (em `src/assets/botany/`) · Mostra: Hall's crab apple (Malus halliana), a mesma do retrato

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Hall's crab apple (Malus halliana) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a twig with a short spur and alternate glossy dark green oval leaves with finely toothed edges, tinged purple underneath. In the middle, a small cluster of pink five-petalled flowers on long slender purplish stalks, with deeper pink unopened buds. On the right, a few tiny round purplish-red apples hanging on long thin stalks. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

## 4. Refações de imagens existentes fora da trilha

Refações de imagens que já estão no site. **A imagem atual fica no lugar até a nova chegar:** basta salvar o arquivo
novo com o mesmo nome, por cima do antigo. Nada muda no código.

Ordem sugerida: o hero da página inicial (IMG-001) e o retrato do ginkgo primeiro, porque aparecem em lista e em
destaque; depois as duas pranchas de ficus e as três etapas de projeto.

Imagens revistas nesta rodada (além das cinco pedidas no plano): as 47 ilustrações dos diários de projeto
(IMG-110 a IMG-119, IMG-120 a IMG-128, IMG-130 a IMG-138, IMG-140 a IMG-149, IMG-150 a IMG-158) e 36 pranchas de
`botany/` (jabuticabeira, pitangueira, junípero, azaleia, pinheiro-negro, ácer, buxinho, carmona, serissa, primavera,
caliandra, romã, acerola, olmo-chinês, oliveira, cipreste-calvo, aroeira, sete-cascas, rosa-do-deserto,
figueira-branca, flamboyant, ipê, jacarandá, juazeiro, pau-ferro, cerejeira-do-rio-grande, alecrim, pinheiro-elliotti,
tamarindo, salgueiro-chorão, hibisco, gardênia, portulacária, murta-de-cheiro, goiabeira e cheflera). Só IMG-115 e
IMG-153 tinham erro evidente além das já previstas; as pranchas conferidas estão corretas (folha composta bipinada no
flamboyant e no jacarandá, folha digitada no ipê, flor no tronco da jabuticabeira).

#### IMG-001 · I · Página inicial, imagem principal · 16:9

Arquivo: `IMG-001.jpg` (em `src/assets/generated/`)
Onde entra: `src/views/HomeView.astro`, ao lado do título da página inicial.
Refaz: a versão atual põe a jabuticabeira sobre uma mesa de madeira, com um jardim desfocado ao fundo; fica fora da
regra de apresentação única dos retratos (árvore sozinha sobre o papel, só com a sombra do vaso).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A mature jabuticaba (Plinia cauliflora) bonsai in informal upright style: a thick, gently curving trunk with smooth mottled bark in cream, beige and grey patches, several low branches, a broad dome-shaped canopy of small glossy lance-shaped leaves with a few coppery-pink new shoots, and glossy round black-purple fruits growing directly on the trunk and the main branches, with a few small white flowers among them. Pot: shallow oval with soft lines, unglazed dark brown clay, small feet, length about two thirds of the tree height. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone beside it, no accent plant, no scenery, no garden, no blurred background, no background foliage. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible and centered, the tree about three quarters of the image height, with wide empty paper on the left and right. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

#### species/ginkgo.jpg · I · Retrato do ginkgo · 1:1

Arquivo: `ginkgo.jpg` (em `src/assets/species/`)
Onde entra: ficha do ginkgo e lista de espécies (retrato).
Refaz: as folhas saíram quase da largura do tronco, numa escala impossível para um bonsai; a copa parece um punhado
de folhas grandes coladas no tronco. O prompt agora pede folhas pequenas e numerosas e diz a proporção entre folha e
tronco.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A ginkgo (Ginkgo biloba) bonsai in columnar flame-shaped style, about forty centimetres tall: a heavy, straight, tapering trunk with furrowed grey-brown bark, many short branches pointing upward, each carrying knobby spur shoots. The leaves are tiny in relation to the tree, as on a real bonsai: each fan-shaped leaf is much narrower than the trunk, about the size of a fingernail at this scale, and there are hundreds of them in small dense clusters on the spur shoots, so the crown reads as a narrow flame of fine buttery golden-yellow autumn foliage with the branch structure showing through. Pot: round pot of medium depth with straight sides, glossy deep blue glaze, three small feet. The pot is a real bonsai pot: solid, continuous side walls with no holes, slits, vents or openings on the sides or front (drainage holes exist only underneath and are not visible), small feet visible under it, no inscription, stamp or chop mark, soil just below the rim and covered with fine moss. The bonsai stands alone, directly on the plain paper background, with only a soft contact shadow under the pot: no display table, no wooden stand, no mat, no stone or rock beside it, no suiseki, no accent plant, no figurine, no scenery, no background foliage, no inset or detail callout. Straight front view with the eye level at the pot rim; the whole tree and the whole pot are visible, centered, with generous empty margin on all sides; the tree is about three quarters of the image height. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Square 1:1 aspect ratio.
```

#### botany/ficus-microcarpa.jpg · I · Prancha do ficus · 3:2

Arquivo: `ficus-microcarpa.jpg` (em `src/assets/botany/`)
Onde entra: ficha do ficus, seção "Folha, flor e fruto".
Refaz: o estudo da esquerda saiu como uma estaca com raízes (o prompt pedia raízes aéreas no ramo), e as folhas dele
são redondas e grossas, diferentes das folhas do ramo com figos à direita. O prompt agora tira as raízes e pede a
mesma folha nos dois estudos.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of Chinese banyan (Ficus microcarpa) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, the tip of a leafy twig cut from the crown, with a smooth pale grey stem and six to eight alternate leaves: each leaf glossy dark green, thick and leathery, elliptic with a blunt rounded tip, a short stalk and a pale midrib; the cut end of the stem is clean, with nothing hanging from it. In the middle, one tiny fig with dark purple skin, drawn opened lengthwise so its cream-coloured inner flowers show, much smaller than a leaf. On the right, another twig with exactly the same leaves as the left study, same shape, size and colour, and small round figs with no stalk sitting in pairs where the leaves join the stem, from green to pink to dark purple-black. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

#### botany/weeping-fig.jpg · I · Prancha da benjamina · 3:2

Arquivo: `weeping-fig.jpg` (em `src/assets/botany/`)
Onde entra: ficha da ficus-benjamina, seção "Folha, flor e fruto".
Refaz: trazido de `docs/prompts-folha-flor-fruto.md` (o mesmo bloco; não gerar duas vezes). A primeira versão saiu
igual às dos outros ficus; a segunda veio com texto embaixo do figo. A versão no site mostra o figo do centro grande
como um figo comum. O prompt descreve o figo sem comparar tamanho com objetos e sem as expressões que o modelo
copiava.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Three separate botanical studies of weeping fig (Ficus benjamina) side by side in a single row on the plain paper background, evenly spaced, each one filling about a third of the width, with no frames, no boxes, no dividing lines, no captions, no arrows and no scale bar. The flowers, cones and fruits are drawn larger than life so their shape is easy to see. On the left, a long arching twig hanging downward, with thin, glossy, slightly wavy-edged oval leaves that narrow into a long slender drip tip, all leaves pointing down. In the middle, one small fig with orange-red skin, drawn opened lengthwise so its cream-coloured inner flowers show, smaller than the leaves beside it. On the right, small figs in pairs in the leaf axils, ripening from yellow to orange to deep red, never purple. Each study floats on the paper with only a soft contact shadow: no pot, no whole tree, no hand, no vase, no insects, no scenery. This is a picture, not a labelled chart: the paper under, above and beside each study stays empty, with no word, caption or label of any kind, in any language, not even small or faint. The image is completely wordless and contains no writing of any kind: no species name, title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint; the paper around and below the studies stays plain and blank. Landscape 3:2 aspect ratio.
```

#### IMG-113 · I · Junípero de viveiro, etapa 3 (Deixar a árvore se recuperar) · 4:5

Arquivo: `IMG-113.jpg` (em `src/assets/generated/`)
Onde entra: `junipero-de-viveiro.mdx` (pt), `juniper-from-nursery-stock.mdx` (en), `enebro-de-vivero.mdx` (es), etapa 3.
Sequência: mesma árvore de IMG-110 a IMG-119; gerar na conversa dessas imagens, usando IMG-112 como referência.
Refaz: a versão atual tem brotos de folha larga saindo do tronco do junípero (junípero não tem folha larga) e um bico
de pulverizador solto no ar, sem frasco nem mão. O prompt agora mostra a água só como gotas na folhagem e descreve a
brotação nova com a mesma folhagem em escamas.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. The same juniper a few weeks after its first pruning, still in its black plastic nursery pot, standing in bright sunlight: the foliage is wet, with small glistening water droplets on the scale-like sprays and darker damp soil in the pot, and the tips of the branches show paler, fresh light-green growth of the same scale-like foliage. The trunk is bare between the branches, with no leaves or shoots growing from it. Every leaf on the tree is the same tiny scale-like juniper foliage: no broad leaves, no oval leaves, no buds of another plant. No sprayer, no bottle, no nozzle, no hose and no hand anywhere in the picture. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

#### IMG-115 · I · Junípero de viveiro, etapa 4 (Primeira aramação), detalhe do arame · 4:5

Arquivo: `IMG-115.jpg` (em `src/assets/generated/`)
Onde entra: `junipero-de-viveiro.mdx` (pt, en, es), etapa 4, segunda imagem.
Sequência: mesma árvore de IMG-110 a IMG-119; usar IMG-114 como referência.
Refaz: o detalhe saiu como uma árvore inteira sem vaso, em pé sobre o papel, com as raízes soltas. Prioridade baixa:
a mão e o arame estão certos. O prompt agora enquadra só o galho e o trecho do tronco onde o arame se ancora.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. The tree: a Chinese juniper (Juniperus chinensis) with soft scale-like bright green foliage, a trunk about two fingers thick that curves gently to the left just above the soil, then rises with one more soft bend, and one visibly thick surface root on the right side of the base. Same imaginary tree as the other images of this series, drawn with the same features so it reads as one tree evolving over the years. A close-up that fills the frame with one wired branch and the short piece of trunk it grows from, seen from the front: copper-coloured wire wound at about 45 degrees, evenly spaced coils not touching each other, anchored with two turns around the trunk before running out along the branch, and one hand gently bending the branch downward. The trunk enters the picture from the bottom edge and the branch leaves it at the side; the base of the tree, the roots, the soil and the pot are outside the frame and not shown. The wire is one continuous, unbroken strand from its two anchoring turns on the trunk to the tip of the branch, with no ends sticking out in between. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. All the hands in the picture belong to one single person, the one doing the work, and the scene is seen from that person's own point of view, looking over their hands: at most one left hand and one right hand, each with five fingers and correct anatomy; the left hand enters from the left or lower left with its thumb toward the centre, the right hand enters from the right or lower right with its thumb toward the centre; never two hands of the same side, never a second person. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

#### IMG-153 · I · Floresta de olmo-chinês, etapa 4 (Escolha das sete árvores) · 4:5

Arquivo: `IMG-153.jpg` (em `src/assets/generated/`)
Onde entra: `floresta-de-olmo-chines.mdx` (pt), `chinese-elm-forest.mdx` (en), `bosque-de-olmo-chino.mdx` (es), etapa 4.
Sequência: mesma floresta de IMG-150 a IMG-158; gerar na conversa dessas imagens.
Refaz: as sete mudas de raiz nua aparecem em pé sobre a mesa, sem vaso nem apoio, o que não se sustenta. Prioridade
baixa. O prompt agora deita as mudas sobre a mesa, lado a lado, da mais alta à mais baixa, contadas em grupos
pequenos (o modelo erra a conta com muitas árvores parecidas).

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Young leafless Chinese elms (Ulmus parvifolia) taken out of their pots in late winter, with bare washed roots and fine twiggy branches, seen slightly from above, lying flat side by side on a plain wooden table: a group of four on the left, ordered from the tallest to a shorter one, and a group of three on the right, ordered from medium to the shortest, all with their roots pointing the same way and their tops in a gently descending line. A little apart, at the far right edge of the table, two thinner rejected saplings lie crossed over each other. Count the trunks: four plus three, seven chosen trees, and two rejected ones. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Portrait 4:5 aspect ratio.
```

## 5. Guia de vasos

Página `guia-de-vasos.mdx` (pt), `pot-guide.mdx` (en), `guia-de-macetas.mdx` (es), em `src/content/pages/`. Ids:
`IMG-380` a `IMG-382`. São figuras (`<Figure pending>`) em proporções próprias, indicadas em cada bloco. Os vasos
aparecem vazios, sem árvore: o que a imagem ensina é a forma e a superfície.

#### IMG-380 · Guia de vasos, abertura (uma coleção de modelos) · 16:9

Arquivo: `IMG-380.jpg` (em `src/assets/generated/`)
Onde entra: guia de vasos (pt, en, es), logo depois da introdução.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. A long low wooden shelf seen from the front at eye level, holding eight empty bonsai pots in a single row, evenly spaced, each one clearly different: a sharp-cornered rectangular pot in unglazed dark brown clay with straight walls and four small square feet; a shallow oval pot in unglazed gray clay; a round pot with a glossy cobalt blue glaze; a round drum pot in unglazed reddish clay with a bulging body and a row of small raised studs along the top and the bottom edge; a tall deep hexagonal cascade pot, taller than it is wide, in matte dark brown; a very long, very shallow tray in pale gray; a shallow crescent-moon-shaped pot in cream matte glaze; and a small irregular hand-built rustic bowl in rough blackish red clay. The pots are empty, with no soil, no plant and no tree. Proportions are realistic: the cascade pot is the tallest, the tray the lowest. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

#### IMG-381 · Guia de vasos, barros e esmaltes · 16:9

Arquivo: `IMG-381.jpg` (em `src/assets/generated/`)
Onde entra: guia de vasos (pt, en, es), seção "Barro sem esmalte ou esmaltado".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Six small identical shallow oval bonsai pots in a single row on the plain paper background, seen slightly from above and from the front, evenly spaced, same shape and size, differing only in their surface, from left to right: unglazed orange-red terracotta clay with a fine matte texture; unglazed charcoal gray clay; unglazed ivory clay; a soft gray-green celadon glaze, smooth and slightly translucent; a deep blue glaze with paler blue and cream drips and speckles running down from the rim, like a namako glaze; and a cream matte glaze. The insides are empty, no soil and no plant. The difference between matte unglazed clay and the soft sheen of the glazes is clearly visible. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

#### IMG-382 · Guia de vasos, o fundo de um bom vaso · 4:3

Arquivo: `IMG-382.jpg` (em `src/assets/generated/`)
Onde entra: guia de vasos (pt, en, es), seção "Como reconhecer um bom vaso".

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. An empty rectangular bonsai pot in unglazed brown clay turned upside down on a plain wooden table, seen from above at an angle so its underside fills most of the picture: two large round drainage holes near the middle, four small round holes for tie-down wire near them, four short cloud-shaped feet at the corners, and a small square potter's seal pressed into the clay near one edge, shown only as an abstract square imprint with simple lines, never as readable writing. A loose square of plastic mesh and a short piece of aluminium wire lie beside the pot. Plain paper background with a soft shadow, no scenery. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 4:3 aspect ratio.
```

## 6. Lições sem imagem

As lições "O que é bonsai" e "Escolhendo a primeira espécie" não têm nenhuma imagem no texto, por isso aparecem na
trilha com a miniatura vazia: a miniatura é a primeira imagem da lição. Uma ilustração em cada uma resolve isso nos três
idiomas. Ids: `IMG-383` e `IMG-384`. Quando o arquivo existir em `src/assets/generated/`, eu coloco a imagem na seção
indicada (pt, en, es).

#### IMG-383 · O que é bonsai: a mesma árvore, grande e no vaso · 16:9

Arquivo: `IMG-383.jpg` (em `src/assets/generated/`)
Onde entra: "O que é bonsai" (pt), "What bonsai is" (en), "Qué es el bonsái" (es), seção "Uma árvore numa bandeja",
logo depois do parágrafo que diz que bonsai não é uma espécie.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Two trees of the same species side by side on the plain paper background, both bougainvillea in full bloom with magenta bracts and small green leaves. On the left, a large mature bougainvillea growing in the ground as a garden tree, with a thick twisted multi-stemmed trunk and a broad, loose, sprawling crown covered in magenta, filling the left two thirds of the picture, with a little grass at its base. On the right, much smaller, the same species as a bonsai: a short thick twisted trunk with the same pale gray bark, a compact rounded crown with the same magenta bracts and green leaves, in a shallow oval bonsai pot in unglazed brown clay with small feet, standing on the ground line at the same level as the big tree. The bonsai is clearly a miniature of the big tree: same trunk character, same leaves, same flower color, only smaller. Nothing between them, no arrow, no frame. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

#### IMG-384 · Escolhendo a primeira espécie: tropical, subtropical e temperada · 16:9

Arquivo: `IMG-384.jpg` (em `src/assets/generated/`)
Onde entra: "Escolhendo a primeira espécie" (pt), "Choosing your first species" (en), "Eligiendo la primera especie"
(es), seção "Por que começar pelo clima", logo depois da lista dos três grupos. A ordem da imagem segue a da lista:
tropical, subtropical, temperada.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. Exactly three bonsai trees in a single row on the plain paper background, seen from the front at eye level, evenly spaced, about the same height. On the left, a tropical ficus bonsai (Ficus microcarpa) with a thick smooth gray trunk, a few thin aerial roots and a dense rounded crown of small glossy dark green leaves, in a shallow oval pot with a matte cream glaze. In the middle, a subtropical olive bonsai (Olea europaea) with a gnarled, hollowed, silvery gray trunk and an open crown of narrow gray-green leaves, in a rectangular pot in unglazed reddish brown clay. On the right, a temperate Japanese maple bonsai (Acer palmatum) in autumn, with a smooth gray-brown trunk, a wide flared base and fine branching covered in small five-lobed red and orange leaves, a few fallen leaves on the ground beside the pot, in a shallow oval pot with a soft blue-green glaze. Each tree is clearly a different species, easy to tell apart by its leaves and bark. Nothing between them, no arrows, no frames, no thermometers, no sun or snow symbols. Real bonsai or nursery pots as described, with solid side walls, no stamp. Plain paper background with a soft shadow, no scenery unless described. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```

## 7. Frente e desenho: a mesma árvore de todos os lados

A lição "Frente e desenho" explica cada vista em separado (frente, inclinação do ápice de lado, galhos vistos de
cima), mas não mostra a mesma árvore de todos os lados, que é o que deixa comparar as vistas e ver por que uma vence.
Id: `IMG-385`. Uma imagem só, com as cinco vistas, para o modelo manter a mesma árvore em todas. Árvore decídua sem
folhas no inverno, para a estrutura ficar legível. Se o modelo trocar a árvore entre as vistas, peça a correção na
mesma conversa ("keep exactly the same tree in all five views; only the viewpoint changes") em vez de gerar outra do
zero.

#### IMG-385 · Frente e desenho: frente, lados, trás e cima · 16:9

Arquivo: `IMG-385.jpg` (em `src/assets/generated/`)
Onde entra: "Frente e desenho" (pt), "Front and design" (en) e a lição correspondente em espanhol, seção "Por que a
árvore tem uma frente", depois da primeira figura. Os nomes das vistas ("frente", "lado esquerdo"…) entram pela
legenda do site, em cada idioma.

```
Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no numbers, no watermark, consistent light from upper left, educational style similar to a modern horticulture handbook. One and the same bonsai shown from five viewpoints on a single sheet: a Japanese maple (Acer palmatum) in winter, bare of leaves, about 60 cm tall, informal upright, with a smooth gray-brown trunk that tapers upward, a wide flared base with surface roots spreading to both sides, a first branch to the left at one third of the height, a second branch to the right a little higher, a back branch between them, and dense fine twiggy branching, in a shallow dark brown unglazed oval pot with small feet. Layout: on the left half of the picture, large, the FRONT view at eye level halfway up the trunk: the base and roots are clearly visible and balanced, the trunk line is clear, the first and second branches open to the sides, and the apex leans slightly toward the viewer. On the right half, four smaller views of exactly the same tree, same size as each other, arranged in a two-by-two grid with generous blank space between them: top left, the LEFT SIDE view, where the trunk and apex clearly lean toward the right of that picture (toward the front of the tree); top right, the RIGHT SIDE view, where the apex clearly leans toward the left of that picture (toward the front); bottom left, the BACK view, fuller and denser, with more branches crossing behind the trunk and the roots less visible; bottom right, the TOP view looking straight down from above, showing the oval pot rim, the trunk as a small circle near the center, and the branches radiating out like spokes, with the first two branches opening to the left and right and angled slightly toward the front edge of the pot, the back branch going diagonally to the rear, and no branch pointing straight at the front. All five views show the same tree: same trunk, same branches, same pot, only the viewpoint changes. No frames, no lines, no arrows, no numbers, no labels. Real bonsai pot as described, with solid side walls, no stamp. Plain paper background with soft shadows, no scenery. The image is completely wordless and contains no writing of any kind: no title, captions, labels, numbers, letters, signature, watermark or any sentence from this description, anywhere on the picture, not even small or faint. Wherever writing might go, leave plain blank paper. Landscape 16:9 aspect ratio.
```
