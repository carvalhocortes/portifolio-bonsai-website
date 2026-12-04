# 0015. Dados da fase de descoberta e inspiração

Data: 2026-12-02 · Status: Aceito

## Contexto

A fase 4 (ver `docs/plano-descoberta-e-inspiracao.md`) traz cinco páginas novas que dependem de dados estruturados:
identificador de árvore, inspiração por espécie, diretório de lugares, diários de projeto e artes relacionadas. Cada
uma precisava de um lugar para os dados e de uma regra de tradução, sem quebrar a paridade da ADR 0002.

## Decisão

- **Identificador:** as fichas ganham `leaf` (type, arrangement, size, margin; cada um é uma lista, porque gêneros
  variam), `marks` e `lookalikes`. Como o `foliage`, os campos se repetem nos três idiomas, e
  `tests/translations.test.ts` confere que batem com o PT. Os textos "como reconhecer" e a diferença de cada par
  parecido ficam em `src/i18n/locales/<idioma>/identify.ts`. Suculenta é um `mark`, não uma
  categoria de `foliage`.
- **Inspiração:** fica dentro da ficha da espécie, numa seção "Inspiração" com exemplares, progressões e "a espécie
  fora do vaso" (fotos com `kind: detail`: flor, folha, broto, árvore adulta). Não há seção nem rota própria. Os dados
  continuam em `src/data/web-photos.yaml`, por espécie, com os campos opcionais `style`, `size`, `collection`, `year`,
  `progression` e `kind`. Candidatas ainda não aprovadas ficam em `docs/inspiracao-candidatas.md`; nada é baixado sem
  aprovação.
- **Créditos das fotos:** a legenda na ficha traz o autor e o site de origem, com link para a foto original. A
  licença fica na seção "Fotos" das Referências, um item por autor e site, para onde o nome do autor leva.
- **Lugares:** `src/data/places.yaml`, só organizações, com `checked`. Item sem conferência há mais de 12 meses sai da
  página e gera aviso no build. Telefone e WhatsApp são barrados pelo teste.
- **Projetos:** coleção nova `projects` (MDX por idioma, ligada por `key`, como lições e fichas). As etapas usam tempo
  relativo (`year` + `season` do hemisfério sul) porque são projetos-modelo ilustrados, não árvores reais.
- **Textos em locales:** conforme a ADR 0014, os textos do identificador (`identify.ts`), os encontros dos lugares
  (`places.ts`, pelo `id` do lugar) e os termos e notas de fontes que esta fase acrescentou ficam em
  `src/i18n/locales/<idioma>/`; os YAML de `src/data` guardam só os fatos.
- **Artes relacionadas:** páginas comuns da coleção `pages`, sem estrutura nova.
- **Imagens:** toda ilustração nova tem prompt em `docs/prompts-de-imagem.md` (IMG-060 a IMG-169) e a página funciona
  sem ela até o arquivo existir.

## Alternativas

- **Dados do identificador só no PT:** evitaria repetição, mas o schema é o mesmo para os três idiomas e o teste de
  paridade já cobre o risco de divergência.
- **Inspiração como coleção MDX:** daria texto livre por galeria, mas as fotos já vivem no YAML com crédito e licença;
  duplicar a fonte de verdade não compensa.
- **Diretório com mapa:** exige biblioteca e tiles externos; fica para quando a lista passar de ~50 itens.

## Consequências

- ✅ Cada página nova tem teste próprio (`identify`, `inspiration`, `places` e paridade dos projetos).
- ⚠️ Toda página fixa nova precisa entrar em `textPages` ou em `pageMessages` (`src/i18n/routes.ts`, tabela única usada pela rota e pelas imagens de compartilhamento), senão a checagem de tipos quebra.
- ⚠️ O gerador de carrossel (`scripts/social.ts`) ainda não lê `projects` nem `pages`.
