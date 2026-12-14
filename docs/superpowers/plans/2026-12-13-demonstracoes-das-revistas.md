# Demonstrações das revistas — plano de execução

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development (recomendado) ou
> superpowers:executing-plans para executar este plano tarefa por tarefa. Os passos usam caixas (`- [ ]`).

**Objetivo:** um tipo novo de projeto, a demonstração, que reconta um artigo de revista com as fotos e os desenhos
dele, cada imagem com crédito. Os 5 projetos-modelo vão para o fim da lista. Saem 5 pilotos.

**Arquitetura:** a coleção `projects` vira uma união `model | demo` (campo `kind`, padrão `model`). A mesma rota e
a mesma view atendem os dois tipos, com variações. As imagens saem dos PDFs por uma ferramenta fora do git
(`_acervo/ferramentas/fotos_revistas.py`). Ela separa originais e editadas por demonstração e publica JPGs em
`src/assets/magazine-photos/<key>/NN.jpg`.

**Tecnologia:** Astro 7 + MDX, `astro/zod`, Vitest. Python 3 com PyMuPDF e PyYAML num venv em
`_acervo/ferramentas/.venv`. `sips` (macOS) para reduzir e converter.

**Design:** [docs/superpowers/specs/2026-12-13-demonstracoes-das-revistas-design.md](../specs/2026-12-13-demonstracoes-das-revistas-design.md).
Leia o design inteiro antes de qualquer tarefa.

## Restrições globais

- **Imagens:** até **1000 px no lado maior**, em JPG, em `src/assets/magazine-photos/<key>/NN.jpg`.
- **Crédito:** cada imagem leva crédito com revista, número e **página impressa** (não a página do PDF). Quando a
  revista nomear o fotógrafo, ele entra também.
- **O que entra:** entram fotos com o rosto do artista, desenhos e esboços da revista, e fotos com setas ou números
  impressos (marcadas como `marcacao: true`). Legenda e texto da revista ficam **fora** do recorte.
- **Texto:** é do Nebari, parafraseado, nunca uma tradução do artigo. Cada informação do artigo leva `<Ref>` com a
  página impressa. `<Quote>` só curto, no original e com tradução. Segue `docs/guia-de-escrita.md`.
- **Datas** reais do artigo ficam como estão.
- **Fora do Instagram e da OG:** demonstrações não têm bloco `social`, e a imagem OG não usa foto de revista.
- **Código:** identificadores em inglês. Todo texto de interface fica em `src/i18n/locales/{pt,en,es}/index.ts`, com
  paridade de chaves.
- **Texto corrido** justificado, na coluna toda; não limitar a largura da linha.
- **Acervo:** `_acervo/` nunca entra no git; nos worktrees, use o caminho absoluto
  `/Users/carvalhocortes/Documents/Pessoal/Site Bonsai/_acervo`. PDFs originais em
  `/Users/carvalhocortes/Library/CloudStorage/OneDrive-Pessoal/07 - Referências/Bonsai/02 - Revistas/`.
- **Commits:** em português, no formato Conventional Commits do repo (ex.: `feat(projetos): …`). **Sem linha
  `Co-Authored-By` nem assinatura de IA** (regra do dono).
- **Branch e PR:** branch `feat/demonstracoes-revistas` a partir de `main`, numa PR só, com os commits empilhados
  por assunto.

## Foco da revisão

1. **Versão editada com outra extensão.** O dono salva em `editadas/` com o mesmo nome, mas pode ser `.jpg`, `.tif`
   ou `.png`. `publicar` precisa usar essa versão (teste em `--self-test`, Tarefa 1).
2. **Rodar `publicar` de novo depois da edição.** O nome `NN.jpg` não muda e o MDX não precisa mudar (teste em
   `--self-test`, Tarefa 1).
