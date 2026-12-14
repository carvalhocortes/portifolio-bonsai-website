# Demonstrações das revistas em /projetos/ — design

Data: 2026-12-13 · Status: Implementado

## Intenção

O dono do site quer que **/projetos/** seja o lugar onde as revistas do acervo rendem mais. Não basta citar a revista:
a página reproduz as **fotos e desenhos do passo a passo** que a revista publicou, conta **com as nossas palavras** o que está
sendo feito em cada etapa e põe o **crédito em cada foto**. Os 5 projetos-modelo ilustrados que já existem continuam,
**no fim da lista**.

O valor para o leitor: ver uma árvore de verdade sendo trabalhada por um artista com nome (Kimura, Matsuo,
Miquel…), etapa por etapa, com a explicação do porquê em português e o link para a lição da técnica.

## Objetivos

- Um tipo novo de projeto, a **demonstração**, dentro da coleção e da rota de projetos que já existem.
- **5 demonstrações-piloto**, de três revistas diferentes, com todas as fotos de etapa do artigo.
- Cada foto com crédito (revista, número, página impressa) e alt nos três idiomas.
- Texto próprio, parafraseado, com `<Ref>` e página; cada etapa ligada às lições do site e à ficha da espécie.
- PT primeiro, EN e ES em seguida (o deploy exige os três).
- Índice /projetos/ com as demonstrações primeiro e os projetos-modelo depois.

## Não objetivos

- Mudar o conteúdo dos 5 projetos-modelo.
- Levar as demonstrações ao Instagram ou usar foto de revista na imagem de compartilhamento (OG).
- Extrair automaticamente as fotos de todas as revistas. Depois dos pilotos, novas demonstrações saem em lotes.
- Página de revista ou de edição (a referência ABNT basta).

## Antiobjetivos (falharia mesmo funcionando)

- **Traduzir o artigo.** O texto é nosso: explica o que a foto mostra e por quê, com a ordem e a ênfase do Nebari.
  Citação literal só curta, no original e com tradução (`<Quote>`).
- Foto sem crédito, ou crédito só no fim da página.
- Página que pareça cópia da revista: capa, logotipo, diagramação ou legendas da revista dentro do recorte.
- Foto de revista dentro dos projetos-modelo (cada foto seria de uma árvore diferente da do projeto).
- Pilotos todos da mesma revista ou do mesmo artista (regra de equilíbrio de fontes do site).

## Restrições

- **Direitos autorais: decisão do dono em 2026-12-13.** A [ADR 0004](../../decisions/0004-citacao-de-fontes-e-direitos-autorais.md)
  limita recortes de obras a "pequeno número". Para as demonstrações, o dono decidiu reproduzir a sequência de fotos do
  artigo, cada uma com crédito e ao lado do nosso texto sobre a etapa (citação para estudo, art. 46, III, da Lei
  9.610/98). Uma ADR nova (**0019**) registra a decisão e restringe a exceção a esta seção; a 0004 ganha a nota
  "revista em parte pela 0019". As fotos ficam com **até 1000 px no lado maior**.
- Nenhum PDF no site nem no repositório; `_acervo/` nunca é publicado (ADR 0007). As fotos finais vão para
  `src/assets/magazine-photos/`.
- Identificadores em inglês (ADR 0006); todo texto de interface em `src/i18n/locales/*` (ADR 0014); paridade entre
  idiomas (ADR 0002).
- Texto corrido justificado, na coluna toda (preferência registrada do dono).
- Guia de escrita do site (`docs/guia-de-escrita.md`).

## Abordagens consideradas

| Abordagem                             | Como é                                                                    | Troca                                                                                | Decisão                               |
| ------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------- |
| **A. Demonstrações novas**            | Tipo novo em /projetos/; cada página reconta um artigo com as fotos dele. | Mais trabalho por página, mas aproveita o artigo inteiro e mostra árvores reais.     | **Escolhida pelo dono.**              |
| B. Reforçar os 5                      | Quadro "Na revista" com uma foto real em cada etapa dos projetos-modelo.  | Barato, mas preso às técnicas dos 5 e com fotos de árvores diferentes da do projeto. | Recusada.                             |
| C. Seção separada (`/demonstracoes/`) | Rota, view e coleção próprias.                                            | Duplica rota, view, busca e testes sem ganho para o leitor.                          | Recusada: o dono pediu em /projetos/. |

Pedido adicional do dono: os projetos-modelo existentes ficam no fim da fila.

## Design

### Modelo de dados

A coleção `projects` (`src/content.config.ts`) ganha `kind`:

- `kind: 'model' | 'demo'`, padrão `'model'`. Os 5 arquivos existentes não mudam.
- **`model`** continua como está: `zone` obrigatório, etapas com `year`, `season`, `images` (IDs IMG-) e `alts`.
- **`demo`**:
  - `source`: chave de `src/data/sources.yaml` com a referência do **artigo** (uma entrada por artigo).
  - `artist`: nome de quem trabalha a árvore (texto; aparece na lateral).
  - `zone`: não se aplica (a árvore está no Japão, na Espanha, na França).
  - etapas com `title`, `lessons`, `when` opcional (texto livre traduzível, para artigos com datas ou anos: "1983",
    "fevereiro de 2009") e `photos`: lista de `{ file, page, alt }`.
    - `file`: caminho relativo a `src/assets/magazine-photos/` sem extensão, ex.: `kimura-juniper/03`.
    - `page`: página **impressa** da revista (a que vai no crédito), não a página do PDF.
    - `alt`: texto alternativo no idioma do arquivo.
  - `social`: ausente (o bloco já é opcional).
- A validação fica no schema (união discriminada por `kind` ou `refine`): demo exige `source` e ao menos uma foto por
  etapa; model exige o que já exige hoje.

**Fonte do artigo.** O schema de `sources.yaml` ganha campos opcionais para artigo de periódico: `periodical` (título da
revista), `issue` (número) e `pages` (intervalo). Com `periodical` presente, `abntParts` gera a forma de artigo da
NBR 6023:

> KIMURA, Masahiko. The awakening of a bonsai asleep for thirty years. **Bonsai Today**, n. 18, p. 18–25, 1992.

As entradas atuais por revista (`bonsai-today`, `esprit-bonsai`…) continuam valendo para as citações que já existem.

### Imagens

- **Origem:** PDFs originais em `OneDrive-Pessoal/07 - Referências/Bonsai/02 - Revistas/`.
- **O dono vai editar as fotos para melhorá-las** (pedido de 2026-12-13). Por isso as imagens usadas ficam bem
  separadas, numa pasta de trabalho por demonstração, fora do git:

  ```
  _acervo/fotos-revistas/
    LEIA-ME.md                      ← como funciona a pasta e o passo de publicar
    kimura-juniper/
      INDICE.md                     ← tabela: arquivo · etapa · o que mostra · página impressa · página do PDF
      originais/                    ← recorte bruto, alta resolução, sem perda (PNG, 300 dpi)
        01-recuperar-a-arvore-p18.png
        02-um-apice-so-p19.png
        …
      editadas/                     ← o dono salva aqui a versão melhorada, com o MESMO nome
      recortes.yaml                 ← coordenadas de cada recorte (para refazer)
  ```

- **Nome do arquivo:** `NN-<etapa-em-poucas-palavras>-p<página impressa>.png`. `NN` é a ordem no site e não muda
  depois de publicado; o nome legível ajuda a achar a foto na edição.
- **Ferramenta** (em `_acervo/ferramentas/`, fora do git, como as que já existem), em dois comandos:
  1. **recortar:** renderiza a página do PDF em cor a 300 dpi, recorta cada foto pelas coordenadas de `recortes.yaml`
     e grava em `originais/` sem reduzir. Gera também `INDICE.md` e uma folha de contato para conferir.
  2. **publicar:** para cada foto, usa a versão de `editadas/` se existir, senão a de `originais/`; reduz para até
     1000 px no lado maior e grava JPG em `src/assets/magazine-photos/<key>/NN.jpg`. Rodar de novo depois de editar
     atualiza o site sem mexer no MDX.
- O recorte leva só a foto: legenda, número de figura e texto da revista ficam de fora.
- **O que entra (respostas do dono em 2026-12-13):**
  - fotos com o artista trabalhando entram **como estão**, com o rosto (a regra de rostos do Instagram não vale aqui);
  - **desenhos e esboços** do projeto da árvore entram como as fotos: recortados, com crédito, na pasta de edição;
  - setas, números e letras impressos **sobre** a foto ficam; o `INDICE.md` marca quais fotos têm marcação, para o
    dono decidir na edição.
- **Página dupla:** alguns PDFs têm duas páginas impressas por página do PDF (no Kimura, a p. 10 do PDF tem a
  impressa 18 e a p. 11 tem a 20). O manifesto guarda a página impressa de cada recorte, que é a que vai no crédito.
- `_acervo/` está fora do git e não existe nos worktrees: a ferramenta e os agentes usam o caminho absoluto da cópia
  principal (`/Users/carvalhocortes/Documents/Pessoal/Site Bonsai/_acervo`).
- A primeira demonstração confere se os PDFs são coloridos; se o scan for em tons de cinza, fica assim.
- O repositório recebe só os JPGs finais publicados, em `src/assets/magazine-photos/<key>/NN.jpg`; o `file` do
  frontmatter aponta para `<key>/NN`.

### Página da demonstração

Mesma rota (`projectUrl`) e mesma `ProjectView`, com variação por `kind` (sem view nova):

```
Diários de projeto › Junípero
Kimura reestiliza um junípero abandonado
<descrição>
Baseado em KIMURA, Bonsai Today, n. 18 (1992), p. 18–25 → leva às fontes
Nota: fotos reproduzidas da revista para estudo, com crédito em cada uma; o texto é do Nebari.

① Primeiro ano: só recuperar a árvore
   [foto] [foto]
   Foto: Bonsai Today, n. 18, p. 18
   Texto nosso… [1]
   Para aprender a técnica: Madeira morta · Aramação
② Um ápice só
…
O que levar deste caso (seção livre no MDX, opcional)
Fontes (ABNT)
```

- Sem o aviso de "projeto-modelo" (a árvore é real); no lugar, a nota sobre as fotos (texto em i18n).
- Lateral: Espécie (link para a ficha), Artista, Revista (número e ano), número de etapas, e a lista de etapas com
  `when` quando houver.
- Crédito da foto: revista, número e página impressa; quando a revista der o nome do fotógrafo, ele entra também
  (o art. 46, III pede o nome do autor). Campo opcional `photographer` na demo.
- Datas reais dos artigos ("fevereiro de 2009", "1983") ficam como estão, sem converter para estação do hemisfério sul.
- Cada foto tem legenda com o crédito e abre ampliada (lightbox atual via `data-zoom`).
- Comentários e formulário de pergunta como nos projetos-modelo.
- Componente de etapa: o `ProjectStage` atual ganha o caso das fotos com crédito, ou um `DemoStep` irmão, a critério
  de quem implementa. O MDX usa `<Stage n={…} of={frontmatter}>` nos dois casos.

### Índice /projetos/

```
Diários de projeto
<intro revista para cobrir os dois tipos>

Passo a passo das revistas
[foto final] Junípero · Bonsai Today n. 18
             Kimura reestiliza um junípero abandonado
             6 etapas
…
Projetos-modelo
Projeto-modelo. <aviso atual, agora só sobre este grupo>
[ilustração] Ficus de estaca …
```

- Capa da demonstração: a última foto (a árvore pronta).
- Ordem dentro de cada grupo: por título, como hoje.

### Outros pontos que mudam

- **Ficha da espécie** (`SpeciesProjects`): lista as demonstrações também; o título da seção deixa de dizer só
  "Projetos-modelo"; para demonstração, mostra etapas em vez de anos.
- **Imagem OG** (`src/pages/og/[...path].png.ts`): para demonstração, o eyebrow diz "Passo a passo da revista" (não
  "Projeto-modelo") e a imagem não usa foto da revista.
- **`projectYears`/`projectCover`**: valem só para `model`; a capa de demo vem das fotos.
- **Busca:** entra como projeto, como já acontece.
- **Instagram (`scripts/social.ts`):** demos não têm `social`, logo ficam de fora; conferir que o script não quebra.
- **Plano** `docs/plano-descoberta-e-inspiracao.md`: uma linha remetendo a este design.

### Texto

- Escrito a partir do OCR em `_acervo/ocr/` e de `_acervo/fontes/`, olhando as fotos recortadas.
- Paráfrase com `<Ref source="<artigo>" page="N" />`; o artista é nomeado; cada etapa diz o que foi feito e por quê.
- Quando ajudar o leitor brasileiro, uma observação curta sobre clima ou espécie no Brasil, citando outra fonte.
- EN e ES traduzem o **nosso** texto, com os mesmos `photos` e etapas.

### Pilotos

| key (proposta)       | Artigo                                                                                                                              | Revista                    | Páginas do PDF                    | Espécie                                                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | --------------------------------- | ---------------------------------------------------------------------------- |
| `kimura-juniper`     | KIMURA, Masahiko. The awakening of a bonsai asleep for thirty years                                                                 | Bonsai Today n. 18 (1992)  | 10–13 e seguintes (impressas 18–) | `juniper`                                                                    |
| `matsuo-black-pine`  | MATSUO, Kusida. Black pine from seed                                                                                                | Bonsai Today n. 20 (1992)  | 20 e seguintes (impressa 39–)     | `black-pine`                                                                 |
| `cuttings-to-shohin` | Hatsugi Kato, Gansuke Hamano e Yamasaki Sakae (adapt. John Palmer; ordem dos nomes a conferir). Propagation techniques: the cutting | Bonsai Today n. 8 (1990)   | 12–22                             | a definir ao ler (junípero, ácer-tridente ou abeto; precisa existir no site) |
| `real-prebonsai`     | MIQUEL, J. M. El trabajo real de la formación de un prebonsái                                                                       | Bonsái Pasión n. 45        | 48 e seguintes                    | `crabapple` (manzano; conferir)                                              |
| `maple-thirty-years` | «Mochikomi», 30 ans de travail sur un érable palmé (autor a conferir)                                                               | Esprit Bonsaï n. 59 (2012) | 54–58                             | `maple`                                                                      |

`black-pine-from-seed` já é a key do projeto-modelo do pinheiro-negro; por isso `matsuo-black-pine` (o artigo chama o autor de "Mr. Matsuo": Matsuo é o sobrenome). Os dois ficam
lado a lado na ficha da espécie, de propósito: um ilustrado, outro real.

Todos os cinco foram conferidos no OCR: têm foto e legenda por etapa. Se algum render menos de 4 etapas com foto
aproveitável, troca por outro artigo das listas de capa (ex.: Bonsai Today 16 "styling collected juniper",
Esprit Bonsaï 58 "un pin sylvestre en lettré").

### Testes

- Schema: demo sem `source` ou sem foto falha; model continua exigindo `zone`, `year`, `season`.
- Toda foto de demo existe em `src/assets/magazine-photos/`, tem `page` e `alt` não vazio.
- `source` de demo existe em `sources.yaml` e tem `periodical` e `issue`.
- Traduções: mesmas etapas e mesmos `file`/`page` por etapa nos três idiomas.
- A regra "toda imagem IMG- tem prompt" continua só para `model`.
- `npm run build` e a suíte passam.

### ADR e memória

- **ADR 0019 — Demonstrações das revistas:** tipo `demo`, regra das fotos (decisão do dono), forma do crédito,
  exclusão de Instagram e OG, tamanho máximo.
- Nota na ADR 0004.

### Forma de trabalho

Preferência registrada do dono: agentes em paralelo, cada um no seu worktree, e no fim uma PR só com os commits
empilhados por assunto. Ordem: primeiro a infraestrutura (schema, fontes, view, índice, ficha, OG, testes, ADR,
ferramenta de recorte) com o piloto do Kimura. **Parada para o dono ver a página do Kimura** (texto, crédito, bloco
"Baseado em", recortes) antes dos outros 4, que depois saem em paralelo, um commit cada.

A PR entra com os recortes brutos publicados. Quando o dono terminar de editar em `editadas/`, rodar `publicar`
atualiza os JPGs num commit à parte, sem mexer no MDX; a PR não espera a edição.

## Deixado para quem implementa

- Estrutura exata dos componentes (variação do `ProjectStage` ou componente irmão).
- Formato do texto do crédito em cada idioma e do bloco "Baseado em".
- Detalhes da ferramenta de recorte (biblioteca, qualidade do JPG, folha de contato).
- Espécie do piloto 3 e eventual troca de piloto fraco, dentro da regra acima.

## Revisão: texto junto das fotos (pedido do dono, 2026-12-13)

O dono achou ruim a etapa com todas as fotos numa grade e o texto inteiro depois: "seria melhor o texto de cada imagem
ou par de imagem estar com suas fotos, como seria em uma revista". Escolheu, entre duas opções mostradas:

- **Formato:** blocos empilhados. A foto, ou o par lado a lado, ocupa a largura da coluna, e logo abaixo vem o parágrafo
  dela. A outra opção, foto ao lado do texto alternando os lados, foi descartada: o par fica pequeno em meia coluna.
- **Alcance:** só as 5 demonstrações das revistas. Os projetos-modelo ficam como estão.

Como fica, por decisão minha:

- **Componente:** dentro de `<Stage>`, um `<Photos of={frontmatter} n={['10', '11']} />` mostra aquelas fotos da etapa,
  cada uma com o crédito ("Imagem: … p. N" e a chamada da fonte), e o parágrafo seguinte fala delas. As fotos continuam
  no frontmatter, com `alt` e `page`.
- **Uso:** na demonstração, a grade do topo da etapa sai. Toda foto da etapa aparece em um, e só um, `<Photos>`, na
  ordem do frontmatter. Grupos de 1 ou 2 fotos; até 3 quando forem uma sequência que não se separa.
- **Texto:**
  - É o mesmo texto, redistribuído. Cada frase com `<Ref>` leva a sua chamada.
  - Referências como "a primeira foto" viram referências ao próprio bloco ("nesta foto", "na primeira", "na segunda"; nunca "à esquerda", porque no celular as fotos se empilham).
  - A etapa pode abrir com um parágrafo de contexto e fechar com o `<Quote>` e o parágrafo do Brasil.
- **Teste:** prova que cada foto da etapa está em um bloco só. Prova também que EN e ES têm os mesmos blocos, na mesma
  ordem, que o PT.
- **Navegação:** o lightbox continua navegando entre todas as fotos da etapa.
