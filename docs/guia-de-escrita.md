# Guia de escrita do Nebari

Regras para escrever lições, fichas de espécie e verbetes do glossário. Valem para quem escreve à mão e para
agentes de IA. As decisões por trás delas estão em [`docs/decisions/`](decisions/) (sobretudo a 0004).

## Voz

- Português do Brasil, segunda pessoa ("você"), frases diretas, parágrafos curtos. Explique o **porquê** de cada
  cuidado, não só o quê.
- Prático antes de teórico: o leitor quer saber o que fazer com a árvore dele nesta semana.
- Sem enrolação e sem exagero ("incrível", "fundamental", "segredo").
- Termos japoneses em itálico na primeira vez, com a tradução: _nebari_ (raízes aparentes).

## Fontes e direitos autorais

- **Escreva com as suas palavras.** Leia a fonte, feche e escreva. Nunca copie frases nem a estrutura de um capítulo.
- **Toda informação específica de uma obra leva `<Ref>`** logo depois da frase:
  `<Ref source="noronha2010" page="112" />`. Na página, ele vira uma chamada numerada discreta ("[1]") que leva à
  lista de fontes no fim da página, com a referência ABNT completa e a página citada
  ([ADR 0017](decisions/0017-citacoes-numeradas.md)); cada obra tem um número só, na ordem em que aparece.
  Conhecimento geral de cultivo não precisa de referência.
- **Página:** use o número **impresso** da página quando ele aparecer no texto extraído (no OCR, é a linha com só um
  número no fim de cada `=== p.N ===`). Se não der para identificar, **omita `page`**. Nunca invente página.
  Revistas: `page="n. 5, p. 3"`.
- **Citação literal** (`<Quote>`) só quando a frase do autor vale por si, com no máximo ~25 palavras e no máximo uma
  por texto. Fica no idioma original da obra; na página de outro idioma, passe `translation="…"`.
- As chaves das obras estão em `src/data/sources.yaml`. Toda obra citada no texto entra também no `sources:` do
  frontmatter, na mesma ordem em que aparece.
- **A lição ensina a fazer.** Cada seção técnica abre com a **recomendação para o Brasil**, em frase direta (por zona,
  com `<ZoneNote>`, quando muda), e só depois explica o porquê.
- **Fontes que discordam:** a lição escolhe e diz de que a escolha depende (clima, espécie, substrato). As posições
  dos autores vão no bloco recolhível `<Authors>` ("O que dizem os autores"), **depois** da recomendação, nunca no
  lugar dela. Não esconda a divergência, mas não deixe o leitor sem resposta.
- **No máximo um `<Ref>` por parágrafo ou item de lista.** Referências repetidas da mesma obra se juntam numa só
  (`page="64-67"`). Nome de autor no corpo só quando a autoria é a informação ("Kimura popularizou…"); no resto, o
  `<Ref>` basta. A conversa entre autores fica no `<Authors>`.
- **Desconfie de:** `kimura-*` só para reestilização avançada; _KIMURA, Saburo Kato_ não existe (cópia), nunca use;
  Concha Macías só para história e estilos; UFLA tem erros factuais.

## Brasil primeiro

- **Hemisfério sul sempre.** Converta todo mês ou estação de livros estrangeiros: primavera = set–nov, verão = dez–fev,
  outono = mar–mai, inverno = jun–ago. Livros de Portugal e Espanha também usam o hemisfério norte.
- Dicas que dependem do clima vão dentro de `<ZoneNote zones={['subtropical', 'highland']}>…</ZoneNote>`. Zonas:
  `equatorial`, `semiarid`, `coastal`, `highland`, `subtropical` (veja a página `/zonas/`).
- Prefira materiais e produtos fáceis de achar no Brasil (caqueira, areia de rio, torta de mamona).
- **Defensivos:** não recomende produto comercial nem dose. Descreva o manejo (inspeção, remoção manual, isolamento,
  produtos de baixo impacto como sabão neutro ou óleo de neem) e diga que produtos químicos exigem orientação de um
  engenheiro agrônomo (receituário agronômico). As fontes antigas citam produtos que não se usam mais.

## Formato de uma lição

Arquivo: `src/content/lessons/<idioma>/<slug>.mdx` (o slug é a URL naquele idioma). Ordem da trilha, `key` e slugs de
cada lição: tabela em [`PLANO.md`](../PLANO.md), seção 7.

### Frontmatter

