# Nebari

**Bonsai do iniciante ao avançado, pensado para o clima brasileiro.** Em português, inglês e espanhol.

[bonsai.carvalhocortes.com.br](https://bonsai.carvalhocortes.com.br)

O plano editorial completo (fontes, currículo, espécies, fases) está em [`PLANO.md`](PLANO.md).

## Escrever conteúdo

Lições e páginas são arquivos MDX, um por idioma:

```
src/content/lessons/pt/o-que-e-bonsai.mdx    ← original
src/content/lessons/en/what-is-bonsai.mdx    ← tradução (mesma `key`)
src/content/lessons/es/que-es-el-bonsai.mdx
```

- O nome do arquivo vira a URL (`/trilha/o-que-e-bonsai/`, `/en/path/what-is-bonsai/`). O campo `key` liga as traduções.
- **Toda lição e página precisa existir em todos os idiomas.** O deploy falha se faltar uma (`npm run check:translations`).
- O bloco `social` do frontmatter guarda o resumo, os slides e a legenda para o Instagram.

Componentes disponíveis em qualquer MDX, sem import:

| Componente                                                                    | Para quê                                                              |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `<Ref source="noronha2010" page="15" />`                                      | Cita uma obra no padrão autor-data: (NORONHA, 2010, p. 15)            |
| `<Quote source="…" page="…" translation="…">trecho curto no original</Quote>` | Citação literal curta, no idioma da obra, com tradução quando preciso |
| `<Figure src={img} alt="…" credit="…" source="…" page="…" />`                 | Imagem; o crédito só é obrigatório para imagens de obras (`source`)   |
| `<ZoneNote zones={['subtropical']}>…</ZoneNote>`                              | Trecho que vale só para algumas zonas climáticas                      |
| `<RegionalNotice />`                                                          | O aviso "pensado para o Brasil"                                       |

As obras ficam em [`src/data/sources.yaml`](src/data/sources.yaml).

## Idiomas

Cada idioma é uma pasta em [`src/i18n/locales/`](src/i18n/locales/) com **todo** o texto traduzível que não é lição,
espécie ou página: interface e caminhos (`index.ts`), glossário, estilos, tamanhos, calendário e notas das fontes.
Os YAML de [`src/data/`](src/data/) guardam só fatos (obras, páginas, imagens, grafia japonesa), sem texto por idioma
([ADR 0014](docs/decisions/0014-todo-texto-traduzivel-em-locales.md)). Para criar um idioma novo:

1. copie a pasta `src/i18n/locales/en/` para `src/i18n/locales/<código>/` e traduza todos os arquivos;
2. registre a pasta em [`src/i18n/index.ts`](src/i18n/index.ts);
3. crie `src/content/lessons/<código>/` e `src/content/pages/<código>/` com todas as traduções.

> [!IMPORTANT]
> Os testes (e por isso o deploy) falham se um idioma não tiver um texto, rota, lição ou página que os outros têm, se
> uma `<Ref>` apontar para uma obra que não existe ou se uma `<Figure>` não tiver crédito. Rode `npm test` depois de editar.

O código usa identificadores em inglês; comentários e documentação ficam em português. As decisões de arquitetura e
seus trade-offs estão em [`docs/decisions/`](docs/decisions/).

A pasta `_acervo/` (texto extraído e OCR do acervo pessoal) fica só na máquina local e **nunca** vai para o repositório.

## Desenvolver

Precisa do Node.js 22.23 ou mais novo (veja `.nvmrc`).

| Comando                                | Faz                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `npm run dev`                          | Servidor local em http://localhost:4321                                |
| `npm test`                             | Testes de conteúdo, traduções e rotas (Vitest)                         |
| `npm run check:translations`           | Só a paridade entre idiomas (também roda no deploy)                    |
| `npm run build`                        | Checagem de tipos, build em `dist/` e índice de busca (Pagefind)       |
| `npm run social -- <key> [pt\|en\|es]` | Gera o carrossel do Instagram (PNG 1080×1350) e a legenda em `social/` |
| `npm run format`                       | Prettier                                                               |

**Tecnologias:** Astro, MDX, TypeScript e Vitest; Pagefind (busca), Satori + resvg (imagens de compartilhamento e carrosséis). Fontes Fraunces e Geist. Publicado no GitHub Pages a cada push na `main`.

## Configuração pendente

Em [`src/config.ts`](src/config.ts):

- `goatcounterCode`: código da conta no [GoatCounter](https://www.goatcounter.com) (analytics sem cookies).
- `web3formsKey`: chave do [Web3Forms](https://web3forms.com) para o formulário "Mande sua dúvida" (aparece no fim das lições e fichas).
- `giscus.repoId` e `giscus.categoryId`: gerados em [giscus.app](https://giscus.app) depois de ativar Discussions no repositório.

## Licença

Textos sob [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). Código sob MIT. Imagens de obras citadas pertencem aos seus autores e editoras.
