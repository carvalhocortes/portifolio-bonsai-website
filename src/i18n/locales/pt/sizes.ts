import type { LocaleDefinition } from '../../types';

/** Textos de cada classe de tamanho (chaves de src/lib/sizes.ts).
 * Grafia japonesa, imagem e referências ficam em src/data/sizes.yaml. */
const sizes: LocaleDefinition['sizes'] = {
  keshitsubu: {
    name: 'Semente de papoula',
    height: 'até uns 5 cm',
    handling: 'na ponta do dedo',
    alt: 'Ponta de um dedo indicador segurando um vaso do tamanho de um dedal com uma arvorezinha de poucos centímetros.',
    description:
      'O nome quer dizer semente de papoula. DeGroot põe o limite em uns 5 cm, num vaso do tamanho de um dedal; Coussins, em 2,5 cm. Naka recomenda semear direto no vasinho. É mais curiosidade de coleção que bonsai de exposição, porque com tão pouca terra a árvore seca em poucas horas.',
  },
  mame: {
    name: 'Feijão',
    height: 'até uns 10 cm',
    handling: 'três ou quatro numa mão',
    alt: 'Mão aberta segurando três bonsais minúsculos em vasinhos esmaltados, um junípero, uma serissa florida e um olmo.',
    description:
      'Mame quer dizer feijão. Naka diz que três ou quatro devem caber numa mão; DeGroot fala em dois ou três. Albek coloca o mame entre 7 e 10 cm e chama de mini o que fica abaixo disso. É o tamanho mais difícil de manter vivo no verão brasileiro e de detalhar, porque não cabem muitos galhos num tronco da grossura de um dedo.',
  },
  shohin: {
    name: 'Pequeno',
    height: 'de 10 a 20 cm (alguns aceitam até 25)',
    handling: 'cabe na palma da mão',
    alt: 'Mão segurando na palma uma romãzeira anã em vaso oval creme, com flores laranja e um fruto pequeno.',
    description:
      'Shohin quer dizer coisa pequena. Para DeGroot vai até uns 20 cm, com vaso do tamanho da palma; Albek aceita de 10 a 25 cm, e Callaham registra azaleias satsuki de até 30 cm. Naka chama esta faixa de komono, de 12 a 18 cm, e acha difícil reproduzir nela todos os detalhes de uma árvore; olmo e cotoneaster, de ramificação fina, saem bem. É o tamanho das estantes de shohin.',
  },
  'katade-mochi': {
    name: 'De uma mão',
    height: 'de 20 a 40 cm',
    handling: 'levanta-se com uma mão',
    alt: 'Pessoa de avental levantando com uma mão, pela borda do vaso, um olmo-chinês em vaso retangular de barro.',
    description:
      'Katade-mochi é o bonsai que se levanta com uma mão. Naka dá de 20 a 40 cm, conforme o estilo, e diz que é o tamanho preferido de quem cultiva; DeGroot põe o limite em 30 cm. O kifu, nome usado em exposições, fica nessa faixa, de 25 a 35 cm para Albek. É um bom tamanho para começar, porque o vaso já guarda mais água que o de um shohin e a árvore ainda cabe numa varanda.',
  },
  chumono: {
    name: 'Médio',
    height: 'de 40 a 90 cm',
    handling: 'uma pessoa carrega com as duas mãos',
    alt: 'Pessoa de avental carregando à frente do corpo, com as duas mãos sob o vaso, uma figueira em vaso oval creme.',
    description:
      'Chumono, ou chuhin, é o tamanho médio, que uma pessoa carrega com as duas mãos. Naka dá de 45 a 90 cm e diz que é o mais eficaz para expor sem deixar de ser fácil de manejar. Albek chama de chuhin a árvore de 30 a 60 cm, e DeGroot também para nos 60 cm. É o tamanho de muitas árvores de coleta e de exposição.',
  },
  omono: {
    name: 'Grande',
    height: 'de 60 a 130 cm',
    handling: 'duas ou mais pessoas',
    alt: 'Duas pessoas de avental levantando juntas, pelo vaso, um pinheiro-negro grande em vaso retangular marrom.',
    description:
      'Omono, ou dai, é o bonsai grande. DeGroot o põe entre 60 e 120 cm; Naka vai até uns 130 cm sem o vaso e conta que os japoneses medem essas árvores pelo número de pessoas que as levantam, de duas a quatro. Pede bancada firme, espaço e ajuda em cada transplante.',
  },
  'hachi-uye': {
    name: 'De pátio',
    height: 'acima de uns 130 cm',
    handling: 'fica no lugar, no pátio',
    alt: 'Jabuticabeira enorme em vaso oval baixo sobre um pátio de pedra, da altura da pessoa de avental ao lado.',
    description:
      'Acima de uns 130 cm, Naka fala em hachi-uye, árvore em vaso exposta num pátio ou num salão grande. Callaham registra o termo para árvores de mais de 1,2 m, que ele já não conta como bonsai. Uma árvore conduzida no chão do jardim já não é bonsai, mesmo que seja pequena; os japoneses a chamam de niwaki.',
  },
};

export default sizes;
