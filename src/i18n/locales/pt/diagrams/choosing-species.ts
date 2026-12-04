import type { DiagramTexts } from '../../../types';

export default {
  decision: {
    title: 'Como escolher a primeira espécie',
    desc: 'Árvore de decisão. A primeira pergunta é se o lugar ao ar livre recebe quatro horas ou mais de sol direto; se não, a saída é o ficus e rever o lugar. Se sim, a segunda pergunta é a zona climática, que leva a quatro listas de espécies.',
    legend: [
      'O lugar, ao ar livre, recebe 4 horas ou mais de sol direto?',
      'Não: ficus, perto de uma janela clara e com idas ao sol; e reveja o lugar',
      'Sim: qual é a sua zona?',
      'Quente o ano todo (equatorial, litoral): ficus, carmona, serissa, primavera, pitangueira, jabuticabeira',
      'Semiárido: primavera e ficus; nativas à meia-sombra',
      'Serras (altitude): quase todas, inclusive olmo-chinês e junípero',
      'Sul (subtropical): olmo-chinês e junípero; tropicais com abrigo no frio',
    ],
  },
} satisfies DiagramTexts;
