# 0002. i18n: um arquivo por idioma e paridade obrigatória no deploy

Data: 2026-12-02 · Status: Aceito, com o arquivo por idioma trocado por uma pasta por idioma na
[0014](0014-todo-texto-traduzivel-em-locales.md)

## Contexto

O site sai em português (original), inglês e espanhol, e outros idiomas podem vir depois. Um arquivo único com todos
os textos cresce rápido e dificulta adicionar idiomas. Também não queremos publicar um idioma "pela metade".

## Decisão

- Cada idioma é um arquivo em `src/i18n/locales/<código>.ts`, com `htmlLang`, `name`, `routes` (caminho das páginas
  fixas) e `messages` (textos de interface). O registro fica em `src/i18n/index.ts`.
- O português define as chaves (`MessageKey`); os outros arquivos são tipados com `LocaleDefinition`, então faltar
  uma chave já quebra a checagem de tipos.
- URLs traduzidas: português na raiz (`/trilha/…`), demais com prefixo (`/en/path/…`, `/es/ruta/…`).
- **Paridade obrigatória:** `tests/translations.test.ts` (rodado por `npm run check:translations`) falha se um idioma
  não tiver um texto, uma rota, uma lição ou uma página que outro idioma tem, ou se uma tradução de lição tiver nível,
  ordem ou fontes diferentes do original. O passo roda no CI **e** no workflow de deploy, antes do build.

## Alternativas

- **Arquivos JSON/YAML por idioma (i18next etc.):** mais "padrão", mas perde a checagem de tipos das chaves.
- **Fallback silencioso para o português:** permite publicar aos poucos, mas um visitante em inglês cairia em texto
  em português sem aviso. Mantivemos o fallback **só** como rede de segurança no servidor local (com aviso na página).
- **URLs iguais em todos os idiomas** (`/en/trilha/…`): mais simples, porém pior para leitura e SEO.

## Consequências

- ✅ Criar idioma = copiar `locales/en.ts`, registrar em `index.ts` e criar as pastas de conteúdo; os testes apontam o
  que falta.
- ✅ Nunca vai ao ar um idioma incompleto.
- ⚠️ **Uma lição nova só pode ir ao ar com as três versões prontas.** Isso torna a publicação mais lenta; se for
  incômodo, a alternativa é trabalhar numa branch até traduzir, não relaxar o teste.
- ⚠️ Mudar um caminho de página quebra links externos já compartilhados (sem redirecionamento no Pages).
