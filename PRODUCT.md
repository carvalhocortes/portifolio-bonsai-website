# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Quem cultiva bonsai no Brasil, em qualquer nível: o iniciante com a primeira árvore, o intermediário que já mantém
algumas e o avançado que busca técnica e fontes. Os três níveis têm o mesmo peso; nenhum é priorizado no desenho.
O trabalho do leitor é decidir o que fazer com a árvore dele agora, no clima dele (rega, substrato, época de cada
trabalho), e entender por quê. Leitores secundários: quem lê em inglês ou espanhol, inclusive no hemisfério norte.

## Product Purpose

Nebari é um guia de bonsai do iniciante ao avançado, escrito a partir do Brasil, em português (original), inglês e
espanhol. Existe porque a literatura de bonsai foi escrita para o Japão, a Europa e os EUA, com estações e meses do
hemisfério norte.

Sucesso:

- **Árvores vivas:** o leitor acerta rega, substrato e época na zona dele e a árvore não morre.
- **Referência confiável:** ser a fonte citável em português, com bibliografia completa e divergências entre autores à vista.

## Positioning

Brasil primeiro: estações do hemisfério sul, espécies e materiais encontrados aqui, e cinco zonas climáticas
(equatorial, semiárido, litoral, tropical de altitude, subtropical) que ajustam cada recomendação. Todo conteúdo
parte de uma biblioteca pessoal de obras em vários idiomas (a home conta quantas e quais), parafraseado e com a fonte citada no ponto (autor, ano,
página). Quando os autores discordam, o site recomenda e mostra as posições.

## Operating Context

Leitura de lições e fichas, muitas vezes no celular e perto da árvore; consulta pontual (glossário, calendário,
identificador de árvore, busca); o mapa calcula a zona a partir de onde a pessoa mora e ela confirma, e a zona
confirmada fica guardada no navegador e ajusta calendário, espécies e "Comece aqui". Lições viram carrosséis do
Instagram (`npm run social`).

## Capabilities and Constraints

- Trilha de lições em três níveis (35 lições em PT), fichas de espécies (77), identificador de árvore, diários de
  projeto, zonas e calendário, consulta (glossário, estilos, tamanhos, exposição, problemas, artes relacionadas,
  lugares, bibliografia), busca Pagefind, imagem de compartilhamento por página.
- Site 100% estático em Astro no GitHub Pages; sem servidor. Comentários (Giscus), formulário (Web3Forms) e
  analytics (GoatCounter) são de terceiros. Decisões em `docs/decisions/` (ADRs).
- Paridade obrigatória PT/EN/ES: o deploy falha se faltar tradução. Todo texto traduzível fica em `src/i18n/locales/`.
- Texto corrido das lições e fichas **justificado** e ocupando a coluna toda até a barra lateral (com `hyphens: auto`);
  não limitar a medida da linha. Colunas estreitas (passos, legendas) podem ficar à esquerda.
- Sem PDFs nem livros para baixar; nada do `_acervo/` é publicado.
- Termos: nebari, trilha, ficha, zona, lição; termos japoneses em itálico na primeira vez, com tradução.

## Brand Commitments

- Nome: Nebari (raiz aparente na base do tronco). Hashtag `#nebaribonsai`.
- Símbolo em traço `src/assets/brand/logo-line.svg`, ícone em círculo `logo-circle.svg`, logotipo caligráfico
  `wordmark.svg` (detalhes em `docs/marca/README.md`).
- Voz (de `docs/guia-de-escrita.md`): segunda pessoa, frases diretas, parágrafos curtos, explica o porquê, prático
  antes de teórico, sem exagero ("incrível", "segredo").
- Ilustrações geradas por IA entram como conteúdo próprio, sem declarar a origem; crédito "Nebari" só quando precisa
  distinguir de foto de terceiros.

## Evidence on Hand

- Ilustrações, pranchas botânicas e fotos com crédito em `src/assets/` (`botany`, `foliage`, `species`,
  `photo-sets`, `web-photos`, `book-photos`, `generated`).
- Fotos de terceiros só com licença livre ou `permission: granted` (lojas liberadas: Bonsai Kai, Yamadory, O Bonsai,
  Bonsai Mizuno, Atelier do Bonsai). Sem fotos próprias por enquanto; imagens novas saem de prompts em `docs/`.
- Bibliografia em `src/data/sources.yaml`. Não há depoimentos, números de audiência nem imprensa: não inventar.

## Product Principles

1. **A recomendação vem primeiro.** Cada seção diz o que fazer no Brasil, por zona quando muda, e depois explica.
2. **Fonte sempre à vista.** Texto próprio, citação no ponto, divergências mostradas sem deixar o leitor sem resposta.
3. **Brasil primeiro.** Hemisfério sul, zonas climáticas, espécies e materiais daqui.
4. **Todos os níveis no mesmo site.** O iniciante encontra o começo e o avançado encontra profundidade, sem um esconder o outro.
5. **Três idiomas por inteiro.** Nada existe só em um idioma.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste, navegação por teclado, foco visível, texto alternativo em ilustrações, pranchas e mapas;
modo escuro mantido; respeitar `prefers-reduced-motion`.