3. **Numeração das fontes na demonstração.** O artigo citado nos créditos das fotos e no texto aparece **uma vez**
   na lista de fontes, com todas as páginas (verificação no HTML, Tarefa 4).
4. **Ficha da espécie com demo e modelo juntos (pinheiro-negro).** Nada de "undefined anos" nem zona vazia
   (verificação no HTML, Tarefa 6).
5. **Etapa sem `when`.** Não aparece linha de época vazia na etapa nem na linha do tempo (verificação no HTML,
   Tarefa 4).

---

### Task 1: Ferramenta de recorte e recortes do Kimura (fora do git)

**Arquivos:**

- Criar: `_acervo/ferramentas/fotos_revistas.py`
- Criar: `_acervo/fotos-revistas/LEIA-ME.md`
- Criar: `_acervo/fotos-revistas/kimura-juniper/recortes.yaml` (e o que a ferramenta gera: `originais/`, `editadas/`,
  `INDICE.md`, `folha.png`)
- Gerado no repo (commit só na Tarefa 4): `src/assets/magazine-photos/kimura-juniper/NN.jpg`

**Interfaces:**

- Produz o CLI `fotos_revistas.py`:
  - `grade <pdf> <pagina_pdf> <saida.png>`: renderiza a página com uma grade de 10% numerada, para estimar as caixas.
  - `recortar <key>`: lê `_acervo/fotos-revistas/<key>/recortes.yaml` e, para cada item, faz
    `page.get_pixmap(dpi=300, clip=caixa)` em cor e grava `originais/<nome>.png`. Gera `INDICE.md`, uma tabela com
    arquivo, etapa, o que mostra, página impressa, página do PDF e marcação, e `folha.png`, a folha de contato com
    o nome sobre cada recorte. Cria `editadas/` vazia se não existir.
  - `publicar <key> [--destino <raiz do repo>]`: para cada `nome`, escolhe `editadas/<nome>.*` (qualquer extensão)
    se houver, senão `originais/<nome>.png`. Grava `<destino>/src/assets/magazine-photos/<key>/<NN>.jpg` com
    `sips -Z 1000 -s format jpeg -s formatOptions 82`. `NN` são os 2 primeiros caracteres de `nome`. O destino
    padrão é a cópia principal do repo.
  - `--self-test`: roda os asserts abaixo e sai.
- Formato de `recortes.yaml` (as chaves são em português, porque o arquivo é do dono):

```yaml
pdf: 'BONSAI TODAY. n. 18.pdf' # nome em 02 - Revistas/
fotos:
  - nome: 01-recuperar-a-arvore-p18 # NN-etapa-em-poucas-palavras-p<página impressa>
    pagina_pdf: 10
    pagina: 18 # impressa; vai no crédito
    caixa: [0.05, 0.08, 0.48, 0.40] # x0, y0, x1, y1 em fração da página do PDF
    marcacao: false # setas, números ou letras impressos sobre a imagem
    etapa: 'Primeiro ano: só recuperar a árvore'
    mostra: 'o junípero como Kimura o comprou, de frente'
```

- [ ] **Passo 0: Branch**

Crie a branch `feat/demonstracoes-revistas` a partir de `main` (com subagentes, num worktree via
superpowers:using-git-worktrees). O `--destino` dos passos seguintes é a raiz dessa cópia.

- [ ] **Passo 1: Criar o venv**

Rode `python3 -m venv "_acervo/ferramentas/.venv" && "_acervo/ferramentas/.venv/bin/pip" install pymupdf pyyaml`.
Esperado: `import pymupdf, yaml` funciona com `_acervo/ferramentas/.venv/bin/python -I -c`.

- [ ] **Passo 2: Escrever `--self-test` primeiro**

Asserts, numa pasta temporária:

- `escolher_fonte(pasta, '03-x-p20')` devolve `editadas/03-x-p20.tif` quando ela existe junto de
  `originais/03-x-p20.png`; sem editada, devolve a original.
