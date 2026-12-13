# Design

O sistema visual do Nebari. Os valores vivem em `src/styles/global.css`. Este arquivo diz o papel de cada valor e
as regras que não estão no código. O produto, os leitores e o tom estão em `PRODUCT.md`.

## Mundo

Caderno de campo de uma biblioteca: papel claro levemente esverdeado, ilustrações em aquarela, títulos em serifa de
leitura e texto em sans. A interface fica quieta para a árvore e a fonte aparecerem. O diferencial é a zona do
leitor, e ela tem cor e lugar próprios (veja "Verde-claro").

## Tipografia

| Papel                             | Fonte                                                     | Peso                   | Onde                                                                                                     |
| --------------------------------- | --------------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------- |
| Títulos de página e de seção      | Newsreader (`--font-display`), servida de `public/fonts/` | 500, tracking −0.005em | `h1`, `h2`                                                                                               |
| Subtítulos e títulos de interface | Geist (`--font-heading`)                                  | 600, tracking −0.02em  | `h3`, títulos de caixas e painéis (`h2` pequenos: fontes, "Não confunda com", "Atalhos", painel da home) |
| Texto e interface                 | Geist (`--font-body`)                                     | 400                    | todo o resto                                                                                             |

- O texto corrido é justificado com hifenização e ocupa a coluna toda, até a barra lateral. Não se limita o
  comprimento da linha. Colunas estreitas alinham à esquerda: o lead e os itens de lista no celular, cartões,
  legendas e passos.
- A chamada de citação (`<Ref />`) vem colada à palavra por um espaço fino inseparável (plugin `src/lib/citeSpace.ts`).

## Cor

| Token                                    | Papel                                                          |
| ---------------------------------------- | -------------------------------------------------------------- |
| `--bg`                                   | fundo da página                                                |
| `--surface`                              | cartões, caixas, avisos, painéis                               |
| `--surface-muted`                        | fundo de imagens e áreas recuadas                              |
| `--text`, `--text-muted`, `--text-faint` | texto principal, secundário e mínimo (todos ≥ 4,5:1)           |
| `--line`                                 | separadores e bordas de cartão (decorativas)                   |
| `--border-strong`                        | bordas de controles (campos, botões secundários, chips; ≥ 3:1) |
| `--primary` (musgo)                      | a única cor de destaque: botões, links, selos                  |
| `--bad`                                  | só o "Evite" / "Errado" das comparações                        |

### Verde-claro (`--primary-soft`)

Reservado para três sinais: **sua zona**, **agora** e **selecionado** (opção marcada, item atual do menu, estação
atual, nota da zona do leitor). Avisos, caixas laterais e faixas usam `--surface` com borda `--line`.

## Forma

- Cantos: 8px em controles (botões, campos, seletores), 12px em cartões e imagens, pílula só em chips de escolha
  rápida e selos (zona, filtros, veredito, "Agora").
- Borda tracejada só para imagem que ainda não existe (`PendingImage`).
- Sem barra grossa num lado só de caixas arredondadas. Para destacar, use borda inteira, fundo ou rótulo.
- Alvos de toque com pelo menos 44px (`min-height: 2.75rem`).

## Componentes com regra própria

- **Compare:** `correct` (Certo / Errado) e `prefer` (Prefira / Evite) têm ícone, borda e cor diferentes. `state`
  mostra dois estados do mesmo objeto, sem certo nem errado: borda neutra, sem ícone, rótulo de cada quadro vindo
  do MDX.
- **Calendário:** a estação atual em largura cheia e as outras recolhidas. Tarefas de uma espécie ou grupo
  ("Junípero: …") vão para "Por espécie ou grupo". O hemisfério norte troca os meses e a estação atual.
- **Zona:** guardada em `nebari:zone` (ou `outside`). Aparece no selo do cabeçalho, no painel da home, no veredito
  das fichas e nas notas de zona das lições.

## Layout

- Uma largura de página (`--page`, 80rem) para o site todo. Título e texto começam na margem do logo.
- Barras laterais à direita, com a mesma largura (`--aside`), na grade `.reading`.
- Modo escuro pelos mesmos tokens (`prefers-color-scheme`).
