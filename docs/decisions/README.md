# Decisões de arquitetura (ADRs)

Cada arquivo registra uma decisão: o contexto, o que foi decidido, as alternativas e o preço que se paga por ela.
Para mudar uma decisão, crie um ADR novo que a substitua e marque o antigo como "Substituído por NNNN".

| ADR                                                               | Decisão                                                                                | Status                                                 |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| [0001](0001-site-estatico-astro-github-pages.md)                  | Site estático em Astro, publicado no GitHub Pages                                      | Aceito                                                 |
| [0002](0002-i18n-um-arquivo-por-idioma-e-paridade-obrigatoria.md) | i18n: um arquivo por idioma e paridade obrigatória no deploy                           | Aceito (ajustado pela 0014)                            |
| [0003](0003-conteudo-em-mdx-ligado-por-key.md)                    | Conteúdo em MDX, traduções ligadas por `key`                                           | Aceito                                                 |
| [0004](0004-citacao-de-fontes-e-direitos-autorais.md)             | Citação de fontes (ABNT) e limites de direitos autorais                                | Aceito (chamada pela 0017; revista em parte pela 0019) |
| [0005](0005-zonas-climaticas.md)                                  | Zonas climáticas em vez de regiões do país                                             | Aceito                                                 |
| [0006](0006-identificadores-em-ingles.md)                         | Identificadores do código em inglês                                                    | Aceito                                                 |
| [0007](0007-acervo-local-fora-do-repositorio.md)                  | Acervo e OCR só na máquina local                                                       | Aceito                                                 |
| [0008](0008-analytics-e-comentarios.md)                           | GoatCounter para analytics, Giscus para comentários                                    | Aceito (chaves pendentes)                              |
| [0009](0009-conteudo-reaproveitavel-no-instagram.md)              | Conteúdo pensado para virar carrossel no Instagram                                     | Aceito (gerador pendente)                              |
| [0010](0010-rota-unica-gera-todas-as-paginas.md)                  | Uma rota única gera todas as páginas                                                   | Aceito                                                 |
| [0011](0011-busca-e-imagens-geradas-no-build.md)                  | Busca e imagens geradas no build                                                       | Aceito                                                 |
| [0012](0012-sistema-visual.md)                                    | Sistema visual: largura única, só Geist e navegação no nível                           | Aceito                                                 |
| [0013](0013-grade-de-leitura-menu-e-logo.md)                      | Grade de leitura única, menu no topo e logo original                                   | Aceito                                                 |
| [0014](0014-todo-texto-traduzivel-em-locales.md)                  | Todo texto traduzível em `src/i18n/locales`, uma pasta por idioma                      | Aceito                                                 |
| [0015](0015-dados-de-descoberta-e-inspiracao.md)                  | Dados do identificador, inspiração, lugares e projetos                                 | Aceito                                                 |
| [0016](0016-mapa-de-zonas.md)                                     | Mapa de zonas: grade de Köppen no navegador, mapa do OpenStreetMap                     | Aceito                                                 |
| [0017](0017-citacoes-numeradas.md)                                | Citações numeradas por obra, lista de fontes no fim da página                          | Aceito                                                 |
| [0018](0018-leitura-menu-rodape-e-csp.md)                         | Linha de leitura, menu que abre no celular, rodapé e CSP com hashes                    | Aceito                                                 |
| [0019](0019-demonstracoes-das-revistas.md)                        | Demonstrações das revistas em /projetos/, com as fotos do artigo e crédito em cada uma | Aceito                                                 |