```yaml
---
key: watering # em inglês, igual nos três idiomas
title: Rega no clima brasileiro
description: Uma frase que resume a lição (aparece na trilha e no Google).
level: beginner # beginner | intermediate | advanced
order: 7 # posição na trilha do nível
sources: [noronha2010, mistral-digital2009] # obras citadas, na ordem em que aparecem
translatedFrom: 2026-12-02 # só nas traduções (en, es)
updated: 2026-12-02
social:
  summary: Uma frase para o post.
  slides: # 3 a 8 slides, título curto + até 2 linhas
    - title: …
      text: …
  caption: Legenda do post, com chamada para o site.
  hashtags: [bonsai, bonsaibrasil, nebaribonsai]
---
```

### Estrutura fixa

As seções vêm nesta ordem (os títulos podem variar, a sequência não). Seções que não se aplicam saem, menos o passo a
passo nas lições técnicas.

1. **O que você vai conseguir fazer**: 2 a 4 linhas, começando pelo problema do leitor, não pela definição.
2. **O que precisa saber antes**: links para as lições anteriores de que esta depende.
3. **Material**: lista do que separar (ferramentas, arame, substrato), com link para ferramentas e materiais.
4. **Passo a passo**: `<Steps>` com um `<Step>` por ação. Cada passo abre com a ação ("Ancore o arame") e diz o
   porquê em uma frase.
5. **Erros comuns**: o que dá errado e como evitar; `<Compare>` para mostrar certo × errado.
6. **Como saber se deu certo**: o que observar na árvore nos dias e semanas seguintes.
7. **Por zona**: `<ZoneNote>` só quando época, frequência ou cuidado mudam com o clima.
8. **O que dizem os autores**: `<Authors>` onde as fontes divergem (pode aparecer também logo depois da
   recomendação de uma seção do meio).
9. **Para levar desta lição** (en: "Key takeaways"; es: "Para llevarte de esta lección"): 3 a 5 tópicos.

Seções técnicas do meio (por exemplo "Que espessura usar", "Quando tirar") cabem entre o material e o passo a passo,
sempre abrindo com a recomendação.

### Tamanho e ligações

- Tamanho do corpo em português, sem frontmatter: **iniciante 900–1.300 palavras; intermediário 1.300–1.900;
  avançado 1.800–2.800**.
- Use `##` para seções (nunca `#`). Passo a passo vai em `<Steps>`, não em lista numerada do Markdown.
- Todo termo técnico liga ao glossário na primeira ocorrência (`[nebari](/glossario/#nebari)`); toda lição liga a
  pelo menos duas outras e às fichas das espécies que cita.
- Links para outras lições usam a URL do idioma da página: `/trilha/rega/`, `/en/path/watering/`, `/es/ruta/riego/`.

### Imagens e diagramas

- **Toda técnica manual tem sequência ilustrada** (`<Steps>` com imagem nos passos) e **toda geometria** (ângulo,
  ponto de corte, proporção, ordem) **tem diagrama** SVG (`<Diagram>`).
- Toda `<Figure>` de lição tem `caption` dizendo **o que observar** ("Note o arame ancorado por trás do tronco"), não
  repetindo o `alt`. O `alt` descreve a imagem para quem não a vê.
- Ilustração própria do site entra **sem crédito** e sem menção a como foi feita. `credit`, `source` e `page` só
  para material de terceiros (foto de livro, revista, web); "Ilustração: Nebari" só onde for preciso distinguir de
  material de terceiros na mesma galeria.
- **Imagem que ainda não existe entra como pendente**: `pending="IMG-204"` no lugar de `src`/`img`, com `ratio` e o
  `alt` da imagem final. O site mostra um marcador discreto ("Ilustração em preparo") do tamanho certo. O prompt vai
  no arquivo de prompts com o mesmo id, num bloco que começa por `#### IMG-204 ` (nesta rodada,
  [`docs/prompts-melhorias.md`](prompts-melhorias.md), onde estão o formato e as regras). Quando o arquivo chegar em `src/assets/generated/`, troque
  `pending="IMG-204"` por `img={img204}` (ou `src={img204}`) e importe a imagem. `npm run images:pending` lista o que
  falta.
- Quadros de passo a passo não têm texto nem número na imagem: o número vem do `<Steps>`. Todos os quadros de uma
  sequência usam a mesma proporção (padrão do `<Step>`: 4:3), para a grade ficar alinhada.