- `numero('03-x-p20') == '03'`.
- `validar(manifesto)` recusa: caixa fora de 0–1 ou com x0 ≥ x1; `pagina` ausente; `nome` repetido; dois nomes com o
  mesmo `NN`; `nome` sem o sufixo `-p<pagina>` igual ao campo `pagina`.
- Rodar `publicar` duas vezes sobre o mesmo manifesto gera os mesmos nomes de saída.

- [ ] **Passo 3: Rodar e ver falhar**

Rode `_acervo/ferramentas/.venv/bin/python -I _acervo/ferramentas/fotos_revistas.py --self-test`.
Esperado: falha (funções inexistentes).

- [ ] **Passo 4: Implementar os quatro comandos**

Implemente até o `--self-test` passar. Erros de manifesto saem com o nome do item e o campo com problema.

- [ ] **Passo 5: Escrever `_acervo/fotos-revistas/LEIA-ME.md`**

Explique, para o dono: a pasta por demonstração, onde salvar a versão editada (mesmo nome, qualquer extensão) e como
publicar (o comando exato). Diga também que o `NN` do nome nunca muda depois de publicado.

- [ ] **Passo 6: Montar `recortes.yaml` do Kimura**

Leia o artigo em `_acervo/ocr/BONSAI_TODAY_n_18_pdf.txt` (começa na página 10 do PDF; a impressa 18 está na p. 10 e
a 20 na p. 11, porque o PDF tem duas páginas impressas por folha). Gere a `grade` de cada página do artigo, olhe as
imagens e registre **toda** foto e desenho de etapa, na ordem do artigo, com a página impressa certa de cada um.

- [ ] **Passo 7: Recortar e conferir**

Rode `recortar kimura-juniper` e abra `folha.png`. Ajuste as caixas até que cada recorte tenha só a imagem, sem
legenda nem texto. Confira se o PDF é colorido; se for em tons de cinza, fica assim.

- [ ] **Passo 8: Publicar no worktree**

Rode `publicar kimura-juniper --destino <worktree>`. Esperado: `src/assets/magazine-photos/kimura-juniper/01.jpg…`,
cada um com no máximo 1000 px no lado maior (confira com `sips -g pixelWidth -g pixelHeight`). Não há commit nesta
tarefa.

---

### Task 2: Referência ABNT de artigo de revista

**Arquivos:**

- Modificar: `src/lib/sources.ts` (`sourceSchema`, `abntParts`, função nova)
- Modificar: `src/components/SourceList.astro`, `src/views/ReferencesView.astro`
- Testar: `tests/sources-article.test.ts` (novo)

**Interfaces:**

- Produz:
  - `sourceSchema` com os campos opcionais `periodical: text`, `issue: z.union([z.number().int().positive(), text])`
    e `pages: text`.
  - `articleImprint(s: Pick<Source, 'place' | 'issue' | 'pages' | 'year'>): string`, que devolve, por exemplo,
    `'n. 18, p. 18-25, 1992.'`. Junta, nesta ordem e só o que existir: local, `n. <issue>`, `p. <pages>` e ano,
    separados por vírgula, com ponto final.
  - `abntParts()` devolve também `periodical?: string`. Com `periodical`, tanto `imprint` quanto `brief` passam a
    ser `articleImprint(s)`.
  - `periodicalLabel(key: string): string`, que devolve `'Bonsai Today, n. 18'` (usado nos créditos).
- Renderização com `periodical`: `AUTOR. Título do artigo. <strong>Periódico</strong>, n. 18, p. 18-25, 1992.` O
  negrito vai no periódico, não no título. Sem `periodical`, nada muda.

- [ ] **Passo 1: Teste que falha**

