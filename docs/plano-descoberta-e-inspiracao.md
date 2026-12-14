# Plano — descoberta e inspiração (2026-12-02)

Seis lacunas encontradas ao comparar o Nebari com o Bonsai Empire BR. O conteúdo de técnica e de espécies do
Nebari já é maior. O que falta são caminhos de entrada ("que árvore é essa?", "onde compro?", "onde tem clube?")
e inspiração visual.

Regras que valem para tudo abaixo (do PLANO.md e dos ADRs):

- PT, EN e ES com paridade. O deploy falha se faltar tradução (ADR 0002).
- Texto parafraseado e com fonte (ADR 0004). Fotos de terceiros só com licença livre ou `permission: granted`.
- Sem fotos próprias por enquanto. Ilustrações vêm de prompts em `docs/prompts-de-imagem.md`, gerados no Nano Banana.
- Toda página nova entra na busca (ADR 0011) e numa rota declarada em `src/i18n/locales/*` (ADR 0010).

## Ordem recomendada

| Ordem | Item                        | Por quê agora                                              | Esforço           |
| ----- | --------------------------- | ---------------------------------------------------------- | ----------------- |
| 1     | 6 — Guia de compra          | Só texto, o acervo já cobre, ajuda quem está começando     | Baixo             |
| 2     | 1 — Identificador de árvore | Maior ganho para iniciante; usa dados que as fichas já têm | Médio             |
| 3     | 2 — Inspiração por espécie  | Aproveita as 64 fotos já autorizadas; cresce aos poucos    | Médio (curadoria) |
| 4     | 5 — Artes relacionadas      | Só texto + 3 ou 4 ilustrações                              | Baixo             |
| 5     | 4 — Bonsai perto de você    | Pesquisa externa e manutenção contínua                     | Médio (pesquisa)  |
| 6     | 3 — Diários de projeto      | Depende de decisão sobre fotos (ver "Decisões pendentes")  | Alto              |

---

## 6. Guia de compra

**Entrega:** lição nova na trilha Iniciante, `comprando-um-bonsai` (key `buying-a-bonsai`), logo depois de
`escolhendo-a-primeira-especie`.

**Seções:**

1. Onde comprar: viveiro de bonsai, viveiro comum (matéria-prima), feira e exposição de clube, loja online, supermercado e shopping.
2. Bonsai pronto, pré-bonsai ou muda: preço, tempo, o que cada um ensina.
3. Como avaliar a planta: folhas, brotação, tronco firme no vaso, raízes, pragas, vaso com furo.
4. Armadilhas: pedra ou cola sobre o substrato, "bonsai" de interior que é árvore de exterior, arame cravado, enxerto mal feito, sementes "de bonsai", espécie trocada na etiqueta.
5. Primeiros dias em casa: aponta para `ganhei-um-bonsai`.
6. Checklist imprimível no fim (vira carrossel do Instagram pelo bloco `social`).

**Trabalho:**

- Reler o que já está em `ganhei-um-bonsai` e `do-viveiro-ao-pre-bonsai` e mover o conteúdo, sem duplicar. As duas lições passam a linkar a nova.
- Ajustar `order` das lições seguintes do Iniciante.
- Prompts: IMG-060 (bonsai de shopping com pedras coladas × planta saudável, 3:2) e IMG-061 (checklist visual: folha, tronco, raiz, vaso, 4:5).
- Link a partir da FAQ e do "Comece aqui".

---

## 1. Identificador de árvore

**Entrega:** página `/identificar/` (EN `/identify/`, ES `/identificar/`) em três passos, usando as 73 fichas.

**Como funciona:**

1. **Tipo de folha:** caduca, folha larga perene, conífera (agulha ou escama), suculenta. Um cartão ilustrado para cada.
2. **Detalhes que se vê sem saber botânica:** folha simples ou composta, oposta ou alternada, tamanho, borda, e sinais
   marcantes (flor, fruto, raiz aérea, espinho, látex, casca que descasca, folha com cheiro).
3. **Resultado:** cartões das espécies que batem, com a foto da folha e o "como diferenciar" de cada uma. Cada cartão
   leva à ficha.

Filtro feito no navegador, como o da lista de espécies. Sem JavaScript, a página mostra as espécies agrupadas pelo
passo 1, com os traços de cada uma (funciona como uma chave impressa).

**Modelo de dados** (novos campos no schema `species` em `src/content.config.ts`; valores em `src/lib/taxonomy.ts`):

```yaml
foliage: deciduous | broadleafEvergreen | conifer | succulent
leaf:
  type: simple | compound | needle | scale
  arrangement: alternate | opposite | whorled | clustered
  size: tiny | small | medium | large # <1 cm, 1–3, 3–7, >7
  margin: entire | toothed | lobed
marks: [flowers, fruit, aerialRoots, thorns, latex, peelingBark, aromatic]
lookalikes: [chinese-elm, zelkova] # keys de outras fichas
```

- Os campos ficam no frontmatter **PT**; EN e ES herdam (são dados, não texto). Se o schema exigir nos três arquivos,
  um teste garante que os três batem.
