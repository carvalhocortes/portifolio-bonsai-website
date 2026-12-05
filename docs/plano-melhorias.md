# Plano de melhorias (auditoria de 2026-12-04)

Plano de execução para um orquestrador (Opus) com agentes em paralelo. Origem: auditoria de conteúdo, segurança e
código, design e imagens feita em 2026-12-04. Prioridade do dono: **a trilha** (conteúdo e design) e **instruções
ilustradas**.

## Como executar

1. Rodar a **Onda 0** sozinha (um agente). Ela cria o formato, os componentes e as convenções de que todos dependem.
   Fazer commit na branch `feat/melhorias-trilha`, criada a partir da `main`.
2. Disparar a **Onda 1**: um agente Opus por frente, cada um no seu worktree criado a partir da branch acima, todos ao
   mesmo tempo. Cada frente só toca nos arquivos da sua coluna "Dona de".
3. **Onda 2**: o orquestrador traz os commits de cada worktree para a branch única, empilhados por assunto, resolve os
   arquivos compartilhados, roda a verificação completa e abre **uma PR só**.

Regras para todos os agentes:

- Node 26 (`nvm use`; o Node padrão da máquina é 20 e o Astro recusa).
- Antes de entregar: `npm run format:check`, `npm test`, `npm run build`. Tudo verde.
- Toda mudança em `pt` vai também em `en` e `es` no mesmo commit (o deploy falha sem paridade). Atualizar `updated` e
  `translatedFrom`.
- Commits em Conventional Commits, por escopo, **sem coautoria nem assinatura de IA**. Não fazer push nem abrir PR: isso
  é do orquestrador.
- `_acervo/` é só leitura e nunca entra no repositório. Usar `_acervo/fontes/` (as revistas estão em branco em
  `texto/`). No worktree, ler pelo caminho absoluto do checkout principal.
- Seguir `docs/guia-de-escrita.md` (já com as mudanças da Onda 0) e as ADRs. Identificadores em inglês, texto de
  interface em `src/i18n/locales`.
- Imagem aquarelada não se gera aqui: para **tudo** que precisar de imagem, o agente escreve o **prompt** (sem
  perguntar) e o dono gera no Nano Banana. Os prompts desta rodada vão para um arquivo novo,
  `docs/prompts-melhorias.md` (ver Onda 2). Diagrama de linha é SVG feito pelo próprio agente.
- No relatório final de cada frente: commits, o que ficou de fora e **pedidos para arquivos de outra frente** (termos
  de glossário, tarefas de calendário, fontes novas), em lista.

## Onda 0: fundação (bloqueia as demais)

**1. Formato de lição** (em `docs/guia-de-escrita.md`). Trocar a regra "Fontes que discordam: mostre as posições" por:

- A lição ensina a fazer. Cada seção técnica abre com a **recomendação para o Brasil** (por zona quando muda), em
  frase direta, e só depois explica.
- Divergência entre autores vai num bloco recolhível "O que dizem os autores", depois da recomendação. Nunca no lugar
  dela. Se as fontes divergem, a lição escolhe e diz de que a escolha depende.
- No máximo um `<Ref>` por parágrafo ou item de lista; referências repetidas da mesma obra se juntam. Nome de autor no
  corpo só quando a autoria é a informação.
- Estrutura fixa: o que você vai conseguir fazer · o que precisa saber antes (links) · material · **passo a passo
  numerado** · erros comuns · como saber se deu certo · por zona (quando muda) · o que dizem os autores · para levar.
- Tamanho do corpo por nível: iniciante 900–1.300 palavras; intermediário 1.300–1.900; avançado 1.800–2.800.
- Toda técnica manual tem sequência ilustrada; toda geometria (ângulo, ponto de corte, proporção, ordem) tem diagrama.
- Todo termo técnico na primeira ocorrência liga ao glossário; toda lição liga a pelo menos duas outras e às espécies
  que cita.

**2. Componentes novos** (`src/components/`, exportados em `mdx.ts`):

- `Steps` / `Step`: sequência numerada; cada passo tem texto e, opcionalmente, imagem (`img`, `alt`). Em grade no
  desktop, empilhado no celular.
