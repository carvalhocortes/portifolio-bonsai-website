# Prompts de imagem (Nano Banana)

Só as imagens que **faltam**. Cada bloco já está completo: copie e cole no Nano Banana como está (prefixo de estilo, descrição e proporção já vão juntos).

**Como entregar:** baixe a imagem e renomeie com o nome indicado em "Arquivo", ou só me avise que estão em Downloads, que eu identifico e renomeio. Ilustrações de lição vão para `src/assets/generated/`; retratos de espécie vão para `src/assets/species/` e aparecem sozinhos na ficha e na lista.

**Regra de ouro:** se a imagem vier com qualquer letra, rótulo ou número desenhado, gere de novo. Os rótulos entram pelo site, em cada idioma.

As pranchas de folha, flor e fruto das 73 espécies e as ilustrações das três categorias da lista de espécies ficam
em [prompts-folha-flor-fruto.md](prompts-folha-flor-fruto.md).

---

## Retratos de espécie (1:1)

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

Nenhum retrato falta: as 73 espécies têm retrato no padrão novo. As regras acima valem para espécies que entrarem
depois. Use o prompt de uma espécie parecida em `git log -p docs/prompts-de-imagem.md` como modelo.

---

## Já no site

Logo: LOGO-A (traço), LOGO-B (círculo) e o logotipo em letra (`wordmark.svg`), vetorizados dos originais em `src/assets/brand/`.

IMG-001 (início), IMG-003 (anatomia), IMG-004 (aramação), IMG-005 (rega), IMG-010 (primeiros dias), IMG-011 (ferramentas), IMG-012 (luz e local), IMG-013 (substrato), IMG-015 (transplante), IMG-016 (propagação; versão 1:1 em `src/assets/generated/IMG-016-1x1.jpg` para o Instagram) IMG-014 (poda), IMG-020 a IMG-025 (intermediário), IMG-030 a IMG-035 (avançado) e os retratos das 73 espécies no padrão novo (refeitos em 2026-12-02; azevinho, teixo, tsuga, rosa-do-deserto e zelkova em 2026-12-03). IMG-040 (problemas comuns). IMG-041 a IMG-044 (como expor) e IMG-050 a IMG-057 (tamanhos), em 2026-12-03.

Os 14 estilos clássicos não precisam de imagem: são diagramas desenhados em SVG no próprio site.
