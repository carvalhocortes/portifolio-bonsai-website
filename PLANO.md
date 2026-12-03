# Plano — bonsai.carvalhocortes.com.br

Guia de bonsai do iniciante ao avançado, escrito a partir do Brasil, em **português (original)**, **inglês** e **espanhol**.

Base: leitura do acervo pessoal em `OneDrive/07 - Referências/Bonsai` (239 arquivos, 7,7 GB). O texto extraído e o OCR das obras escaneadas estão em `_acervo/` (só local, no `.gitignore`).

---

## 1. Princípios editoriais

1. **Brasil primeiro.** As dicas partem do clima brasileiro e do hemisfério sul. Toda página de cuidado ou técnica traz um aviso fixo: _"Estas orientações foram pensadas para o Brasil. Clima, altitude e microclima mudam tudo: adapte à sua região e observe a sua planta."_ Nas versões EN/ES, o aviso explica também a inversão das estações para quem está no hemisfério norte.
2. **Texto próprio, fonte sempre citada.**
   - O texto do site é redação nossa.
   - Quando uma ideia vem de um livro, ela é **parafraseada e citada** (autor, obra, página).
   - Citações literais são **curtas**, ficam **no idioma original**, entre aspas, e vêm seguidas da tradução.
   - Nunca transcrever trechos longos, sequências inteiras nem tabelas completas de um livro.
3. **Nenhum livro para baixar.** O site não hospeda nem linka PDFs do acervo.
4. **Imagens de livros: com moderação e fonte.**
   - A Lei 9.610/98 (art. 46, III) permite citar trechos "na medida justificada para o fim", com autor e origem. Por isso: poucas imagens por página, sempre ilustrando um ponto do texto, com legenda de crédito (autor, obra, editora, ano, página).
   - Atribuição não equivale a licença, então a base visual do site deve ser **própria**: suas fotos e ilustrações geradas.
   - Imagem de livro entra como complemento pontual, não como galeria.
5. **Divergências à vista.** Onde as fontes discordam (rega, adubo no inverno, época de transplante), o site mostra as posições e diz de que elas dependem: clima, espécie e substrato.

## 2. Tecnologia e publicação

| Item        | Escolha                                                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Gerador     | **Astro** (estático), com Content Collections em MDX e schema tipado                                                                                                                                                                             |
| i18n        | Roteamento nativo do Astro: `/` = pt-BR, `/en/`, `/es/`. Seletor de idioma em todas as páginas; `hreflang` e `sitemap` multilíngue                                                                                                               |
| Busca       | **Pagefind** (índice estático por idioma)                                                                                                                                                                                                        |
| Imagens     | `astro:assets` (WebP/AVIF, tamanhos responsivos)                                                                                                                                                                                                 |
| Hospedagem  | **GitHub Pages**, deploy por GitHub Actions a cada push na `main` (mesmo workflow do `portifolio-personal-website`: `upload-pages-artifact` + `deploy-pages`)                                                                                    |
| Domínio     | `public/CNAME` = `bonsai.carvalhocortes.com.br`. **No Registro.br** (zona de `carvalhocortes.com.br`): `CNAME bonsai → carvalhocortes.github.io.` Depois, em Settings → Pages do repo, conferir o domínio e ativar _Enforce HTTPS_               |
| Repositório | `carvalhocortes/portifolio-bonsai-website` (público). Só código, textos e imagens otimizadas. `_acervo/` e PDFs ficam fora (`.gitignore`)                                                                                                        |
| Qualidade   | Copiado do portfólio: CI com lint, Prettier, Vitest e build; Dependabot semanal. Testes específicos: todo idioma tem tudo que os outros têm (o deploy falha se faltar), toda `<Figure>` tem crédito, toda `<Ref>` aponta para uma obra existente |
| Analytics   | **GoatCounter**: gratuito, sem cookies e sem banner de consentimento (LGPD). Mede páginas, idiomas e origem (inclusive o Instagram, via `?utm_source=instagram`)                                                                                 |
| Comentários | **Giscus** (GitHub Discussions do repo): grátis, sem servidor e moderável. Limitação: quem comenta precisa de conta no GitHub. Para o leitor sem conta, o formulário "Mande sua dúvida", com o mesmo Web3Forms + hCaptcha do portfólio           |

## 3. Arquitetura de informação