- `lookalikes` também aparece na ficha, numa caixa "Não confunda com", com a diferença em uma frase.
- Testes (vitest): toda ficha tem `foliage` e `leaf`; toda key em `lookalikes` existe; os pares são simétricos.

**Imagens:** um prompt por espécie com folha, flor e fruto lado a lado (a série de folhas, flores e frutos já
combinada), salvo em `src/assets/leaves/<key>.webp`. Enquanto a imagem não existir, o cartão mostra o retrato da
espécie. Prompts para os quatro cartões do passo 1: IMG-070 a IMG-073.

**Pontos de entrada:** "Ganhei um bonsai", "Comece aqui", topo da lista de espécies, página de problemas.

**Trabalho:**

1. Preencher os campos nas 73 fichas, conferindo nas fontes de cada ficha (planilha de revisão antes de gravar).
2. View `IdentifyView.astro`, rota, textos de interface PT/EN/ES.
3. Caixa "Não confunda com" na `SpeciesView`.
4. Prompts de imagem.

---

## 2. Inspiração por espécie

**Entrega (revisada em 2026-12-03):** a inspiração fica dentro da ficha de cada espécie, numa seção "Inspiração",
sem seção própria no site.

- **Exemplares:** fotos de bonsais da espécie, com lightbox, estilo e tamanho quando conhecidos.
- **Progressões:** a mesma árvore em anos diferentes, lado a lado com as datas.
- **A espécie fora do vaso:** flores, folhas, brotos e árvores adultas (`kind: detail`).
- **Créditos:** a legenda traz o autor e o site de origem, com link para a foto original; a licença fica na seção
  "Fotos" das Referências, um item por autor.

**Modelo de dados:** amplia `src/data/web-photos.yaml`, que já é organizado por espécie:

```yaml
juniper:
  - id: juniper-4
    author: '…'
    source: 'Wikimedia Commons'
    url: '…'
    license: 'CC BY-SA 4.0'
    style: moyogi # key de styles.yaml (opcional)
    size: chumono # key de sizes.yaml (opcional)
    collection: 'National Bonsai & Penjing Museum' # opcional
    year: 2019 # opcional
    progression: juniper-prog-1 # agrupa fotos da mesma árvore (opcional)
```

Teste: `style` e `size` apontam para keys existentes; uma progressão tem pelo menos duas fotos com `year`.

**Curadoria (o trabalho maior):**

- Fontes: Wikimedia Commons (coleções do National Bonsai & Penjing Museum, Pacific Bonsai Museum e exposições
  europeias), Flickr com licença CC e fotos do Bonsai Empire pelo mesmo acordo já usado para a acerola. Pedir licença a
  clubes brasileiros para as espécies nativas, que quase não aparecem fora do país.
- Meta da primeira leva: 4 fotos nas 24 espécies que já têm alguma, e pelo menos 1 nas nativas e nas mais comuns no
  Brasil. Meta seguinte: todas as 73 espécies.
- Progressões são raras com licença livre. Começar pedindo autorização a autores de séries conhecidas, uma por espécie
  popular (junípero, ficus, olmo, pinheiro-negro, azaleia).
- Planilha de curadoria fora do repositório, como o acervo (ADR 0007), com status: candidata, pedido enviado,
  autorizada, recusada.

**Fora do escopo:** "Top 10" e lista de filmes. Se fizer sentido depois, os filmes viram uma seção curta em
Referências.

---

## 5. Artes relacionadas

**Entrega:** página-índice `/artes-relacionadas/` com três páginas (coleção `pages`):

- **Suiseki:** o que é, como escolher a pedra, daiza e suiban, onde se encontram pedras no Brasil e cuidado com
  coleta em áreas protegidas (liga a `coleta-responsavel`).
- **Kusamono e shitakusa:** plantas de acompanhamento, espécies brasileiras que servem (musgos, gramíneas,
  samambaias pequenas), cultivo em vaso raso.
- **Kokedama:** técnica, substrato, rega por imersão, por que kokedama não é bonsai e quais plantas aguentam.

O trecho sobre suiseki e kusamono em [Como expor](../src/content/pages/pt/como-expor.mdx) fica como resumo, com link para
as páginas novas. Prompts IMG-080 a IMG-083 (um por arte + capa). Termos novos entram no glossário.

**Pendente:** conferir no acervo quais obras tratam de suiseki e kokedama. Se faltar fonte, pesquisar fora do acervo e
registrar na seção 9 do PLANO.md.

---

## 4. Bonsai perto de você

**Entrega:** página `/perto-de-voce/` (EN `/bonsai-in-brazil/`, ES `/bonsai-en-brasil/`) com clubes, associações,
viveiros e lojas especializadas, agrupados por estado.

**Modelo de dados:** `src/data/places.yaml`

```yaml
- id: clube-exemplo-sp
  name: '…'
  kind: club | association | nursery | shop | school
  state: SP
  city: '…'
  zone: highland # da ADR 0005, para cruzar com o calendário
  url: '…'
  instagram: '…'
  meetings: 'segundo sábado do mês' # opcional, clubes
  checked: 2026-12-10 # data da última conferência
```

