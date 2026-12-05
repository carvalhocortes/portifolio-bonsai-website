import type { DiagramTexts } from '../../../types';

export default {
  'shoot-by-season': {
    title: 'A ponta do galho do pinheiro-negro ao longo do ano',
    desc: 'Quatro desenhos da mesma ponta de galho: as velas da primavera, com a do centro tirada e a forte encurtada; o broto do verão com a linha do corte rente às agulhas velhas; os brotos novos um mês depois, dos quais ficam dois de lado; e o broto no outono, com as agulhas velhas marcadas para sair.',
    legend: [
      'Novembro (metsumi): tire a vela do centro e encurte a mais forte; as fracas ficam',
      'Dezembro a fevereiro (mekiri): corte o broto do ano rente às agulhas velhas, deixando 1 a 2 mm',
      'Cerca de um mês depois (mekaki): dos brotos que nascem no corte, fique com dois de lado',
      'Outono e inverno: tire as agulhas velhas e deixe no broto novo só os pares de que a zona precisa',
    ],
  },
  'vigor-zones': {
    title: 'Zonas de força do pinheiro-negro',
    desc: 'Pinheiro-negro dividido em três faixas de altura por linhas tracejadas: topo e pontas, meio e base com interior.',
    legend: [
      'Topo e pontas, a zona forte: mekiri por último, uns 10 dias depois; no desbaste ficam 2 pares',
      'Meio: no desbaste ficam 4 pares',
      'Base e interior, a zona fraca: mekiri primeiro; no desbaste ficam 6 pares',
    ],
  },
  calendar: {
    title: 'Calendário do pinheiro-negro formado',
    desc: 'Grade de setembro a agosto, dividida nas quatro estações do hemisfério sul, com uma barra por tarefa marcando os meses em que ela se faz.',
    labels: {
      spring: 'Primavera',
      summer: 'Verão',
      autumn: 'Outono',
      winter: 'Inverno',
      sep: 'S',
      oct: 'O',
      nov: 'N',
      dec: 'D',
      jan: 'J',
      feb: 'F',
      mar: 'M',
      apr: 'A',
      may: 'M',
      jun: 'J',
      jul: 'J',
      aug: 'A',
    },
    legend: [
      'Metsumi: encurtar as velas fortes (novembro)',
      'Mekiri: cortar o broto do ano (árvore grande em dezembro, pequena em fevereiro)',
      'Mekaki e desbaste por zona: escolher os brotos novos e deixar 6, 4 ou 2 pares de agulhas (março)',
      'Tirar as agulhas velhas, de baixo para cima (abril e maio)',
      'Aramar e podar galhos grossos (inverno)',
      'Transplante (agosto, fim do inverno)',
      'Adubo forte na árvore formada, depois que as agulhas novas abrem (janeiro a maio)',
    ],
  },
} satisfies DiagramTexts;
