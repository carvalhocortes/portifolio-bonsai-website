# 0019. Demonstrações das revistas em /projetos/, com as fotos do artigo

Data: 2026-12-13 · Status: Aceito (revê em parte a [0004](0004-citacao-de-fontes-e-direitos-autorais.md), só nesta
seção)

## Contexto

O acervo tem dezenas de revistas (Bonsai Today, Esprit Bonsaï, Bonsái Pasión…) com passo a passo de mestres: uma
árvore real trabalhada por um artista com nome, etapa por etapa, com fotos. /projetos/ tinha só 5 projetos-modelo
ilustrados, árvores imaginárias. O dono quer que /projetos/ seja o lugar onde as revistas rendem mais: não basta
citar o artigo, a página mostra as fotos e os desenhos do passo a passo, com o texto do Nebari explicando cada etapa.

A [0004](0004-citacao-de-fontes-e-direitos-autorais.md) limita recortes de obras a "pequeno número". Uma
demonstração precisa da sequência inteira do artigo.

## Decisão

- **Tipo novo na coleção `projects`:** `kind: demo` (o padrão continua `model`, e os projetos-modelo não mudam). A
  demonstração tem `source` (a chave do **artigo** em `src/data/sources.yaml`, com `periodical` e `issue`), `artist`,
  `photographer` opcional e etapas com `title`, `when` opcional (a data do artigo, como está), `lessons` e `photos`
  (`file`, `page` impressa e `alt`). Não tem `zone` (a árvore está no Japão, na Espanha, na França) nem `social`.
  Mesma rota e mesma view dos projetos-modelo; no índice, as demonstrações vêm primeiro.
- **Imagens: decisão do dono em 2026-12-13.** A demonstração reproduz a sequência de fotos e desenhos do artigo, para
  estudo, cada imagem ao lado do nosso texto sobre a etapa (citação para estudo, art. 46, III, da Lei 9.610/98):
  - fotos com o artista trabalhando entram como estão, com o rosto (a regra de rostos do Instagram não vale aqui);
  - desenhos e esboços do projeto da árvore entram como as fotos;
  - setas, números e letras impressos sobre a foto ficam; legenda, número de figura e texto da revista ficam de fora
    do recorte;
  - **até 1000 px no lado maior**, em `src/assets/magazine-photos/<key>/NN.jpg`. Os recortes de trabalho ficam em
    `_acervo/fotos-revistas/`, fora do git ([0007](0007-acervo-local-fora-do-repositorio.md)).
- **Crédito em cada imagem**, na legenda, não só no fim da página: "Imagem: [fotógrafo · ]Bonsai Today, n. 18, p. 18"
  e a chamada numerada da fonte ([0017](0017-citacoes-numeradas.md)). A página impressa é a da revista, não a do
  PDF. O topo da página diz em que artigo a demonstração se baseia e que as imagens vêm da revista; o texto é nosso
  (paráfrase com `<Ref>`, como em todo o site).
- **Fora do Instagram e da imagem de compartilhamento.** Demonstração não tem bloco `social`, e a imagem OG é só
  texto, com o eyebrow "Passo a passo da revista": foto de revista não sai do contexto da página.
- **A exceção vale só para esta seção.** No resto do site continua a 0004: recortes em pequeno número, sempre ligados
  ao texto e com crédito.

## Alternativas

- **Reforçar os 5 projetos-modelo** com uma foto real em cada etapa: recusada; prende às técnicas dos 5 e mostra
  árvores diferentes da do projeto.
- **Seção separada (`/demonstracoes/`)**, com rota, view e coleção próprias: recusada; duplica rota, busca e testes
  sem ganho para o leitor, e o dono pediu em /projetos/.
- **Uma ou duas fotos por artigo**, dentro do "pequeno número" da 0004: recusada pelo dono; sem a sequência, o passo a
  passo perde o sentido.

## Consequências

- ✅ O leitor vê uma árvore real sendo trabalhada por um mestre, com a explicação em português e o link para a lição
  de cada técnica.
- ✅ Os testes conferem o crédito estruturalmente: toda foto existe, tem página e alt nos três idiomas, e o artigo está
  cadastrado como revista.
- ⚠️ Risco jurídico maior que no resto do site; a defesa é o uso para estudo, com crédito em cada imagem e texto
  próprio.
- ⚠️ Cada demonstração dá mais trabalho: recorte, edição das fotos e texto nos três idiomas.
