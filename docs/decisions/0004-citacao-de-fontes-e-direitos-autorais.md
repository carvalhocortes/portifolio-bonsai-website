# 0004. Citação de fontes (ABNT) e limites de direitos autorais

Data: 2026-12-02 · Status: Aceito

## Contexto

O conteúdo é escrito a partir de um acervo de livros e revistas protegidos por direitos autorais. O objetivo é um site
útil e confiável sem republicar as obras.

## Decisão

- **Texto próprio.** Ideias de uma obra são parafraseadas e citadas no ponto em que aparecem, no padrão **autor-data
  da ABNT** (`<Ref source="noronha2010" page="15" />` → "(NORONHA, 2010, p. 15)").
- **Citação literal só curta**, no idioma original da obra, com tradução quando o idioma difere (`<Quote>`).
- Bibliografia única em `src/data/sources.yaml`; a página Referências lista as obras e onde cada uma é citada.
- **Nenhum PDF** no site nem no repositório.
- **Imagens:** preferência por ilustrações geradas e fotos próprias. Recortes de obras, em pequeno número, sempre ligados
  ao texto e com crédito (art. 46, III, da Lei 9.610/98). Uma `<Figure>` com `source` exige `credit`, e os testes
  conferem. As ilustrações próprias do site (inclusive as geradas a partir dos prompts) não levam legenda de crédito.

## Alternativas

- **Notas numeradas (rodapé):** mais discretas, porém a numeração por página é difícil no MDX e o autor-data é o
  padrão mais reconhecido no Brasil.
- **Usar fotos dos livros livremente com crédito:** crédito não é licença; o risco jurídico e de remoção seria do site.

## Consequências

- ✅ Leitor sempre sabe de onde vem cada informação; os testes impedem citar obra não cadastrada ou figura sem crédito.
- ⚠️ Escrever é mais lento (paráfrase + referência), e as imagens dependem de gerar ilustrações.
- ⚠️ Alguns dados da bibliografia estão incompletos (ano, local) porque só foram preenchidos os conferidos na obra.