```
Início
├── Comece aqui            ← o que é bonsai, primeira planta, aviso regional, "ganhei um bonsai"
├── Trilha
│   ├── Iniciante          ← lições em ordem, com checklist e "próximo passo"
│   ├── Intermediário
│   └── Avançado
├── Técnicas               ← referência por técnica (a trilha aponta para cá)
├── Espécies               ← fichas com filtros: zona climática, nativa/exótica, dificuldade, sol/meia-sombra
├── Estilos                ← os estilos clássicos, com diagramas
├── Calendário             ← o que fazer em cada estação, por zona climática
├── Glossário              ← termos japoneses e botânicos (PT/EN/ES/JP)
├── Referências            ← bibliografia completa; cada obra lista as páginas do site que a citam
└── Sobre                  ← quem escreve, política de fontes e imagens, aviso regional
```

### Zonas climáticas (substituem o "Sul/Sudeste/…" das fontes)

As fontes dividem o país por região política, mas o que importa é o clima. Proposta:

| Zona                               | Onde                    | Característica para o bonsai                                       |
| ---------------------------------- | ----------------------- | ------------------------------------------------------------------ |
| **Equatorial úmida**               | Norte                   | Calor e chuva o ano todo; não há "inverno" para dormência          |
| **Tropical semiárida**             | Interior do NE          | Calor seco; rega crítica; trabalhar no período chuvoso             |
| **Tropical litorânea**             | Costa do NE ao RJ       | Calor úmido; fungos; brisa salina                                  |
| **Tropical de altitude / Cerrado** | CO, interior de SP e MG | Inverno seco e ameno, verão chuvoso                                |
| **Subtropical**                    | Sul, serras de SP/MG/RJ | Quatro estações, geada; clima mais próximo dos livros estrangeiros |

Cada dica de calendário, rega e substrato é marcada com as zonas em que vale. O usuário escolhe a sua zona uma vez (guardada no navegador) e o calendário e as fichas se ajustam.

## 4. Modelo de conteúdo

> Implementado na Fase 0 com identificadores em inglês; detalhes e trade-offs em `docs/decisions/`.

- **Lição** (`trilha/`): `nivel`, `ordem`, `tempo_leitura`, `pre_requisitos`, `tecnicas[]`, `especies_exemplo[]`, `fontes[]`.
- **Técnica** (`tecnicas/`): `epoca_por_zona`, `ferramentas[]`, `dificuldade`, `fontes[]`.
- **Espécie** (`especies/`): `nome_cientifico` (nome aceito + sinônimos, ex. _Handroanthus_ / _Tabebuia_), `nomes_populares` por idioma, `nativa`, `zonas[]`, `luz`, `rega`, `substrato`, `poda`, `aramacao`, `transplante`, `pragas`, `dificuldade`, `fontes[]`.
- **Bibliografia** (`src/data/sources.yaml`): uma entrada por obra (chave `noronha2010`), em formato ABNT.
- **Componentes MDX:**
  - `<Ref source="noronha2010" page="88" />` gera a chamada autor-data (NORONHA, 2010, p. 88) com link para Referências;
  - `<Quote source="kawasumi" page="72" translation="…">texto curto</Quote>` mostra o original e a tradução;
  - `<Figure src alt credit source page>`: imagens de obras exigem crédito (os testes conferem); as ilustrações próprias do site não levam crédito;
  - `<RegionalNotice />` e `<ZoneNote zones={['subtropical']}>…</ZoneNote>`.

## 5. Tradução

- O **pt-BR é o original**. EN e ES são traduzidos por mim a partir do PT, mantendo as `<Quote>` no idioma original da fonte.
  - Fontes em espanhol, como Mistral, Miquel e Naka, já servem à versão ES.
  - Nomes populares de espécies e termos do glossário recebem um nome próprio em cada idioma, não uma tradução literal.
- Cada página traduzida guarda `traduzido_de: <hash/data do original>`. Um script lista as traduções desatualizadas.
- Enquanto falta tradução, a página mostra o original com aviso, em vez de dar 404.

## 6. Imagens

Três origens, em ordem de preferência:

1. **Suas fotos** dos seus bonsais (antes/depois, passo a passo). São o ativo mais valioso do site.
2. **Ilustrações geradas** (Nano Banana), para diagramas de técnica, estilos e fichas. Os prompts ficam em `prompts/` com ID (`IMG-001`…). Você gera e salva como `src/assets/ger/IMG-001.webp`.
3. **Recortes de livros**, pontuais e com crédito (ver princípio 4). O acervo dá a referência visual exata para guiar suas fotos e os prompts.

### Guia de estilo visual (prefixo comum a todos os prompts)

> Clean botanical instructional illustration, soft watercolor and fine ink line, muted natural palette (moss green, bark brown, warm off-white paper background #F6F2EA), minimal shading, no text, no letters, no watermark, centered subject with generous margin, consistent light from upper left, educational diagram style similar to a modern horticulture handbook.

### Primeiros prompts (para a fase 1)

- **IMG-001 — hero da home:** _[prefixo]_ + "A mature Brazilian jabuticaba bonsai (Plinia cauliflora) in an informal upright style, small dark purple fruits growing directly on the trunk, in a shallow unglazed brown rectangular pot, wide horizontal composition 16:9, subtle tropical garden blurred in the background."
- **IMG-002 — os 5 estilos básicos:** _[prefixo]_ + "Five small bonsai silhouettes side by side on the same baseline, each in a simple pot: formal upright (chokkan), informal upright (moyogi), slanting (shakan), semi-cascade (han-kengai), cascade (kengai). Same species look (small-leaf tree), equal spacing, landscape 3:1."
- **IMG-003 — anatomia do bonsai:** _[prefixo]_ + "Side view of a bonsai tree in a pot with clear separate parts to be labeled later: apex, branches, trunk with taper, nebari (surface roots), pot, drainage holes, layered substrate visible in a cut-away section of the pot. Leave empty space around each part for labels. Square 1:1."
- **IMG-004 — aramação correta:** _[prefixo]_ + "Close-up of a hand applying copper-colored wire to a young bonsai branch at a 45-degree angle, wire anchored around the trunk, evenly spaced coils not touching each other, a second inset showing a wrong example with wire biting into the bark. Square 1:1."
- **IMG-005 — rega:** _[prefixo]_ + "Watering a small bonsai with a fine-rose watering can until water drains from the pot's bottom holes, droplets visible, morning light. Portrait 4:5."

Os rótulos de texto (PT/EN/ES) são colocados no site por cima da imagem, em SVG. Por isso os prompts pedem "no text": a mesma imagem serve aos três idiomas.

## 6b. Reaproveitamento no Instagram

O conteúdo nasce pensado para virar post:

- Toda lição, técnica e ficha de espécie tem no frontmatter um bloco `social`:
  - `resumo`: 1 frase;
  - `slides`: 3 a 8 itens curtos (título + até 2 linhas cada);
  - `legenda`: o texto do post, com chamada para o site;
  - `hashtags`.
  - O bloco é escrito em PT e traduzido como o resto.
- `npm run social -- <slug> [pt|en|es]` gera o **carrossel em PNG 1080×1350** (Satori + resvg, na identidade do site), na pasta `social/<slug>/<lang>/`, com `legenda.txt` pronta. A pasta fica fora do deploy.
- O último slide traz sempre o link `bonsai.carvalhocortes.com.br/<slug>` (com `utm_source=instagram`) e as fontes resumidas ("Baseado em: Noronha, 2010; Kawasumi").
- **Imagens de livros não vão para o Instagram.** Lá a citação perde o contexto de estudo que a justifica no site. Os carrosséis usam só ilustrações geradas ou suas fotos. Por isso os prompts de imagem pedem também uma versão **4:5**.
- As ilustrações não levam texto: os rótulos entram por cima, pelo site ou pelo gerador de carrossel, no idioma certo.

## 7. Currículo (trilha)

Fontes principais por lição, com páginas do PDF; o mapeamento completo está em `_acervo/`.

### Iniciante

1. O que é bonsai (e o que não é); breve história, incluindo a chegada ao Brasil (Soc. Estudos da Tradição Oriental; Noronha).
2. Ganhei/comprei um bonsai: primeiros 30 dias (Atelier do Bonsai; Lewis, _Survival manual_).
3. Escolhendo a primeira espécie para a sua zona (Noronha cap. XII; CasaDois; Lewis).
4. Comprando um bonsai: onde comprar, pronto × pré-bonsai × muda, como avaliar, armadilhas, checklist (Lewis, _Survival manual_; Noronha cap. XI; CasaDois; Meislik).
5. Ferramentas e materiais, inclusive improvisados (Kawasumi; Tomlinson; Dias).
6. Luz e local: varanda, quintal, apartamento (Noronha; Morales).
7. Rega no clima brasileiro (Noronha P4; Mistral Digital n.5; Água.doc).
8. Substrato com materiais brasileiros: caqueira, areia de rio, pedrisco (Noronha; Morro Velho; Barboza).
9. Adubação (Noronha; Walston; CasaDois).
10. Poda de manutenção e pinçamento (Kawasumi; Tomlinson; Gurruchaga).
11. Transplante (Noronha P3; Kawasumi; Concha).
12. Aramação básica (Wikle; Kawasumi; Naka I pp.67-80).
13. Pragas e doenças com manejo atual (Lewis; Deardorff; Morales). Revisar os defensivos citados, que estão desatualizados.
14. Propagação: semente, estaca, alporque (Noronha P2; Chaddad; Vasconcelos; Toogood).

### Intermediário

1. De muda de viveiro a pré-bonsai (Gustafson; Bonsái Pasión 45; Esprit 60).
2. Engrossar tronco e formar o nebari (Adams; Bonsai Today 4).
3. Ramificação e desfolha (Meislik; Bonsai Today 19; Mistral Zelkova).
4. Estilos em detalhe (Zane; Naka I; Degroot; Lewis _Classic styles_).
5. Florestas (yose-ue) e raiz sobre rocha (Tomlinson; Enebro; Bonsai Today 5/8; Ratto, lasca de pedra).
6. Enxertia e alporque avançados (Kawasumi; Schoech _Junipers_; Bonsai Today 14).
7. Vasos: escolha, cor e proporção (Degroot; Morro Velho, _Proporções_).
8. Método Hidaka e a escola brasileira (Silveira; Leal, _Osamu Hidaka_).

### Avançado

1. Madeira morta: jin, shari, sabamiki (Kawasumi; Mistral Digital n.6; Bicocca; Naka, _Shari_).
2. Yamadori: coleta responsável **e legal** no Brasil (Bicocca; Marcelo; Lei da Mata Atlântica 11.428/2006). Exige pesquisa jurídica atualizada.
3. Pinheiro-negro no Brasil: vela, redução de agulhas (Schoech _Pines_; Mavridis; France Bonsaï 92).
4. Reestilização de árvores antigas (Kimura 1/2; Schoech _Junipers_).
5. Design e estética (Degroot; France Bonsaï 101; Jeker).
6. Shohin e mame (Albek).
7. Exposição, kusamono e suiseki (Benz; Yamamoto; Bonsai & Suiseki Magazine).

## 8. Espécies — primeira leva (20 fichas)

**Nativas:** jabuticabeira, pitangueira, primavera (buganvília), caliandra, _Pithecellobium tortum_, cerejeira-do-rio-grande, ipê (_Handroanthus_), _Ficus guaranitica_.
**Exóticas adaptadas:** _Ficus microcarpa_, serissa, carmona, _Ulmus parvifolia_, ligustro, buxinho, juníperos (chinensis/procumbens), azaleia satsuki, pinheiro-negro, acerola, murta (_Murraya_), _Acer_ (com ressalva de zona).

Cada ficha diz em que zonas a espécie vai bem, vai com cuidado ou não vai.

## 9. Lacunas que exigem pesquisa fora do acervo

- **Região Norte:** não há lista de espécies nem calendário. Pesquisar e, se possível, ouvir bonsaístas locais.
- **Calendário tropical/equatorial:** as fontes só cobrem climas com quatro estações.
- **Legislação de coleta** (yamadori): Mata Atlântica, APPs, espécies ameaçadas (ex.: pau-brasil, araucária).
- **Defensivos:** atualizar para produtos registrados hoje e priorizar o manejo integrado.
- **Nomenclatura botânica:** validar nomes na Flora e Funga do Brasil (ex.: _Tabebuia_ → _Handroanthus_; _Caesalpinia echinata_ → _Paubrasilia echinata_).
- **Artes relacionadas** (páginas de suiseki, kusamono e kokedama):
  - _Kokedama_: o acervo só tem Warren (2014), que a trata como variação do keshiki. Para técnica, substrato, rega
    e plantas usamos extensões universitárias: HAAG (2022), University of Illinois Extension, e PAPAS (2026), Penn State
    Extension (`haag2022`, `papas2026` em `sources.yaml`). A origem no nearai vem de Papas.
  - _Suiseki no Brasil_: nenhuma obra do acervo trata de pedras ou regiões brasileiras. A página dá só orientações
    gerais e a parte legal (Lei 9.605/1998, arts. 40, 44 e 55; Código Florestal para APP). Falta pesquisar grupos de
    suiseki no Brasil e tipos de rocha por região.
  - _Kusamono com nativas_: a lista de plantas brasileiras da página (avenca, grama-amendoim, _Oxalis_, begônias,
    peperômias) é conhecimento geral; validar espécies e status de nativa na Flora e Funga do Brasil e, se possível,
    achar uma fonte brasileira sobre plantas de acompanhamento.

## 10. Fontes descartadas ou com ressalva

- **Descartar:**
  - _KIMURA, Saburo Kato. The ancient art of bonsai (Wiley)_: e-book falso, copia Chute;
  - Olsen e Costita (marketing);
  - Hemy 1967 e Cathey 1973 (desatualizados);
  - pasta "Ruim", exceto Projeto Bonsai (musgo).
- **Ressalva:**
  - Concha Macías, tomos 1–6: há pseudociência; usar só história, estilos e suiseki.
  - UFLA, Boletim 66: tem erros factuais.
  - Fontes de Portugal e Espanha (Prescott, Guia definitivo, Mavridis): usam meses do hemisfério norte, que sempre precisam ser convertidos.
- **Redundantes:** Noronha escaneado (existe versão com texto); Mistral Zelkova (2ª digitalização); "CUIDADOS básicos & cultivo.doc" (= Magalhães).

## 11. Fases

| Fase                  | Entrega                                                                                                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **0 — Fundação**      | Repo, Astro + i18n, layout, componentes `Ref`/`Figure`/`Quote`/`RegionalNotice`, bibliografia, deploy no GitHub Pages com o domínio                                                                               |
| **1 — Comece aqui**   | Home, "Comece aqui", aviso regional, 13 lições do Iniciante, 10 fichas de espécies, glossário inicial — PT, EN, ES                                                                                                |
| **2 — Intermediário** | 8 lições, +10 fichas, página de Estilos com diagramas, Calendário por zona                                                                                                                                        |
| **3 — Avançado**      | 7 lições, legislação de coleta, galeria de seus bonsais                                                                                                                                                           |
| **4 — Descoberta**    | Guia de compra, identificador de árvore, inspiração por espécie, artes relacionadas, diretório de clubes, diários de projeto — ver [docs/plano-descoberta-e-inspiracao.md](docs/plano-descoberta-e-inspiracao.md) |
| **Contínuo**          | Fotos próprias substituindo ilustrações, revisão de traduções, novas espécies                                                                                                                                     |

## 12. Decisões

**Tomadas em 2026-12-02**

- Repo `carvalhocortes/portifolio-bonsai-website`.
- DNS no Registro.br.
- Sem fotos próprias: todas as imagens serão geradas ou recortes de livros com crédito.
- Analytics com GoatCounter e comentários com Giscus mais formulário.
- Conteúdo reaproveitável no Instagram (seção 6b).

**Proposta de identidade (aguardando escolha)**

- **Nome:** **Nebari** (decidido em 2026-12-02; começou como "Nebari Brasil"). Hashtag própria no Instagram: `#nebaribonsai`.
- **Paleta:**
  - musgo `#4F6B3A`
  - casca `#6B4A2F`
  - terracota `#B8613A` (destaque, cor do vaso)
  - papel `#F6F2EA` (fundo)
  - tinta `#1F2A1C` (texto)
  - modo escuro derivado.
- **Tipografia:** Fraunces (títulos, serifada orgânica) + Geist (texto, a mesma do portfólio).
- **Logo:** símbolo em traço único, uma árvore cujas raízes (o _nebari_) se abrem sobre a borda de um vaso retangular baixo. Desenho o SVG à mão para ficar nítido e leve; prompt de apoio para explorar variações:
  > Minimal single-line logo mark of a small bonsai tree whose visible surface roots spread over the rim of a low rectangular pot, flat vector style, one color moss green #4F6B3A on off-white #F6F2EA, no text, centered, generous padding, square 1:1.
