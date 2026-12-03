# 0014. Todo texto traduzível fica em `src/i18n/locales`, uma pasta por idioma

Data: 2026-12-02 · Status: Aceito (ajusta a 0002)

## Contexto

A 0002 pôs os textos de interface em `src/i18n/locales/<código>.ts`, mas os dados que cresceram depois guardaram o
próprio texto em `pt`/`en`/`es` dentro de cada entrada: glossário, estilos, tamanhos e calendário em `src/data/*.yaml`.
A tradução ficou espalhada em dois lugares, com dois jeitos de conferir paridade (tipos para a interface, testes
específicos para cada YAML). As notas das obras em `sources.yaml` só existiam em português e apareciam assim nas
páginas em inglês e espanhol, sem nenhum teste reclamar. Criar um idioma exigia editar seis arquivos de dados, além do
arquivo do idioma.

## Decisão

- **Todo texto traduzível que não é lição, espécie ou página mora em `src/i18n/locales/<código>/`**, uma pasta por
  idioma:
  - `index.ts`: `htmlLang`, `name`, `routes`, `messages` e o registro dos arquivos abaixo;
  - `glossary.ts` (termo e definição), `styles.ts` (nome e descrição), `sizes.ts` (nome, altura, manuseio, texto
    alternativo e descrição), `calendar.ts` (texto de cada tarefa) e `sources.ts` (observação de cada obra).
- **`src/data/*.yaml` guarda só fatos**, iguais em todos os idiomas: obras e páginas citadas, imagens, grafia
  japonesa, termos relacionados, ordem e fonte das tarefas. O YAML e o arquivo do idioma se ligam pela chave (no
  calendário, cada tarefa ganhou um `id` estável).
- **O português define as chaves**, como na 0002: `GlossaryKey`, `CalendarTaskKey` e `SourceNoteKey` vêm de
  `locales/pt/`; estilos e tamanhos usam as listas de `src/lib/`. Os outros idiomas são tipados com
  `LocaleDefinition`, então faltar uma chave quebra a checagem de tipos.
- **Testes** (`tests/translations.test.ts`) conferem, em todas as seções, que cada idioma tem exatamente os mesmos
  textos do português e nenhum vazio, que as chaves do YAML batem com as do português e que **nenhum YAML de
  `src/data` volta a ter campo de texto traduzido** (`pt`, `en`, `es`, `term`, `definition`, `name`, `description`,
  `height`, `handling`, `alt`, `note`).
- Lições, espécies e páginas continuam em MDX por idioma (0003): são textos longos com componentes, não dados.

## Alternativas

- **Manter o texto nos YAML, ao lado dos fatos:** cada entrada fica completa num lugar só, o que ajuda a escrever um
  termo novo de uma vez. Perde a checagem de tipos, espalha a tradução e foi o que deixou as notas das obras sem
  tradução.
- **Um arquivo único por idioma com tudo:** o `pt.ts` passaria de 1.500 linhas e misturaria interface com
  glossário. A pasta mantém um arquivo por assunto sem perder o "tudo de um idioma num lugar só".
- **YAML/JSON por idioma em vez de TypeScript:** mais simples de editar, mas sem tipos (mesmo motivo da 0002).

## Consequências

- ✅ Traduzir ou revisar um idioma é trabalhar numa pasta; criar um idioma é copiar `locales/en/`.
- ✅ Tipos e testes pegam texto faltando em qualquer parte, inclusive nas notas das fontes.
- ⚠️ Um termo, estilo, tamanho ou tarefa novo exige editar dois lugares: os fatos no YAML (quando houver) e o texto
  em cada idioma. Os testes apontam o que faltar.
- ⚠️ O `id` de uma tarefa do calendário não deve mudar depois de criado, mesmo que ela mude de estação; ele só liga
  os arquivos e não aparece no site.
