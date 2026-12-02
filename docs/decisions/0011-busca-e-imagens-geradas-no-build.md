# 0011. Busca com Pagefind e imagens geradas no build

Data: 2026-12-02 · Status: Aceito

## Contexto

Com dezenas de lições e fichas em três idiomas, o leitor precisa de busca, e cada página precisa de uma imagem própria
ao ser compartilhada (WhatsApp, Instagram, redes). O site é estático, sem servidor.

## Decisão

- **Busca:** Pagefind roda depois do build (`pagefind --site dist`) e gera um índice estático por idioma (a partir do
  `<html lang>`). Só entra no índice o conteúdo marcado com `data-pagefind-body`: lições, fichas, páginas de texto,
  estilos e glossário. Listas e menus ficam de fora.
- **Imagens de compartilhamento:** `src/pages/og/[...path].png.ts` gera um PNG 1200×630 por página no build, com
  Satori + resvg e as fontes do site. O layout aponta `og:image` para ele.

## Alternativas

- **Algolia/Lunr:** Algolia é serviço externo com conta; Lunr carrega o índice inteiro no navegador.
- **Uma imagem de compartilhamento fixa:** simples, mas todas as páginas ficariam iguais no WhatsApp.

## Consequências

- ✅ Sem serviço externo; busca e imagens se atualizam a cada deploy.
- ⚠️ A busca não funciona no `npm run dev` (o índice só existe depois do build); use `npm run build && npm run preview`.
- ⚠️ O build ficou mais lento (cerca de 10 s a mais) por gerar uma imagem por página.
