import type { DiagramTexts } from '../../../types';

export default {
  'substrate-dry': {
    title: 'Substrato quase seco: hora de regar',
    desc: 'Vaso em corte com substrato claro e salpicado, um palito de madeira tirado do substrato com a ponta limpa e uma seta curta indicando vaso leve.',
    legend: ['Superfície clara', 'Palito sai seco e limpo', 'Vaso leve na mão'],
  },
  'substrate-wet': {
    title: 'Substrato ainda úmido: espere',
    desc: 'O mesmo vaso em corte com substrato escuro e hachurado, gotas saindo pelo furo, o palito com a ponta escura de umidade e uma seta longa indicando vaso pesado.',
    legend: ['Superfície escura', 'Palito sai escuro e úmido', 'Vaso pesado na mão'],
  },
} satisfies DiagramTexts;
