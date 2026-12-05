import type { DiagramTexts } from '../../../types';

export default {
  approach: {
    title: 'Enxerto por aproximação, de lado e em corte',
    desc: 'O galho de uma muda em vaso corre num sulco raso do tronco, na mesma direção do tronco, e está amarrado com fita. No corte, o câmbio do galho encosta no câmbio do tronco, sem folga.',
    legend: [
      'Sulco raso no tronco, até expor o câmbio',
      'Galho da muda doadora, com a casca raspada no trecho do sulco',
      'Em corte: câmbio do galho encostado no câmbio do tronco',
      'Tronco e galho crescendo no mesmo sentido',
      'Fita de enxertia bem apertada',
      'Corte de separação, só depois que pegar',
    ],
  },
  'side-graft': {
    title: 'Enxerto lateral em três tempos',
    desc: 'Primeiro, um corte inclinado no tronco forma uma lasca presa embaixo. Depois, o cavaleiro recebe um corte em V assimétrico. Por fim, ele entra entre o tronco e a lasca, com a face longa contra o tronco, e é amarrado.',
    legend: [
      'Corte de cerca de 1,5 cm, inclinado para o cerne',
      'Lasca de casca e madeira, presa embaixo',
      'Face longa do cavaleiro: encosta no tronco',
      'Face curta: fica do lado da lasca',
      'Fita bem apertada por cima de tudo',
    ],
  },
  cleft: {
    title: 'Enxerto de garfo (em fenda)',
    desc: 'De lado, o tronco cortado reto, com uma fenda no topo e o cavaleiro afiado em cunha encaixado na borda. De cima, o cavaleiro na ponta da fenda, com o câmbio encostado no do tronco.',
    legend: [
      'Tronco cortado reto',
      'Fenda no meio do topo',
      'Cavaleiro afiado em cunha',
      'Casca do cavaleiro alinhada com a do tronco',
      'De cima: o cavaleiro fica na borda, câmbio com câmbio',
    ],
  },
  thread: {
    title: 'Enxerto por perfuração',
    desc: 'Um broto longo da própria árvore é passado por um furo que atravessa o tronco e sai do outro lado, onde se quer o galho novo. Em corte, o túnel raso, com cunhas e vedação nas duas bocas.',
    legend: [
      'Broto longo da própria árvore, sem folhas no trecho que entra',
      'Túnel feito com broca um pouco mais larga que o broto',
      'A saída define a posição e o ângulo do galho novo',
      'Cunha e pasta de vedação nas duas bocas',
      'Corte na entrada quando a parte de fora engrossar mais',
    ],
  },
  'root-graft': {
    title: 'Enxerto de raiz para o nebari',
    desc: 'Uma muda plantada ao lado do lado sem raízes atravessa um furo raso e inclinado na base do tronco. Depois que pega, a copa da muda é cortada e o trecho entre o tronco e o chão vira raiz aparente.',
    legend: [
      'Muda de uns dois anos, com raízes no substrato',
      'Furo raso e inclinado na base do tronco',
      'Copa da muda: sai só depois de pelo menos dois anos',
      'Trecho entre o tronco e o chão: vira a raiz nova',
      'Raízes que o tronco já tinha: a nova completa o leque',
    ],
  },
  'double-cut': {
    title: 'Troca de folhagem em junípero',
    desc: 'Um junípero de folhagem fina, no próprio vaso preso ao tronco, cede um galho que entra num corte fundo do tronco de folhagem ruim. Em corte, o cavaleiro com dois cortes opostos encosta o câmbio em três pontos.',
    legend: [
      'Junípero doador no próprio vaso, preso ao tronco',
      'Corte fundo no tronco que vai receber a folhagem',
      'Cavaleiro com dois cortes opostos, sem folhas na base',
      'Em corte: três pontos de câmbio encostado',
      'Dois meses depois: corte até a metade do galho, abaixo da união',
      'Separação do doador, meses depois',
    ],
  },
} satisfies DiagramTexts;