```ts
import { describe, expect, it } from 'vitest';
import { articleImprint, sourceSchema } from '../src/lib/sources';

describe('artigo de revista', () => {
  it('monta número, páginas e ano', () => {
    expect(articleImprint({ issue: 18, pages: '18-25', year: 1992 })).toBe(
      'n. 18, p. 18-25, 1992.',
    );
  });
  it('omite o que falta', () => {
    expect(articleImprint({ issue: 45 })).toBe('n. 45.');
  });
  it('aceita os campos de periódico no schema', () => {
    const ok = sourceSchema.safeParse({
      citation: 'KIMURA, 1992',
      author: 'KIMURA, Masahiko',
      title: 'T',
      periodical: 'Bonsai Today',
      issue: 18,
      pages: '18-25',
      year: 1992,
      language: 'en',
    });
    expect(ok.success).toBe(true);
  });
});
```

- [ ] **Passo 2:** `npx vitest run tests/sources-article.test.ts`. Esperado: FAIL (`articleImprint` não existe).
- [ ] **Passo 3:** implemente as interfaces acima e o ramo de `periodical` nos dois renderizadores.
- [ ] **Passo 4:** `npm test`. Esperado: PASS, com as fontes atuais intactas.
- [ ] **Passo 5: Commit**

```bash
git add src/lib/sources.ts src/components/SourceList.astro src/views/ReferencesView.astro tests/sources-article.test.ts
git commit -m "feat(fontes): referência ABNT de artigo de revista"
```

---

### Task 3: Tipo `demo` no schema, nas páginas e nos textos

**Arquivos:**

- Criar: `src/lib/contentSchemas.ts`, que recebe o `social` de hoje e passa a ter `modelProjectSchema`,
  `demoProjectSchema` e `projectSchema`
- Modificar: `src/content.config.ts` (importa `social` e `projectSchema` de lá)
- Modificar: `src/lib/projects.ts`
- Modificar: `src/components/ProjectStage.astro`, `src/views/ProjectView.astro`, `src/views/ProjectsIndexView.astro`,
  `src/components/SpeciesProjects.astro`, `src/pages/og/[...path].png.ts`
- Modificar: `src/i18n/locales/{pt,en,es}/index.ts`
- Modificar: `tests/content.test.ts` (alt das fotos), `tests/translations.test.ts` (projetos por tipo)
- Testar: `tests/project-schema.test.ts` (novo)
- Docs: `docs/decisions/0019-demonstracoes-das-revistas.md` (novo), `docs/decisions/0004-…md` (nota no status),
  `docs/decisions/README.md` (linha da 0019), `docs/plano-descoberta-e-inspiracao.md` (uma linha apontando para o
  design)

**Interfaces:**

- Consome: `periodicalLabel()` da Tarefa 2.
- Produz:
  - `projectSchema = z.union([modelProjectSchema, demoProjectSchema])`.
    - Model: o schema atual, com `kind: z.literal('model').default('model')`.
    - Demo: `key`, `title`, `description`, `species`, `kind: z.literal('demo')`, `source`, `artist`,
      `photographer?`, `sources` (padrão `[]`), `translatedFrom?` e `updated`. As etapas
      (`stages`, `.min(1)`) têm `{ title, when?: string, lessons: string[] (padrão []), photos: { file, page: int > 0,
alt }[] (.min(1)) }`. Sem `zone` e sem `social`.
  - Em `projects.ts`:
    - os tipos `ModelData`, `DemoData` e `DemoPhoto`;
    - `isDemo(p: Project): p is Project & { data: DemoData }`;
    - `projectYears(p: Project): number | undefined` (undefined para demo);
    - `photoImage(file: string): ImageMetadata | undefined`, via `import.meta.glob('../assets/magazine-photos/**/*.jpg')`;
    - `projectCover(p)`: para demo, a última foto;
    - `getProjects()` ordena as demos primeiro e depois os modelos, por título dentro de cada grupo.
  - `<Stage n of={frontmatter}>` vale para os dois tipos. Para demo, mostra `when` só quando existe (sem linha
    vazia). Cada foto vai num `<figure>` com `data-zoom` e legenda
    `{t('projects.photoCredit')}: [fotógrafo · ]{periodicalLabel(source)}, p. {page} <Ref source page />`.
  - Chaves novas de i18n, com o texto em PT; EN e ES são traduções:

| chave                    | PT                                                                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `projects.demosHeading`  | Passo a passo das revistas                                                                                                                |
| `projects.modelsHeading` | Projetos-modelo                                                                                                                           |
| `projects.demoTitle`     | Passo a passo da revista                                                                                                                  |
| `projects.demoNote`      | As fotos e os desenhos desta página foram reproduzidos da revista citada, para estudo, com o crédito em cada imagem. O texto é do Nebari. |
| `projects.basedOn`       | Baseado em                                                                                                                                |
| `projects.artist`        | Artista                                                                                                                                   |
| `projects.magazine`      | Revista                                                                                                                                   |
| `projects.photoCredit`   | Imagem                                                                                                                                    |

- Chaves alteradas: `projects.intro` = "Árvores acompanhadas etapa por etapa, com o que foi feito, quando e por quê.
  Primeiro, passo a passo de mestres publicados em revistas, com as imagens originais; depois, projetos-modelo
  ilustrados para o clima do Brasil. Cada etapa leva à lição da técnica usada."; `projects.forSpecies` = "Projetos
  com esta espécie"; `projects.description` é ajustada no mesmo sentido.
- Comportamento das páginas (detalhes de layout ficam com quem implementa, conforme o design):
  - **ProjectView demo:** não tem o aviso de projeto-modelo nem a nota de ilustração. Tem `demoNote` e a linha
    "Baseado em" com a chamada do artigo. Na lateral ficam Espécie, Artista, Revista (`periodicalLabel` + ano) e o
    número de etapas, e a linha do tempo mostra só `when` quando há. As citações são montadas como
    `provideCitations(Astro.locals, [{ source: d.source }, ...fotos em ordem → { source: d.source, page },
...refsInMdx(body)])`.
  - **Índice:** tem dois `<h2>`, `demosHeading` primeiro e depois `modelsHeading`. O aviso de projeto-modelo fica
    só sob o segundo. O cartão de demo mostra "Espécie · Revista n. X" e "N etapas". Um grupo vazio não aparece.
  - **SpeciesProjects:** para demo, mostra "N etapas · Bonsai Today, n. 18" em vez de anos.
  - **OG:** o eyebrow de demo é `${t('projects.title')} · ${t('projects.demoTitle')}`.
  - **Testes de conteúdo e tradução:** modelo continua como hoje. Para demo, verificam:
    - cada `photos[].file` existe como `src/assets/magazine-photos/<file>.jpg`;
    - todo `alt` está preenchido;
    - `source` existe em `sources.yaml`, com `periodical` e `issue`;
    - o esqueleto `stages.map(({ lessons, photos }) => ({ lessons, photos: photos.map(({ file, page }) => ({ file,
page })) }))` é igual ao do PT;
    - a ordem por ano e estação não se aplica.
    - Também entram `kind`, `source`, `artist` e `photographer` em `sharedFields.projects`.

- [ ] **Passo 1: Teste que falha**, em `tests/project-schema.test.ts`, contra `projectSchema`:
  - arquivo modelo sem `kind` → sai `kind: 'model'`;
  - modelo sem `zone` → falha;
  - demo válida → sai `kind: 'demo'`;
  - demo sem `source` → falha;
  - etapa de demo com `photos: []` → falha;
  - demo com `photos[0].page: 0` → falha.
- [ ] **Passo 2:** `npx vitest run tests/project-schema.test.ts`. Esperado: FAIL (o módulo não existe).
- [ ] **Passo 3:** crie `contentSchemas.ts` e ligue-o em `content.config.ts`. Esperado: o teste novo passa.
- [ ] **Passo 4:** implemente `projects.ts`, as views, os componentes, a OG e o i18n, e ajuste os dois testes
      existentes.