### Componentes

Disponíveis em todo MDX sem import (registrados em `src/components/mdx.ts`); as props estão documentadas no topo de
cada componente.

| Componente            | Para quê                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `<Steps>`/`<Step>`    | Passo a passo numerado; cada passo com texto e, opcionalmente, imagem (`img` ou `pending`). |
| `<Compare>`           | Dois quadros, certo × errado (`variant="prefer"`: prefira × evite), com imagem ou diagrama. |
| `<Authors>`           | Bloco recolhível "O que dizem os autores".                                                  |
| `<Diagram>`           | Diagrama SVG próprio, com título e descrição acessíveis e rótulos traduzidos.               |
| `<Figure>`            | Imagem com legenda (`caption`), `srcset` automático; aceita `pending`.                      |
| `<ZoneNote>`, `<Ref>` | Dica por zona climática; referência a uma obra.                                             |

**Diagramas.** Cada diagrama tem um id `<key-da-lição>/<nome>` (nome em inglês, kebab-case) e três partes, todas
arquivos novos da própria lição (nenhum arquivo comum é editado):

1. o desenho: `src/components/diagrams/<key-da-lição>/<nome>.astro`, que envolve o SVG em `<DiagramSvg>` (modelo no
   topo de `src/components/DiagramSvg.astro`; traço e classes de cor seguem `StyleDiagram` e `DisplayDiagram`);
2. os textos: `src/i18n/locales/<idioma>/diagrams/<key-da-lição>.ts` nos três idiomas, com `title`, `desc`, e
   `labels` (rótulos escritos no desenho) ou `legend` (lista numerada abaixo do desenho, mais legível no celular);
3. o uso no MDX: `<Diagram id="<key-da-lição>/<nome>" caption="…" />`.

```ts
// src/i18n/locales/pt/diagrams/wiring.ts
import type { DiagramTexts } from '../../../types';

export default {
  'coil-angle': {
    title: 'Ângulo das espiras do arame',
    desc: 'Galho com arame enrolado em espiras regulares a cerca de 45 graus do eixo do galho.',
    legend: ['Eixo do galho', 'Espira a 45°', 'Espaço entre as espiras'],
  },
} satisfies DiagramTexts;
```

Os testes conferem que os três idiomas têm os mesmos arquivos, diagramas e rótulos, que todo texto tem desenho e
que todo `<Diagram id>` existe.

### Esqueleto de uma lição técnica

```mdx
---
key: wiring
title: 'Aramação básica: como dar forma aos galhos'
# … resto do frontmatter
---

import img202 from '../../../assets/generated/IMG-202.jpg';

Duas a quatro linhas: o que você vai conseguir fazer ao fim desta lição.

## Antes de começar

Você vai precisar saber [regar](/trilha/rega/) e [podar](/trilha/poda-de-manutencao/) a sua árvore.

## Material

- Arame de alumínio em três espessuras
- Alicate de corte de arame

## Que espessura usar

Use o fio mais fino que ainda segure o galho no lugar <Ref source="ratto-curso" page="15" />. Depois, o porquê.

<Authors>

- Uma posição <Ref source="bonsai-pasion" page="n. 45, p. 37" />.
- Outra posição <Ref source="tomlinson1991" page="69" />.

A recomendação acima fica com X porque…

</Authors>

## Passo a passo

<Steps>
  <Step
    img={img202}
    alt="Mão firmando a ponta do arame no substrato, por trás do tronco."
    title="Ancore o arame"
  >
    Enfie a ponta 4 a 5 cm no substrato, por trás do tronco{' '}
    <Ref source="naka-tecnicas1" page="64" />.
  </Step>
  <Step
    pending="IMG-203"
    ratio="4:3"
    alt="Arame subindo pelo tronco em espiras regulares."
    title="Enrole a 45°"
  >
    Espiras regulares, nem coladas nem soltas.
  </Step>
  <Step title="Confira">Passe o dedo: o arame encosta na casca sem apertar.</Step>
</Steps>

<Diagram id="wiring/coil-angle" caption="Note o ângulo das espiras em relação ao eixo do galho." />

## Erros comuns

<Compare
  good={{
    pending: 'IMG-204',
    alt: 'Galho com espiras regulares e afastadas.',
    text: 'Espiras regulares, sem cruzar.',
  }}
  bad={{
    pending: 'IMG-205',
    alt: 'Galho com espiras cruzadas e coladas.',
    text: 'Espiras cruzadas apertam a casca.',
  }}
/>

## Como saber se deu certo

O galho fica na posição sem o arame marcar a casca nas semanas seguintes.

<ZoneNote zones={['equatorial', 'coastal']}>
  No calor o ano todo, o galho engrossa rápido: confira o arame a cada semana.
</ZoneNote>

## Para levar desta lição

- 3 a 5 tópicos
```

