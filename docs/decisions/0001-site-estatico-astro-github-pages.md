# 0001. Site estático em Astro, publicado no GitHub Pages

Data: 2026-12-02 · Status: Aceito

## Contexto

O site é um guia de leitura: muito texto, imagens, três idiomas e nenhuma área logada. Precisa ser barato de manter,
rápido, bem indexado e publicado em `bonsai.carvalhocortes.com.br`, como o portfólio já é no GitHub Pages.

## Decisão

- **Astro 7**, saída 100% estática, com MDX para o conteúdo.
- **GitHub Pages** com deploy por GitHub Actions a cada push na `main` (mesmo modelo do `portifolio-personal-website`).
- Domínio por `public/CNAME` + registro `CNAME bonsai → carvalhocortes.github.io.` no Registro.br.
- **Node 26** (`.nvmrc`), porque o Astro 7 exige Node ≥ 22.23. O portfólio usa Node 20.

## Alternativas

- **React + Vite (como o portfólio):** a equipe (você) já conhece, mas seria uma SPA. Pior para SEO e para um site de
  leitura, e i18n/rotas/coleções teriam de ser montados à mão.
- **Next.js / Docusaurus / Starlight:** Next exige export estático com ressalvas; Docusaurus e Starlight são ótimos
  para documentação, mas impõem um visual e uma estrutura de "docs" que não combinam com um guia editorial.
- **Vercel/Netlify:** mais recursos (funções, formulários), mas um provedor a mais. Pages é grátis e já está em uso.

## Consequências

- ✅ HTML pronto, rápido e indexável; zero servidor para manter.
- ✅ Validação de conteúdo no build (schema das coleções + testes).
- ⚠️ Nada dinâmico no servidor: comentários e formulário dependem de serviços de terceiros (ver 0008).
- ⚠️ Node diferente do portfólio: quem alterna entre os dois projetos precisa do `nvm use`.
