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
  `<Ref source="noronha2010" page="112" />`. Conhecimento geral de cultivo não precisa de referência.
- **Página:** use o número **impresso** da página quando ele aparecer no texto extraído (no OCR, é a linha com só um
  número no fim de cada `=== p.N ===`). Se não der para identificar, **omita `page`**. Nunca invente página.
  Revistas: `page="n. 5, p. 3"`.
- **Citação literal** (`<Quote>`) só quando a frase do autor vale por si, com no máximo ~25 palavras e no máximo uma
  por texto. Fica no idioma original da obra; na página de outro idioma, passe `translation="…"`.
- As chaves das obras estão em `src/data/sources.yaml`. Toda obra citada no texto entra também no `sources:` do
  frontmatter, na mesma ordem em que aparece.
- **Fontes que discordam:** mostre as posições e diga de que dependem (clima, espécie, substrato). Não esconda a
  divergência.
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

Arquivo: `src/content/lessons/<idioma>/<slug>.mdx` (o slug é a URL naquele idioma).

```mdx
---
key: watering # em inglês, igual nos três idiomas
title: Rega no clima brasileiro
description: Uma frase que resume a lição (aparece na trilha e no Google).
level: beginner # beginner | intermediate | advanced
order: 6 # posição na trilha do nível
sources: [noronha2010, mistral-digital2009]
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

## Primeira seção

…

## Para levar desta lição (en: "Key takeaways"; es: "Para llevarte de esta lección")

- 3 a 5 tópicos
```

- 600 a 1.100 palavras no português. Comece pelo problema do leitor, não pela definição.
- Use `##` para seções (nunca `#`). Listas numeradas para passo a passo.
- Links para outras lições usam a URL do idioma da página: `/trilha/rega/`, `/en/path/watering/`, `/es/ruta/riego/`.
- Imagens próprias do site entram com `<Figure src alt />`, sem crédito. Imagens de livros e revistas levam
  `credit`, `source` e `page`. Se não houver imagem pronta, não use `<Figure>`. Se uma ilustração ajudaria, descreva-a no relatório (prompt em inglês,
  sem texto na imagem, proporção 4:5 ou 1:1), para ser gerada depois.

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