Regras do MDX: deixe uma linha em branco depois de `<Authors>` e antes de `</Authors>` (senão a lista de dentro não
vira lista); o texto de um `<Step>` pode ocupar várias linhas e ter `<Ref>`; props de texto (`alt`, `caption`,
`title`, `text`) são traduzidas em cada idioma, mas `img`, `pending`, `ratio` e `id` são iguais nos três.

## Formato de uma ficha de espécie

Arquivo: `src/content/species/<idioma>/<slug>.mdx`.

```mdx
---
key: jaboticaba
commonName: Jabuticabeira # no idioma do arquivo
scientificName: Plinia cauliflora # nome aceito hoje (Flora e Funga do Brasil)
synonyms: [Myrciaria cauliflora]
family: Myrtaceae
native: true
zones:
  good: [highland, coastal, subtropical]
  careful: [semiarid]
  poor: []
light: fullSun # fullSun | sunOrPartialShade | partialShade
difficulty: medium # easy | medium | hard
description: Uma frase sobre por que cultivar esta espécie.
sources: [casadois, noronha2010]
updated: 2026-12-02
social: … # igual ao da lição
---

## Por que cultivar

## Luz e local

## Rega

## Substrato e adubação

## Poda e aramação

## Transplante

## Pragas e cuidados

## Calendário (o que fazer em cada estação, hemisfério sul; use <ZoneNote> quando variar)
```

- 400 a 800 palavras. Dados factuais (nome científico, zonas, luz, dificuldade, fontes) são **iguais** nas três
  línguas; os testes conferem.

## Traduções

- Inglês e espanhol são traduções completas e naturais do português, não resumos. Mantenha todos os `<Ref>` e
  `<ZoneNote>` nos mesmos lugares.
- Nomes populares: use o nome corrente no idioma (_Surinam cherry_, _pitanga_), com o nome científico.
- Nas traduções, `translatedFrom` recebe a data do `updated` do original.

## Antes de entregar

```bash
source ~/.nvm/nvm.sh && nvm use 26 && npx vitest run
```

Os testes falham se faltar um idioma, se uma `<Ref>` apontar para obra inexistente ou se os dados factuais diferirem.

## Formato de um diário de projeto

Arquivo: `src/content/projects/<idioma>/<slug>.mdx`. São projetos-modelo: a página já mostra o aviso de exemplo
didático, mas o texto também não deve fingir que a árvore existe ("este projeto acompanha…", não "comprei").

```mdx
---
key: juniper-from-nursery # em inglês, igual nos três idiomas
title: Junípero de viveiro
description: Uma frase com o ponto de partida, o resultado e o prazo.
species: juniper # key da ficha
zone: highland # clima em que o exemplo se passa
stages: # 5 a 8 etapas, em ordem; o ano começa na primavera (setembro)
  - year: 1
    season: spring # spring | summer | autumn | winter (hemisfério sul)
    title: Escolha da muda
    lessons: [nursery-to-prebonsai] # keys das lições da técnica
    images: [IMG-110, IMG-111] # ilustrações em src/assets/generated/, com prompt em docs/prompts-de-imagem.md
sources: [] # obras citadas, na ordem em que aparecem
updated: 2026-12-02
social: … # igual ao da lição
---

Introdução: a árvore, o clima, por que esta espécie.

<Stage n={1} of={frontmatter}>
O que se fez nesta etapa, quando e por quê, com `<Ref>` para técnica e prazo.
</Stage>

## Para levar deste projeto (en: "Key takeaways"; es: "Para llevarte de este proyecto")
```

- Cada etapa do frontmatter tem um `<Stage n={…}>` no corpo, na mesma ordem. Ano, estação, lições e imagens são
  iguais nas três línguas; os testes conferem.
- Prazos e técnicas coerentes com as lições e a ficha da espécie, e com a zona do projeto.
- Prompts das imagens de um mesmo projeto repetem a descrição da árvore, para ela parecer a mesma em todas as etapas.
