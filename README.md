<div align="center">

<img src="src/assets/brand/logo-circle.svg" alt="Logo do Nebari" width="120" />

# Nebari

**Bonsai do iniciante ao avançado, pensado para o clima brasileiro.**<br />
Em português, inglês e espanhol.

[![CI](https://github.com/carvalhocortes/portifolio-bonsai-website/actions/workflows/ci.yml/badge.svg)](https://github.com/carvalhocortes/portifolio-bonsai-website/actions/workflows/ci.yml)
[![Deploy](https://github.com/carvalhocortes/portifolio-bonsai-website/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/carvalhocortes/portifolio-bonsai-website/actions/workflows/deploy-pages.yml)

[bonsai.carvalhocortes.com.br](https://bonsai.carvalhocortes.com.br)

[O projeto](#o-projeto) • [O que tem no site](#o-que-tem-no-site) • [Como é construído](#como-o-site-é-construído) • [Como rodar](#como-rodar) • [Escrever conteúdo](#escrever-conteúdo) • [Idiomas](#idiomas) • [Testes e deploy](#testes-e-deploy)

</div>

## O projeto

O Nebari é um guia de bonsai escrito no Brasil, do primeiro vaso às técnicas avançadas. _Nebari_ é o nome japonês
da raiz que aparece na base do tronco: a primeira coisa que se olha num bonsai e a fundação de toda a árvore.

A maior parte da literatura de bonsai foi escrita para o Japão, a Europa e os Estados Unidos, com quatro estações
bem marcadas e os meses do hemisfério norte. O Nebari parte do Brasil: estações do hemisfério sul, espécies que vão
bem no nosso clima e materiais que se encontram por aqui. Como o país é enorme, o site o divide em cinco zonas
climáticas, e cada recomendação de rega, substrato e época de trabalho diz em quais zonas vale.

O conteúdo nasce de uma biblioteca pessoal de livros, revistas e artigos de bonsai e botânica, em cinco idiomas.
Quatro regras guiam a escrita:

- **Texto próprio, fonte sempre citada.** Toda ideia tirada de uma obra é parafraseada e leva a referência no ponto
  em que aparece, com autor, ano e página.
- **Citações curtas, no original.** O trecho literal fica no idioma da obra, acompanhado da tradução.
- **Nenhum livro para baixar.** O site não hospeda nem indica cópias das obras consultadas.
- **Divergências à vista.** Quando os autores discordam (e discordam bastante sobre rega, adubação e épocas), o
  site mostra as posições e explica de que elas dependem: clima, espécie e substrato.

O original é escrito em português. As versões em inglês e espanhol são traduções completas, e para quem lê do
hemisfério norte o aviso regional explica a inversão das estações.

## O que tem no site

- **Trilha de lições** em três níveis (iniciante, intermediário e avançado), com ilustrações, esquemas e a referência
  de cada obra consultada.
- **Fichas de espécies** com zonas em que cada uma vai bem, luz, dificuldade e pranchas de folha, flor e fruto.
- **Identificador de árvore** a partir da folha e de sinais visíveis (flor, fruto, espinho, látex).
- **Diários de projeto**: uma árvore acompanhada da matéria-prima à forma inicial, etapa por etapa.
- **Zonas climáticas e calendário**: cinco zonas (equatorial, semiárido, litoral, tropical de altitude e
  subtropical) que ajustam as recomendações e as épocas de cada trabalho. Um mapa calcula a zona a partir do ponto
  em que a pessoa mora, e ela só confirma.
- **Consulta**: glossário, estilos, tamanhos, como expor, problemas comuns, artes relacionadas (suiseki, kusamono,
  kokedama), lugares para visitar e a bibliografia completa.
- **Busca** em todo o site, imagem de compartilhamento gerada para cada página e carrossel para o Instagram a partir
  de qualquer lição.

## Como rodar

Precisa do Node.js 22.23.4 ou mais novo. O CI usa a versão do [`.nvmrc`](.nvmrc).

```bash
git clone https://github.com/carvalhocortes/portifolio-bonsai-website.git
cd portifolio-bonsai-website
npm install
npm run dev
```

O site abre em http://localhost:4321.

| Comando                                | Faz                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `npm run dev`                          | Servidor local com recarga automática                                  |
| `npm test`                             | Testes de conteúdo, traduções e rotas (Vitest)                         |
| `npm run check:translations`           | Só a paridade entre idiomas                                            |
| `npm run build`                        | Checagem de tipos, build em `dist/` e índice de busca (Pagefind)       |
| `npm run preview`                      | Serve o build de `dist/`                                               |
| `npm run format`                       | Prettier (`format:check` só confere)                                   |
| `npm run social -- <key> [pt\|en\|es]` | Gera o carrossel do Instagram (PNG 1080×1350) e a legenda em `social/` |
| `npm run zones:grid`                   | Regera a grade de zonas climáticas a partir do mapa de Köppen          |

> [!NOTE]
> A busca não funciona no `npm run dev`, porque o índice só existe depois do build. Para testá-la, rode
> `npm run build` e depois `npm run preview`.

## Como o site é construído

O Nebari é um site 100% estático, feito em [Astro](https://astro.build) e publicado no GitHub Pages. Não há
servidor nem banco de dados: o build lê o conteúdo e entrega HTML pronto.

- **Conteúdo em MDX.** Lições, fichas de espécie, projetos e páginas são coleções do Astro com schema tipado. Um
  frontmatter inválido quebra o build.
- **Fatos em YAML, texto em `locales`.** Obras, estilos, tamanhos, calendário e lugares ficam em `src/data/`, sem
  texto por idioma. Tudo o que é traduzível e não é conteúdo MDX fica em `src/i18n/locales/`, uma pasta por idioma.
- **Uma rota única.** [`src/pages/[...path].astro`](src/pages/[...path].astro) gera todas as páginas dos três
  idiomas a partir da tabela de rotas e das coleções, e entrega cada uma à sua view em `src/views/`. O português
  fica na raiz e os outros em `/en/` e `/es/`, com os caminhos traduzidos (`/trilha/`, `/en/path/`).
- **Busca sem serviço externo.** O [Pagefind](https://pagefind.app) roda depois do build e gera um índice estático
  por idioma.
- **Mapa de zonas no navegador.** O mapa usa Leaflet com OpenStreetMap, e a zona sai de uma grade de Köppen em
  JSON, calculada no próprio navegador. A zona confirmada fica guardada no navegador e ajusta o calendário, a
  lista de espécies e o "Comece aqui".
- **Imagens geradas no build.** Cada página ganha a própria imagem de compartilhamento (PNG 1200×630), desenhada
  com Satori e resvg. O mesmo par gera os carrosséis do Instagram.
- **Testes de conteúdo.** O Vitest confere a paridade entre idiomas, as referências e os créditos, e o deploy só
  acontece se tudo passar.

Comentários (Giscus), formulário de dúvidas (Web3Forms) e analytics (GoatCounter) dependem de serviços de
terceiros, já que nada roda no servidor. O porquê de cada escolha, com as alternativas descartadas, está nos
[ADRs](docs/decisions/).

### Estrutura do projeto

```
src/
  content/       lições, fichas de espécie, projetos e páginas em MDX, uma pasta por idioma
  data/          fatos em YAML (obras, estilos, tamanhos, calendário, lugares, fotos) e a grade de zonas
  i18n/locales/  todo o texto traduzível que não é conteúdo, uma pasta por idioma
  components/    componentes Astro, inclusive os usados dentro do MDX
  views/         uma view por tipo de página (lição, espécie, glossário, calendário…)
  pages/         a rota única que gera todas as páginas e as imagens de compartilhamento
  lib/           leitura do conteúdo e dos dados, taxonomias, identificador
  assets/        logo, ilustrações, pranchas botânicas e fotos com crédito
scripts/         carrossel do Instagram e grade de zonas climáticas
tests/           paridade de traduções, rotas, referências, créditos e cálculo de zonas
docs/            guia de escrita, decisões de arquitetura, marca e prompts de imagem
```

## Escrever conteúdo

Lições, fichas de espécie, projetos e páginas são arquivos MDX, um por idioma:

```
src/content/lessons/pt/o-que-e-bonsai.mdx    ← original
src/content/lessons/en/what-is-bonsai.mdx    ← tradução (mesma `key`)
src/content/lessons/es/que-es-el-bonsai.mdx
```

- O nome do arquivo vira a URL (`/trilha/o-que-e-bonsai/`, `/en/path/what-is-bonsai/`). O campo `key` liga as
  traduções.
- **Todo conteúdo precisa existir em todos os idiomas.** O deploy falha se faltar um.
- O frontmatter de cada coleção está descrito em [`src/content.config.ts`](src/content.config.ts). O bloco `social`
  guarda o resumo, os slides e a legenda para o Instagram.
- As regras de voz, citação e direitos autorais estão no [guia de escrita](docs/guia-de-escrita.md).

Componentes disponíveis em qualquer MDX, sem import:

| Componente                                                    | Para quê                                                              |
| ------------------------------------------------------------- | --------------------------------------------------------------------- |
| `<Ref source="noronha2010" page="15" />`                      | Cita uma obra no padrão autor-data: (NORONHA, 2010, p. 15)            |
| `<Quote source="…" page="…" translation="…">trecho</Quote>`   | Citação literal curta, no idioma da obra, com tradução quando preciso |
| `<Figure src={img} alt="…" credit="…" source="…" page="…" />` | Imagem; o crédito só é obrigatório para imagens de obras (`source`)   |
| `<ZoneNote zones={['subtropical']}>…</ZoneNote>`              | Trecho que vale só para algumas zonas climáticas                      |
| `<RegionalNotice />`                                          | O aviso "pensado para o Brasil"                                       |
| `<ZoneFinder />`                                              | Mapa para marcar onde você mora e confirmar a zona climática          |
| `<BonsaiAnatomy />` e `<DisplayDiagram kind="tokonoma" />`    | Anatomia do bonsai e esquemas de exposição, com rótulos traduzidos    |

As obras ficam em [`src/data/sources.yaml`](src/data/sources.yaml). Cada componente documenta as próprias props no
topo do arquivo, em [`src/components/`](src/components/).

As ilustrações do site são geradas a partir dos prompts em
[`docs/prompts-de-imagem.md`](docs/prompts-de-imagem.md) e ficam em `src/assets/generated/`.

> [!WARNING]
> A pasta `_acervo/` (texto extraído e OCR do acervo pessoal) fica só na máquina local e **nunca** vai para o
> repositório. O site não oferece PDFs das obras: parafraseia, cita a referência e usa citações literais curtas.

## Idiomas

Cada idioma é uma pasta em [`src/i18n/locales/`](src/i18n/locales/) com **todo** o texto traduzível que não é
conteúdo MDX: interface e caminhos (`index.ts`), glossário, estilos, tamanhos, calendário, lugares, identificador
e notas das fontes. Os YAML de [`src/data/`](src/data/) guardam só fatos, sem texto por idioma
([ADR 0014](docs/decisions/0014-todo-texto-traduzivel-em-locales.md)). Para criar um idioma novo:

1. copie a pasta `src/i18n/locales/en/` para `src/i18n/locales/<código>/` e traduza todos os arquivos;
2. registre a pasta em [`src/i18n/index.ts`](src/i18n/index.ts);
3. crie a pasta `<código>/` em cada coleção de [`src/content/`](src/content/) com todas as traduções.

## Testes e deploy

Os testes conferem o conteúdo, não só o código. Eles falham se:

- um idioma não tiver um texto, rota, lição, ficha ou página que os outros têm;
- uma `<Ref>` apontar para uma obra que não existe em `sources.yaml`;
- uma `<Figure>` de obra citada estiver sem crédito.

Toda PR passa pelo [CI](.github/workflows/ci.yml): formatação, paridade de traduções, testes e build. Cada push na
`main` repete as checagens e publica no GitHub Pages pelo
[workflow de deploy](.github/workflows/deploy-pages.yml).

> [!IMPORTANT]
> Rode `npm test` e `npm run format` antes de abrir a PR. Uma tradução faltando bloqueia o deploy.

## Serviços externos

Três serviços estão ligados por chaves em [`src/config.ts`](src/config.ts). Com a chave vazia, o serviço fica
desligado:

- `goatcounterCode`: código da conta no [GoatCounter](https://www.goatcounter.com) (analytics sem cookies).
- `web3formsKey`: chave do [Web3Forms](https://web3forms.com) para o formulário "Mande sua dúvida", que aparece no
  fim das lições e fichas.
- `giscus.repoId` e `giscus.categoryId`: gerados em [giscus.app](https://giscus.app) para os comentários.

## Documentação

- [`PLANO.md`](PLANO.md): plano editorial completo (fontes, currículo, espécies, fases).
- [`docs/guia-de-escrita.md`](docs/guia-de-escrita.md): como escrever lições, fichas e verbetes.
- [`docs/decisions/`](docs/decisions/): decisões de arquitetura (ADRs) e o preço de cada uma.
- [`docs/marca/`](docs/marca/): logo e referências da marca.

O código usa identificadores em inglês; comentários e documentação ficam em português.

## Licença

Código sob [AGPL v3](LICENSE): quem modificar e publicar precisa abrir o código também. Textos sob
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). Imagens de obras citadas pertencem
aos seus autores e editoras. O que cada licença cobre está em [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
