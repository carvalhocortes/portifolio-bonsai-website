# 0005. Zonas climáticas em vez de regiões do país

Data: 2026-12-02 · Status: Aceito

## Contexto

As fontes brasileiras dividem as dicas por região política (Sul, Sudeste…), mas o que importa para a planta é o clima.
A serra de SP se parece mais com o Sul do que com o litoral paulista.

## Decisão

Cinco zonas: `equatorial`, `semiarid`, `coastal`, `highland` (tropical de altitude/cerrado) e `subtropical`.
Trechos que valem só para algumas zonas usam `<ZoneNote zones={[...]}>`, e toda lição mostra o aviso regional.

## Alternativas

- **Regiões políticas:** mais familiar, mas impreciso.
- **Köppen completo:** preciso, mas técnico demais para iniciantes.

## Consequências

- ✅ Dicas mais corretas e uma base para um calendário por zona no futuro.
- ⚠️ O leitor precisa descobrir a própria zona. Resolvido pela página de zonas, com mapa (ver 0016).
- ⚠️ As fontes quase não cobrem a zona equatorial: exige pesquisa externa.