- [ ] **Passo 5: Sem regressão.** Rode `npm test && npm run lint && npm run build`. Esperado: tudo passa, e
      `dist/projetos/index.html` mostra os 5 modelos sob "Projetos-modelo", sem o título de demos, porque o grupo ainda
      está vazio.
- [ ] **Passo 6: ADR 0019.** Registre o tipo `demo`, a regra das imagens (decisão do dono de 2026-12-13, art. 46,
      III, restrita a esta seção), a forma do crédito, o limite de 1000 px e a exclusão de Instagram e OG. Status
      "Aceito". Na 0004, acrescente ao status: "revista em parte pela 0019". Inclua a linha no README das ADRs.
- [ ] **Passo 7: Commit**

```bash
git add src/lib/contentSchemas.ts src/content.config.ts src/lib/projects.ts src/components/ProjectStage.astro \
  src/views/ProjectView.astro src/views/ProjectsIndexView.astro src/components/SpeciesProjects.astro \
  "src/pages/og/[...path].png.ts" src/i18n/locales tests docs/decisions docs/plano-descoberta-e-inspiracao.md \
  docs/superpowers
git commit -m "feat(projetos): tipo demonstração, com fotos de revista e crédito"
```

---

### Task 4: Demonstração do Kimura (piloto e prova do formato)

Siga o **Procedimento de piloto** abaixo com os parâmetros da linha `kimura-juniper` (os recortes já saíram na
Tarefa 1). Verificações a mais nesta tarefa:

- [ ] `dist/projetos/index.html` tem "Passo a passo das revistas" **antes** de "Projetos-modelo".
- [ ] Na página da demo em `dist/`, a lista de fontes tem **um** item para `kimura-bt18`, com todas as páginas das
      fotos (Foco 3).
- [ ] Em etapa sem `when`, não sai elemento de época vazio (Foco 5).
- [ ] Veja a página no navegador (`npm run dev`, em `/projetos/<slug>/`): fotos, créditos, chamada numerada, lightbox
      e texto justificado.
- [ ] Commit `feat(projetos): demonstração do Kimura reestilizando um junípero`.
- [ ] **PARADA:** mostre a página ao dono (texto, crédito, bloco "Baseado em", recortes) e espere o OK antes da
      Tarefa 5. Os ajustes que ele pedir entram aqui, antes de seguir.

---

### Task 5: Os outros 4 pilotos (em paralelo)

Um subagente por piloto, cada um no seu worktree a partir do commit da Tarefa 4. Cada um segue o **Procedimento de
piloto** com a sua linha da tabela: recortes (Tarefa 1, passos 6 a 8, com a sua `key`), conteúdo e um commit. No
fim, aplique os 4 commits na branch, em sequência (`git cherry-pick`), e rode `npm test && npm run build`.

---

### Task 6: Verificação final e PR

- [ ] `npm test && npm run lint && npm run format:check && npm run build`. Esperado: tudo passa.
- [ ] `grep -rl "undefined" dist --include=index.html` não devolve página de projeto nem ficha de espécie (Foco 4).
      Confira a ficha do pinheiro-negro com o modelo e a demo de Matsuo juntos.
- [ ] `npm run check:links` e `npm run check:a11y`. Esperado: sem erro novo.
- [ ] `npm run social` não quebra e não gera carrossel para demo.
- [ ] Mude o design para "Status: Implementado".
- [ ] Abra a PR com `gh pr create`, em português: resumo, os 5 pilotos, a nota de que as imagens publicadas são os
      recortes brutos e que a edição do dono entra depois com `publicar`, e um link para a ADR 0019. Sem assinatura de
      IA.

---

## Procedimento de piloto

Parâmetros:

| key                  | slug pt / en / es                                                                      | fonte (`sources.yaml`) | PDF · páginas do PDF         | espécie                                           | artista                                       |
| -------------------- | -------------------------------------------------------------------------------------- | ---------------------- | ---------------------------- | ------------------------------------------------- | --------------------------------------------- |
| `kimura-juniper`     | `kimura-junipero-abandonado` / `kimura-neglected-juniper` / `kimura-enebro-abandonado` | `kimura-bt18`          | BONSAI TODAY. n. 18 · 10–    | `juniper`                                         | Masahiko Kimura                               |
| `matsuo-black-pine`  | `pinheiro-negro-de-matsuo` / `matsuo-black-pine` / `pino-negro-de-matsuo`              | `matsuo-bt20`          | BONSAI TODAY. n. 20 · 20–    | `black-pine`                                      | Kusida Matsuo                                 |
| `cuttings-to-shohin` | `estacas-ate-o-shohin` / `cuttings-to-shohin` / `esquejes-hasta-el-shohin`             | `kato-bt08`            | BONSAI TODAY. n. 08 · 12–22  | a escolher entre as do artigo que existem no site | Hatsugi Kato, Gansuke Hamano e Yamasaki Sakae |
| `real-prebonsai`     | `pre-bonsai-de-verdade` / `real-prebonsai` / `prebonsai-real`                          | `miquel-bp45`          | BONSÁI PASIÓN. n. 45 · 48–   | `crabapple` (conferir se o manzano é _Malus_)     | J. M. Miquel                                  |
| `maple-thirty-years` | `bordo-em-trinta-anos` / `maple-thirty-years` / `arce-en-treinta-anos`                 | `esprit59-mochikomi`   | ESPRIT BONSAÏ. n. 59 · 54–58 | `maple`                                           | a conferir no artigo                          |

Passos:

- [ ] **1. Ler o artigo** no OCR (`_acervo/ocr/<arquivo>`): autor, título exato, ano, páginas impressas de início e
      fim, fotógrafo (se houver) e as etapas. Nome japonês: confira no texto qual é o sobrenome ("Mr. Matsuo" → MATSUO,
      Kusida) antes de escrever o `author` ABNT.
- [ ] **2. Recortes:** Tarefa 1, passos 6 a 8, com esta `key`. Se o artigo render menos de 4 etapas com imagem,
      pare e proponha a troca ao coordenador (alternativas no design).
- [ ] **3. Fonte:** acrescente a entrada em `src/data/sources.yaml`, na seção "Revistas", com `citation`, `author`,
      `title`, `periodical`, `issue`, `pages`, `year` (se houver) e `language`. Preencha só o que foi conferido.
- [ ] **4. MDX em PT** em `src/content/projects/pt/<slug>.mdx`: frontmatter com `kind: demo` e todos os campos do
      schema. Cada etapa tem `photos`, com `file: <key>/<NN>`, a `page` impressa e um `alt` que descreve a imagem. O
      corpo tem um `<Stage n={i} of={frontmatter}>` por etapa, com o nosso texto: o que foi feito, por quê e o `<Ref>`
      com página. Pode fechar com uma seção "O que levar deste caso". As lições existem (`grep -h "^key:"
src/content/lessons/pt/*.mdx`), e `sources:` lista as obras na ordem em que aparecem.
- [ ] **5. EN e ES:** o nosso texto traduzido, com o mesmo esqueleto (mesmas `photos`, `file`, `page` e `lessons`),
      `alt` traduzido e `translatedFrom` com a data do PT.
- [ ] **6. Verificar:** `npm test && npm run build`. Abra a página em `dist/` e confira as imagens, os créditos, a
      lista de fontes e o texto.
- [ ] **7. Commit**, só com os arquivos do repo:

```bash
git add src/assets/magazine-photos/<key> src/data/sources.yaml src/content/projects/*/<slug>*.mdx
git commit -m "feat(projetos): demonstração <assunto>"
```
