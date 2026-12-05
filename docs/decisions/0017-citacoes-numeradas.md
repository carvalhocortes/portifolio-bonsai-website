# 0017. Citações numeradas por obra, com a lista de fontes no fim da página

Data: 2026-12-04 · Status: Aceito (ajusta a 0004 na forma de exibir; a regra de citar continua)

## Contexto

O `<Ref>` imprimia a citação autor-data da ABNT no meio da frase: "(GUIA…, [200-], p. 35)". Numa lição com 60 ou
70 referências o texto ficava picado de parênteses, e no celular cada citação ocupava meia linha. A 0004 tinha
descartado as notas numeradas porque "a numeração por página é difícil no MDX". O dono decidiu trocar pelo formato
numerado (decisão 2 do plano de melhorias).

Uma lição cita a mesma obra muitas vezes, em páginas diferentes (a aramação cita Naka em oito páginas).

## Decisão

- **Um número por obra**, na ordem em que a obra aparece pela primeira vez na página. A chamada no texto é
  discreta: `[3]` em sobrescrito, link para o item 3 da lista de fontes.
- **A página não aparece na chamada.** Ela vai no rótulo acessível (`aria-label="Fonte 3: NORONHA, 2010, p. 35"`),
  na dica do mouse (`title`) e na lista: cada obra mostra as páginas citadas, cada uma com um link de volta (↑)
  para a chamada daquela página no texto.
- **Lista de fontes no fim da página** (`SourceList`): número, referência ABNT completa (autor, título em negrito,
  imprenta, URL) e as páginas com volta; no fim, link para a página Referências, que continua igual.
- **Numeração montada pela view, não pelos componentes.** A view lê as tags `<Ref>`, `<Quote>` e `<Figure>` com
  `source` no texto-fonte do MDX (`refsInMdx`), soma as citações que ela mesma imprime (foto de livro na ficha,
  tarefas do calendário, estilos, tamanhos) e guarda o resultado em `Astro.locals` (`provideCitations`, em
  `src/layouts/citations.ts`). O `<Ref>` só consulta. Assim a numeração não depende da ordem em que o Astro
  renderiza componentes em paralelo, e vale também dentro de `figcaption`, `<Authors>`, `<Step>` e `<Compare>`.
- **Âncoras estáveis:** `ref-3` para a obra; `cite-3-35` para a primeira chamada da obra 3 na página 35 (as
  repetições ganham `-2`, `-3`). A volta da lista leva à primeira chamada de cada página.
- **Sem JavaScript:** tudo é link de âncora; `:target` destaca a chamada e o item de destino.
- **Reserva:** numa página que não montou a lista, o `<Ref>` volta ao autor-data, com link para Referências.

## Alternativas

- **Um número por citação** (como notas de rodapé): a lista repetiria a mesma obra dezenas de vezes.
- **Número e página na chamada** (`[3, p. 35]`): mais informação à vista, mas volta a picar o texto, que era o
  problema.
- **Numeração global do site** (número fixo por obra em todas as páginas): os números ficariam altos (60+) e
  sem sentido dentro de uma lição.

## Consequências

- ✅ Texto limpo; quem quer conferir a fonte chega à referência completa em um toque e volta ao ponto de leitura.
- ✅ Funciona sem JavaScript e com leitor de tela (o rótulo diz obra e página).
- ⚠️ A página citada só aparece na lista ou na dica, não ao lado do número.
- ⚠️ `refsInMdx` lê o texto-fonte com expressão regular: `source` e `page` precisam ser texto literal (`"…"` ou
  `{'…'}`), como já são hoje. Uma referência que escape da leitura cai na reserva autor-data, sem quebrar a página.
