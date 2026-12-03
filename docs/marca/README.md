# Marca do Nebari

- **Nome:** Nebari. Hashtag no Instagram: `#nebaribonsai`.
- **Símbolo em traço (LOGO-A):** `src/assets/brand/logo-line.svg`. Usado no cabeçalho, nas imagens de compartilhamento
  e nos carrosséis. Herda a cor do texto (`currentColor`).
- **Ícone em círculo (LOGO-B):** `src/assets/brand/logo-circle.svg`. Usado como favicon (`public/favicon.svg`), ícone
  do celular (`public/apple-touch-icon.png`, 180 px) e foto de perfil (`public/icon-512.png`).
- **Logotipo em letra:** `src/assets/brand/wordmark.svg` (componente `Wordmark.astro`), ao lado do símbolo no
  cabeçalho. Letra caligráfica com raízes no N e folha no pingo do i. Vetorizado com potrace de
  `WORDMARK-referencia.png` (gerado no Nano Banana). Herda a cor do texto (`currentColor`).
- **Referências:** `LOGO-A-referencia.jpg` e `LOGO-B-referencia.jpg` são os desenhos originais. Os SVGs são vetorizados
  deles com potrace (não redesenhados); para refazer, isole o verde, amplie e passe no potrace. Os PNGs e o
  `favicon.ico` em `public/` são gerados do `logo-circle.svg` com resvg.
- **Cores (site):** musgo `#3F6B3A` como única cor de destaque, fundo `#F7F8F5`, texto `#17201A` (detalhes em
  `src/styles/global.css`). O ícone em círculo mantém o musgo `#4F6B3A`.
- **Fonte:** Geist em todo o site e nas imagens geradas (ver ADR 0012).
