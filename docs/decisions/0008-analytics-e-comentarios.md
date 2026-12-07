# 0008. GoatCounter para analytics, Giscus para comentários

Data: 2026-12-02 · Status: Aceito (configuração pendente)

## Decisão

- **GoatCounter:** grátis, sem cookies e sem banner de consentimento (LGPD). Mede páginas, idiomas e origem, inclusive o
  Instagram via `utm_source`. Ativado ao preencher `goatcounterCode` em `src/config.ts`.
- **Giscus** (GitHub Discussions do repositório) nas lições, com uma discussão por `key`, compartilhada entre os idiomas.
  Ativado ao preencher `giscus.repoId` e `giscus.categoryId`.
- Formulário "Mande sua dúvida" (Web3Forms, com campo-armadilha contra robôs) para quem não tem GitHub, no fim das lições e fichas. Ativado ao preencher `web3formsKey`.
- Página **Fale conosco** (2026-12-06), com link no rodapé: o mesmo formulário, protegido por **hCaptcha** (chave
  pública compartilhada do plano grátis do Web3Forms; Turnstile e reCAPTCHA são do plano pago). No painel do
  Web3Forms, hCaptcha em Block Spam.
- **hCaptcha em todos os formulários** (2026-12-06): o Block Spam vale para todos os envios da chave, então
  lições, fichas, projetos e diretório também levam o desafio. Nessas páginas o script do hCaptcha só baixa
  quando o leitor começa a preencher o formulário (quem só lê não carrega nada de terceiros); no Fale conosco,
  baixa com a página. As origens do hCaptcha ficam liberadas na CSP sempre que há chave do Web3Forms.

## Alternativas

- **Google Analytics:** mais completo, mas exige banner de cookies e envia dados ao Google.
- **Plausible:** excelente, mas pago.
- **Disqus:** anúncios e rastreamento. **Utterances:** parecido com Giscus, mas usa Issues.

## Consequências

- ⚠️ Para comentar no Giscus é preciso ter conta no GitHub, o que exclui boa parte do público de bonsai. Daí o formulário.
- ⚠️ Comentários dos três idiomas aparecem juntos na mesma discussão.
