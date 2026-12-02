# 0007. Acervo e OCR só na máquina local

Data: 2026-12-02 · Status: Aceito

## Contexto

O acervo (OneDrive, 239 arquivos, 7,7 GB) é a base de pesquisa. 59 PDFs eram escaneados, sem texto.

## Decisão

- Texto extraído com PyMuPDF e OCR feito com o Vision do macOS (cerca de 5.000 páginas) ficam em `_acervo/`, que está
  no `.gitignore` e no `.prettierignore`. Os scripts usados estão em `_acervo/ferramentas/`.
- O repositório é público e **não** contém texto das obras.

## Consequências

- ✅ Busca rápida no acervo (grep) sem expor material protegido.
- ⚠️ `_acervo/` não tem backup pelo Git: se a pasta se perder, é preciso rodar a extração e o OCR de novo.