- **Imagem pendente:** onde entra uma imagem que ainda não foi gerada, o site mostra um placeholder ("Ilustração em
  preparo") na proporção final, com `pending="IMG-xxx"` em `Figure`, `Step` ou `Compare`. `npm run images:pending`
  lista o que falta gerar. Nunca omitir a imagem prevista.
- `Compare`: dois quadros lado a lado, "certo" e "errado", com rótulo vindo de `locales` e marca que não dependa só
  de cor.
- `Authors`: bloco recolhível (`<details>`) "O que dizem os autores".
- `Diagram`: moldura para SVG próprio, com `title`/`desc` acessíveis e rótulos vindos de `locales`; seguir
  `StyleDiagram.astro` e `BonsaiAnatomy.astro` no traço e nos tokens de cor (claro e escuro).
- `Figure`: passar a exigir `caption` em lição (dizer o que observar) e ganhar `srcset`/`sizes`.
- Teste novo: lição técnica sem `Steps` falha; `Figure` de lição sem `caption` falha.

**3. Convenções para evitar conflito entre frentes:**

- Rótulos de diagrama: um arquivo por lição em `src/i18n/locales/<idioma>/diagrams/<key>.ts`, agregados por um índice
  gerado por glob (nenhuma frente edita arquivo comum).
- Prompts: cada frente escreve em `docs/prompts-pendentes/<frente>.md` (na Onda 2, juntados em
  `docs/prompts-melhorias.md`), no formato de `docs/prompts-de-imagem.md`
  (prefixo de estilo, proporção, frase final "completely wordless", nome do arquivo). Quadros de passo: **sem texto e
  sem número na imagem**; o número vem do HTML.
- Faixas de id de imagem: L1 `IMG-200…219`, L2 `220…239`, L3 `240…259`, L4 `260…279`, L5 `280…299`, L6 `300…319`,
  L7 `320…339`, L8 `340…359`, L9 `360…379`. Refazer de imagem existente mantém o id.
- `src/data/sources.yaml`: a Onda 0 inclui o que falta do acervo (Ferri, Buehler, Kobayashi, os dois artigos de Clark
  sobre tanuki; conferir em `_acervo/catalog.json`). Frente que precisar de outra fonte pede no relatório.

**4. Nova ordem da trilha** (a Onda 0 só registra a tabela no `PLANO.md`; cada frente aplica `level`/`order` nas suas
lições). Slugs existentes não mudam.

| Nível         | Ordem                                                                                                                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iniciante     | 1–14 como hoje; a 14 passa a ser "Propagação: semente e estaca"                                                                                                                                                                                           |
| Intermediário | 1 Frente e desenho · 2 Do viveiro ao pré-bonsai · 3 Tronco e nebari · 4 Ramificação e desfolha · 5 **Poda de formação** · 6 **Alporquia** · 7 **Estilos em detalhe** · 8 Florestas e rochas · 9 **Floríferas e frutíferas** · 10 Vasos · 11 Método Hidaka |
| Avançado      | 1 Design e estética · 2 Reestilização · 3 Enxertia (sobe de nível) · 4 Madeira morta · 5 Pinheiro-negro · 6 **Juníperos** · 7 **Satsuki** · 8 Coleta responsável · 9 Shohin e mame · 10 Exposição                                                         |

Em negrito, lições novas.

## Onda 1: frentes em paralelo

### Lições (L1–L9)

Cada frente reescreve as suas lições no formato novo (pt, en, es), cria os diagramas SVG, escreve os prompts das
sequências e corrige `level`/`order`. Dona de: os `.mdx` listados nos três idiomas, os seus arquivos em
`locales/*/diagrams/`, os seus SVGs e o seu arquivo de prompts.

| Frente | Lições                                                                                                                                            | O que resolver além do formato                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L1** | aramacao, ferramentas-e-materiais                                                                                                                 | "Alumínio ou cobre" fica só em ferramentas. Aramação ganha "que forma dar ao galho" (Naka I). Diagramas: ancoragem do tronco no substrato, dois galhos com um fio, 45°, arame por fora da curva. `Compare` de espiras. Sequência de 4 quadros. Refazer `IMG-004` (hoje contradiz os passos 5–7). Ferramentas rotuladas.                                                                                                                      |
| **L2** | poda-de-manutencao, ramificacao-e-desfolha, **poda de formação** (nova)                                                                           | Passo a passo na poda; teoria de dominância apical e pinçamento fica só em ramificação. Diagramas: árvore com os 6 galhos a tirar numerados, corte acima da gema (rente × toco × certo), côncavo × reto, ciclo crescer-cortar em 4 estágios, zonas de vigor. Refazer `IMG-014` (broto oposto em ramo alterno). Poda de formação com Brown.                                                                                                   |
| **L3** | transplante, substrato, vasos                                                                                                                     | Um prazo recomendado por zona, autores no bloco recolhível. Resolver a contradição do pedrisco no fundo (transplante passo 6 × Barboza em substrato). Sequência de 6 quadros do transplante; vaso em corte e em planta (tela, grampo, amarração, posição fora do centro); granulometria; proporções de vaso.                                                                                                                                 |
| **L4** | propagacao, **alporquia** (nova), enxertia-e-alporquia                                                                                            | Propagação fica com semente e estaca. Alporquia vira lição própria, juntando o que está em propagação, tronco-e-nebari e enxertia. Enxertia sobe para o avançado e ganha perfuração, enxerto de raiz e troca de folhagem em junípero (Adams, Callaham, Liang, Meislik, Bonsai Today 14, Schoech _Junipers_). Diagramas em corte por tipo de enxerto, posição do anel. Refazer `IMG-024` (face do cavaleiro virada para fora).                |
| **L5** | frente-e-desenho, do-viveiro-ao-pre-bonsai, tronco-e-nebari, design-e-estetica, reestilizacao, **estilos em detalhe** (nova)                      | Aplicar a nova ordem. Tirar a sobreposição entre frente e design (vazios, 1:6, "regras são costumes"). Fechar a proporção 1:6 × 1:10–12 com uma recomendação. Estilos em detalhe com Zane e Naka: como fazer cascata, bunjin, neagari. Mais Jeker em design. Diagramas: galhos em planta e de frente, corte de tronco e novo líder, galho de sacrifício, nebari visto de cima, boa × má muda. Refazer `IMG-021`.                             |
| **L6** | madeira-morta, pinheiro-negro-no-brasil, **juníperos** (nova)                                                                                     | Madeira morta: passo a passo de jin e de shari, alargamento ao longo dos anos, tanuki, época decidida por zona (Kimura, Schoech _Junipers_, Mistral 6, Clark). Pinheiro: em formação × formado, galho de sacrifício, arame, transplante, micorriza (Schoech _Pines_); reescrever o trecho de Hidaka, hoje colado em Leal pp. 93–96. Diagramas: 4 tipos de madeira morta, veio vivo, broto por estação, calendário visual. Refazer `IMG-030`. |
| **L7** | rega, adubacao, luz-e-local, pragas-e-doencas                                                                                                     | De resenha para rotina: critério único e depois exceções. Adubação como rotina mensal por zona em passos. Pragas com tabela visual (pedir fotos livres à frente I em vez de IA). Diagramas: seco × úmido, orientação da varanda, calendário de adubo.                                                                                                                                                                                        |
| **L8** | **satsuki** (nova), **floríferas e frutíferas** (nova), florestas-e-rochas                                                                        | Satsuki com Callaham, Naka _Satsuki_ e Ribeiro. Floríferas com Bonsai Today 16 e Noronha: botões, poda pós-floração. Florestas: planta baixa e vista frontal, âncoras na pedra, legenda para `IMG-154`.                                                                                                                                                                                                                                      |
| **L9** | o-que-e-bonsai, ganhei-um-bonsai, escolhendo-a-primeira-especie, comprando-um-bonsai, metodo-hidaka, coleta-responsavel, shohin-e-mame, exposicao | Passe mais leve: formato, legendas, links internos (o-que-e-bonsai não tem nenhum), recomendação fechada em shohin (substrato). Ilustrar onde hoje não há figura.                                                                                                                                                                                                                                                                            |

### Demais frentes

**D · Design.** Dona de: `src/styles/`, `src/layouts/`, `src/views/`, `Header`, `Ref`, `SourceRefs`, `Toc`,
`LessonNav`, `PrevNext`, `Logo`, `Wordmark`, um `Footer` novo.

- Leitura: tirar `text-align: justify` e o recuo de primeira linha do corpo; conferir a medida (60–75 caracteres).
- Citações: `Ref` vira chamada numerada discreta que leva à lista de fontes no fim da página, no lugar do ABNT inline.
- Índice da trilha (`PathView`): deixar de ser 29 cartões iguais. Numeração contínua ou "nível + número", miniatura
  por lição, o que a lição ensina a fazer, pré-requisito, marcação de lição lida (`localStorage`, com `try/catch`).
- Lição no celular: título antes do bloco de níveis; navegação de lições recolhida.
- Menu no celular: hoje rola de lado sem indicar que há mais itens; trocar por menu que mostre tudo.
- Rodapé: autoria, licença do conteúdo, repositório, contato, idiomas. Sem menção a IA.
- Contraste: `--text-faint` para cerca de `#5f6b61`; borda de campos com pelo menos 3:1; alinhar as cores antigas em
  `BaseLayout.astro:63-64` e `src/lib/cards.ts`.
- Cabeça do documento: CSP e `referrer` por `<meta>`, prop `noindex` (404 e busca), JSON-LD (`WebSite`, `Article`,
  `BreadcrumbList`).
- Peso: logo e wordmark como arquivo externo (hoje 33 KB embutidos em 388 páginas); hero com `fetchpriority="high"`;
  retrato da ficha de espécie sem `lazy`.
- Pequenos: `aria-live` no filtro de espécies; escapar `<` no JSON de `StartView.astro:118`; `CSS.escape` nos
  seletores.

**C · Código, segurança e CI.** Dona de: `.github/`, `package.json`, `astro.config.mjs`, `src/content.config.ts`,
`src/lib/`, `src/pages/`, `src/i18n/routes.ts`, `tests/`, `AskForm`, `Comments`, `Lightbox`, ADRs de código.

- Workflows: actions por SHA; `pages: write` e `id-token: write` só no job `deploy`; deploy depende do CI;
  `timeout-minutes`.
- Giscus e GoatCounter com `https://` explícito e SRI onde houver versão fixa.
- Script do `AskForm` só quando a chave existir.
- Schema zod para os oito YAML de `src/data`; teste de esquema para `url` e `licenseUrl`.
- Tirar a duplicação de `textPages`/`titleKeys` e de `getProjects` × `getLocalized`.
- SEO: descrição própria para as 13 páginas que usam a genérica; `lastmod` e filtro no sitemap.
- CI: ESLint com `eslint-plugin-astro` e `jsx-a11y`; verificação de links e âncoras sobre `dist/`; axe ou Lighthouse
  CI nas páginas-modelo (home, lição, ficha, índice da trilha).
- Limpeza: exports sem uso, dependências na seção errada, Pagefind Component UI.

**E · Espécies e dados.** Dona de: `src/content/species/`, `src/data/glossary.yaml`, `src/data/calendar.yaml` e os
`locales` desses dois.

- Zonas: picea, bétula e tsuga de `good` para `careful` no subtropical; revisar as outras coníferas de clima frio.
- Fichas novas: pingo-de-ouro, eugênia, araçá, macieira (prompts de retrato e prancha em `docs/prompts-melhorias.md`, seção 3).
- Reforçar as fichas de fonte fraca: juazeiro, rosa-do-deserto, cerejeira-do-rio-grande, tamarindo.
- Glossário: câmbio, galho de sacrifício, veio vivo, NPK, cavalo e cavaleiro, mekiri, metsumi, mekaki, ráfia, entrenó,
  calda sulfocálcica, dominância apical, mais o que as frentes L pedirem.
- Calendário: tarefas de pinheiro (velas, mekiri) e de enxertia por zona; ressalva de época em jin/shari no verão
  subtropical.

**I · Imagens fora da trilha e direitos.** Dona de: `src/assets/` (menos `generated/IMG-2xx/3xx`), `src/data/book-photos.yaml`,
`src/data/web-photos.yaml`, `ProjectStage`, `InspirationPhoto`, `pages/*/sobre.mdx`, ADR 0004.

- Fotos de livro: reduzir para 800 px no lado maior; trocar o scan de `rio-grande-cherry`.
- Origem das ilustrações (decisão 1): **não declarar geração por IA** em lugar nenhum. Ilustração própria não leva
  crédito; só aparece "Ilustração: Nebari" onde for necessário distinguir de material de terceiros (por exemplo, ao
  lado de foto de livro ou da web na mesma galeria). Alinhar a isso o comentário do `Figure.astro`, que hoje diz que
  toda imagem tem crédito, o teste que exige `credit` e a ADR 0004. A página Sobre não muda.
- Alts: descritivos nas fotos web; um alt por imagem em `ProjectStage`.
- Prompts de refazer: `species/ginkgo`, `botany/ficus-microcarpa`, `botany/weeping-fig`, `IMG-113`; hero `IMG-001`
  dentro da regra dos retratos.
- Fotos livres (Wikimedia) para as 12 espécies sem foto real e para a tabela de pragas da L7.
- Tirar `IMG-016-1x1.jpg` do build; avaliar AVIF.

## Onda 2: integração

1. Empilhar os commits na branch única, por assunto: fundação → cada frente de lição → design → código → espécies e
   dados → imagens.
2. Juntar `docs/prompts-pendentes/*.md` num **arquivo novo**, `docs/prompts-melhorias.md` (não mexer em
   `docs/prompts-de-imagem.md`), apagar a pasta de fragmentos e atender os pedidos cruzados dos relatórios. O arquivo
   novo é o que o dono leva ao Nano Banana: organizado por lição, na ordem da trilha, com as de prioridade 1 primeiro
   (aramação, poda, transplante, enxertia, propagação, madeira morta, ramificação, tronco e nebari); depois espécies e
   refações. Cada bloco pronto para copiar e colar, com o nome do arquivo de destino, a proporção e em que passo da
   lição a imagem entra. No topo, um índice com a contagem total.
3. Conferir a trilha inteira: ordem e numeração, links entre lições, nenhuma repetição nova, glossário cobrindo os
   termos.
4. Verificação completa (formatação, testes, build, links) e olhada no navegador em claro, escuro e celular: índice
   da trilha, uma lição de cada nível, uma ficha.
5. Abrir a PR com a lista de imagens que o dono precisa gerar.

## Pronto quando

- Nenhuma lição técnica sem passo a passo numerado; nenhuma seção de divergência sem recomendação.
- Densidade de referências abaixo de 2 por 100 palavras em todas as lições.
- Toda lição com pelo menos um diagrama ou sequência, com legenda; prompts escritos para todo quadro que falta.
- Lições avançadas dentro da faixa de tamanho e usando as obras especializadas do acervo.
- CI verde com as verificações novas; contraste AA em todos os pares.

## Decisões do dono (com o padrão adotado se não houver resposta)

1. **IA nas ilustrações (decidido em 2026-12-04):** não declarar. As ilustrações entram como conteúdo próprio do
   site, com crédito "Nebari" só onde for necessário.
2. **Citações numeradas** no lugar do ABNT inline: sim.
3. **Enxertia no avançado** e alporquia como lição própria: sim.
4. **E-mail nos commits:** passar a usar o `noreply` do GitHub (configuração local do git, fora do repositório); não
   reescrever o histórico.
5. **Fora do repositório, a conferir no GitHub:** HTTPS forçado, proteção da `main`, alertas de segurança.

## Estado (2026-12-04, fim da Onda 2)

Feito:

- Ondas 0 e 1 integradas na branch `feat/melhorias-trilha`, com a `main` (mapa de zonas, PR #27) trazida por merge.
  As ADRs da frente D viraram 0017 (citações numeradas) e 0018 (leitura, menu, rodapé e CSP), depois da 0016 da
  `main` (mapa de zonas).
- Trilha com 35 lições (a tabela do `PLANO.md` §7 tem 35 linhas), conferidas por teste: `level`/`order` iguais à
  tabela, sem buraco nem repetição, nos três idiomas.
- Testes da Onda 2 ligados: legenda em toda `<Figure>` de lição, `<Steps>` em toda lição técnica (só "O que é
  bonsai" fica isenta), prompt para todo `pending`, densidade de `<Ref>` abaixo de 2 por 100 palavras (contando
  títulos de passo e legendas como texto), ordem da trilha.
- Prompts juntados em [`prompts-melhorias.md`](prompts-melhorias.md): 157 imagens a gerar (57 das lições de
  prioridade 1, 85 das demais lições, 8 de espécies novas, 7 refações fora da trilha) e 9 fotos livres de pragas à
  parte.
- Pedidos cruzados: 29 termos novos no glossário e a primeira ocorrência dos termos novos ligada nas lições;
  tarefas de calendário com `lesson` (link "Como fazer" no calendário); fontes Bertoldo, Bonsai Clubs
  International, Edinger e a tabela de substrato da Morro Velho; `noindex` na 404 e na busca; GoatCounter com SRI;
  contraste AA conferido nos dois temas.
- Conferência no navegador (desktop, 375 px, claro e escuro) das lições, do índice, de uma ficha, do calendário e do
  mapa de zonas: a CSP bloqueava os `style=""` do marcador de imagem, do `start` dos passos e de seis diagramas
  (corrigido, com teste); tabelas estouravam no celular (corrigido); lasca do enxerto lateral mais visível.

Ficou de fora:

- As 157 imagens e as 9 fotos de pragas (dependem do dono).
- Contradição de época entre lições: "Poda de formação" manda podar coníferas na primavera, nunca no inverno;
  "Pinheiro-negro no Brasil" e a tarefa `subtropical-winter-7` podam galhos grossos do pinheiro no inverno. Pede
  decisão editorial.
- As seções "Antes de começar" também apontam para lições seguintes ("a rega vem logo depois"); o índice da trilha
  passou a mostrar como pré-requisito só as lições anteriores, mas o texto das seções não foi reescrito.
- Termos que existem no glossário mas não aparecem com esse nome nas lições (por exemplo, ancoragem do arame,
  dominância basal, granulometria em parte das lições) ficaram sem link.
