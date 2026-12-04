# 0016. Mapa de zonas: grade de Köppen no navegador, mapa do OpenStreetMap

Data: 2026-12-04 · Status: Aceito

## Contexto

A 0005 deixou uma pendência: o leitor precisa descobrir a própria zona, e a página só tinha cinco perguntas.
Quem não sabe se "geia quase todo inverno" onde mora ficava sem resposta.

## Decisão

- Na página de zonas, o componente `<ZoneFinder />` mostra um mapa. A pessoa marca onde mora (ou usa a localização
  do aparelho), o site sugere a zona e ela **confirma ou corrige**. A zona confirmada vai para `nebari:zone`, a mesma
  chave que o calendário, as espécies e o "Comece aqui" já leem.
- O cálculo usa o mapa de Köppen-Geiger de Beck et al. (2023), CC BY 4.0. `npm run zones:grid` grava duas grades já
  convertidas em zonas: `src/data/zone-grid.json` (Brasil e vizinhança, células de 0,05°, uns 5,5 km, 50 KB) e
  `src/data/zone-grid-world.json` (mundo, células de 0,1°, 300 KB). A do mundo só é baixada quando o leitor sai do
  Brasil no mapa. Os arquivos originais não entram no repositório.
- A conversão Köppen → zona fica em `src/lib/zoneRules.ts`. Além da classe de Köppen, ela usa a latitude, a longitude
  e a distância até o mar, porque a mesma classe cai em zonas diferentes do site (Aw é Cuiabá, Teresina e o Rio).
- Cada célula guarda uma segunda zona quando a regra é incerta ou há outra zona a menos de 11 km. O mapa mostra as
  duas e a pessoa escolhe.
- Fora do Brasil não há ajuste por região: só a classe de Köppen, a latitude e a distância até o mar
  (`classifyWorld`). A zona ali é uma comparação.
- Climas que nenhuma das cinco zonas descreve (temperado frio, árido frio, polar) aparecem **com o nome certo e o
  aviso de que o site não tem dados para eles**, em vez de serem empurrados para a zona mais parecida. Eles não são
  gravados em `nebari:zone`. Decisão do autor.
- O mapa de fundo é o do OpenStreetMap, com Leaflet. O zoom para no nível 12.

## Alternativas

- **Mapa próprio, desenhado pelo site:** sem terceiros, mas sem zoom para achar a cidade. Descartado pelo autor.
- **Consultar um serviço de clima a cada clique:** enviaria a localização do leitor para fora e sairia do ar junto
  com o serviço.
- **Lista de municípios:** mais simples, mas uma cidade grande pode ter serra e baixada, e ficaria só no Brasil.

## Consequências

- ✅ A localização não sai do navegador: o cálculo é local e o site não a recebe.
- ⚠️ O navegador pede as imagens do mapa a `tile.openstreetmap.org`, que assim vê o IP do leitor e a região
  consultada. É o primeiro pedido a terceiros feito já na abertura de uma página; o texto abaixo do mapa avisa.
- ⚠️ As regras são uma aproximação feita à mão. Mudou uma regra? Rode `npm run zones:grid` e confira
  `tests/zone-grid.test.ts`, que fixa a zona de cidades conhecidas.
- ⚠️ Quem mora em clima frio descobre o clima, mas continua sem calendário nem lista de espécies. Uma sexta zona
  exigiria reclassificar todas as espécies e escrever um calendário novo.
- ⚠️ Fora do Brasil, a grade é mais grossa e as regras, mais simples: serve de comparação, não de diagnóstico.