**Política (vai para a página Sobre):**

- Só dados públicos de organizações. Professor ou especialista pessoa física só com consentimento por escrito.
- Nada pago, nada de ranking ou avaliação. A ordem é alfabética.
- Cada item mostra "conferido em". Item sem conferência há mais de 12 meses sai da página (o build avisa).
- Pedido de inclusão ou correção pelo formulário que já existe (`AskForm`) ou por uma categoria própria no Discussions.

**Trabalho:**

1. Pesquisa: associações estaduais, clubes ligados a comunidades nipo-brasileiras, viveiros especializados. Conferir
   cada site ou perfil antes de incluir.
2. View com filtro por estado e tipo; sem JS, lista completa por estado.
3. Teste: campos obrigatórios, UF válida, `checked` não está no futuro.
4. Substituir as 10 menções soltas a "clube" por links para a página.
5. Mapa fica para depois (exige biblioteca e tiles externos; avaliar quando a lista passar de ~50 itens).

---

## 3. Diários de projeto

**Entrega:** seção `/projetos/` (EN `/projects/`, ES `/proyectos/`). Cada projeto acompanha uma árvore do material bruto
até a forma inicial, em etapas datadas, e cada etapa aponta para a lição da técnica usada.

**Modelo de dados:** coleção nova `projects` em `src/content/projects/<idioma>/<slug>.mdx`:

```yaml
key: juniper-from-nursery
title: '…'
species: juniper # key da ficha
zone: highland
start: 2027-03-01
stages:
  - date: 2027-03-01
    title: 'Escolha da muda'
    lessons: [do-viveiro-ao-pre-bonsai]
    image: juniper-from-nursery-01
```

O corpo em MDX conta cada etapa. A ficha da espécie lista os projetos dela; a página de inspiração da espécie também.

**Projetos iniciais propostos:** junípero de viveiro, ficus de estaca, jabuticabeira de muda, pinheiro-negro
(liga a `pinheiro-negro-no-brasil`), floresta de olmo ou de pitangueira.

**Coberturas de exposições** (o equivalente ao Kokufu-ten do Bonsai Empire): ficam de fora por ora, porque pedem
fotos próprias de eventos. Um calendário de exposições brasileiras pode sair do diretório do item 4.

### Decisões pendentes

1. **De onde vêm as imagens dos projetos.** Opções:
   - (a) Árvores suas, fotografadas a cada etapa. É o conteúdo mais valioso, mas muda a decisão "sem fotos próprias" e
     leva anos.
   - (b) Projetos-modelo ilustrados, com a sequência gerada no Nano Banana e o texto dizendo claramente que é um
     exemplo didático. Dá para publicar já.
   - (c) Séries de terceiros com autorização, como nas progressões do item 2.
   - **Recomendação:** começar com (b) para dois projetos e abrir (a) quando houver árvores suas; (c) quando surgir uma
     autorização.
2. **ADR 0015:** registrar as estruturas novas (campos de identificação, `places.yaml`, coleção `projects`, metadados
   de inspiração) antes de implementar o item 1.

### Decidido na implementação (projetos)

- **Imagens:** opção (b). Cinco projetos-modelo ilustrados, com aviso fixo no topo de cada página e no índice de que é
  um exemplo didático, não uma árvore real acompanhada. Prompts IMG-110 a IMG-158 em `docs/prompts-de-imagem.md`.
- **Tempo relativo em vez de datas:** cada etapa tem `year` (1, 2…) e `season` (estação do hemisfério sul), não
  `date`. Um projeto-modelo não aconteceu num ano real, e "ano 2, primavera" vale para qualquer leitor. O ano do
  projeto começa na primavera (setembro), com a estação de crescimento; o `start` do esboço acima saiu.
- **Etapas:** `stages[]` com `title`, `lessons` (keys) e `images` (ids). O texto de cada etapa fica no corpo, em
  `<Stage n={1} of={frontmatter}>…</Stage>`, para poder usar `<Ref>`. Os testes conferem que cada etapa tem o seu
  `<Stage>`, que as lições e a espécie existem, que toda imagem tem prompt e que as traduções têm as mesmas etapas.
- **Demonstrações das revistas (2026-12-13):** /projetos/ ganha o tipo `demo`, que reconta um artigo de revista com as
  fotos dele e crédito em cada uma; ver o design em
  [`superpowers/specs/2026-12-13-demonstracoes-das-revistas-design.md`](superpowers/specs/2026-12-13-demonstracoes-das-revistas-design.md)
  e a [ADR 0019](decisions/0019-demonstracoes-das-revistas.md).

---

## Navegação

- Menu do topo: entra **Inspiração**. Identificador e "Perto de você" ficam em "Comece aqui", na lista de espécies e no
  rodapé, para não lotar o menu.
- Busca: identificador, inspiração, artes relacionadas, diretório e projetos entram no índice.
- Instagram: guia de compra, artes relacionadas e projetos têm bloco `social`. Fotos de terceiros da inspiração não vão
  para o Instagram (mesma regra das imagens de livros).
