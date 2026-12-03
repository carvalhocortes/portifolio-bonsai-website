import type { LocaleDefinition } from '../../types';

/** Nome e descrição de cada estilo (chaves de src/lib/styles.ts).
 * Grafia japonesa e referências ficam em src/data/styles.yaml. */
const styles: LocaleDefinition['styles'] = {
  chokkan: {
    name: 'Ereto',
    description:
      'Também chamado de ereto formal, tem o tronco reto e vertical, afinando de forma regular da base ao ápice, com galhos alternados que encurtam e se aproximam à medida que sobem, e um galho para trás que dá profundidade. Na natureza, é a árvore que cresceu em campo aberto, sem vento forte nem disputa por luz, como muitos pinheiros e ciprestes. Combina com coníferas como pinheiros e juníperos; frutíferas e espécies de copa naturalmente irregular ficam forçadas nele. Parece o estilo mais fácil, mas exige simetria e conicidade quase perfeitas, e o erro mais comum é um tronco que não afina e fica com cara de poste.',
  },
  moyogi: {
    name: 'Ereto informal',
    description:
      'O tronco é ereto no conjunto, mas tem curvas, e o ápice volta a ficar sobre a base, levemente inclinado para a frente. É a forma da maioria das árvores de praças, ruas e campos, que se curvam com o vento, a sombra e a disputa por luz. Serve para quase todas as espécies, Morales o considera o mais natural para as tropicais e Noronha o indica para quem está começando. Erro comum é deixar galhos nascerem do lado de dentro das curvas ou curvas apontadas para quem olha; os galhos devem sair do lado de fora de cada curva, e as curvas devem correr para os lados.',
  },
  shakan: {
    name: 'Inclinado',
    description:
      'O tronco, reto ou com curvas suaves, inclina-se até cerca de 45° em relação à vertical, saindo de um lado do vaso em direção ao outro. Reproduz a árvore que cresceu empurrada pelo vento ou buscando luz fora da sombra, mas que continua firmemente ancorada no chão. Quase todas as espécies podem ser formadas assim. O erro mais comum é a árvore parecer que vai cair; raízes fortes do lado oposto à inclinação e um galho que contrabalança o peso dão a sensação de firmeza que o estilo pede.',
  },
  fukinagashi: {
    name: 'Varrido pelo vento',
    description:
      'O tronco se inclina e todos os galhos apontam para o mesmo lado, como se um vento constante soprasse sobre a árvore. Imita árvores de topo de penhasco, de campos abertos e de costões à beira-mar, onde venta forte quase o ano inteiro. Noronha o vê como uma variação do inclinado sem os galhos que crescem contra a inclinação, e coníferas e espécies de ramos flexíveis ficam convincentes nele. O erro mais comum é fazer só uma árvore com galhos de um lado; o efeito do vento precisa aparecer em tudo, a começar pela base do tronco.',
  },
  bunjin: {
    name: 'Literato',
    description:
      'Noronha o chama de estilo minimalista. Tem o tronco fino, longo e cheio de movimento, com pouca folhagem concentrada no alto e quase nenhum galho embaixo. Inspira-se nos pinheiros velhos que perderam os galhos baixos e nas árvores esguias das pinturas dos letrados chineses, de onde vem o nome. Combina com coníferas e com caducas de aspecto rústico, e vasos pequenos e redondos equilibram a copa rala. O erro mais comum é deixar a copa engrossar, porque massas de folhagem densas acabam com a leveza que define o estilo.',
  },
  hokidachi: {
    name: 'Vassoura',
    description:
      'Tronco reto e sem curvas, de onde os galhos saem quase à mesma altura e se dividem em ramos cada vez mais finos até formar uma copa em cúpula, como uma vassoura virada. Vem do hábito natural da zelkova e de outras caducas de ramagem fina, como olmos e bordos, e Chaddad lembra opções brasileiras como jequitibá-rosa, ipês, jabuticabeira e uvaia. A copa simples e perfeita tem uma beleza discreta que o leigo às vezes acha sem graça. O erro mais comum é ter pressa, porque a passagem do tronco para os raminhos finos tem de ser gradual, e o arame costuma ser evitado para não marcar o tronco.',
  },
  'han-kengai': {
    name: 'Queda parcial',
    description:
      'Também chamado de semicascata, tem o tronco que cresce para o lado, quase na horizontal, e desce abaixo da borda do vaso, mas sem passar do fundo dele. Representa árvores de barrancos, paredões e margens de rios, curvadas pelo próprio peso e pela busca de luz. A maioria das espécies serve, menos as de crescimento muito ereto, como ginkgo e criptoméria. O erro mais comum é confundir com a cascata, porque se a ponta passa do fundo do vaso o estilo já é kengai.',
  },
  kengai: {
    name: 'Queda total',
    description:
      'Também chamado de cascata, tem a maior parte da árvore pendendo para baixo, com a ponta abaixo do fundo do vaso, que é alto e de lados iguais. Lembra árvores agarradas a penhascos, dobradas por neve, vento e quedas de pedra. Juníperos, sobretudo os rasteiros, e outras espécies de folha miúda e ramos flexíveis são as mais indicadas. É dos estilos mais difíceis, porque a planta tende a crescer para cima e a enfraquecer a parte pendente; o ápice e os ramos de cima precisam ser contidos para que a força chegue à ponta.',
  },
  sokan: {
    name: 'Troncos gêmeos',
    description:
      'Dois troncos que nascem da mesma base, um claramente maior e mais grosso que o outro, numa forma também chamada de pai e filho. É comum na natureza quando um broto ou galho baixo se desenvolve como um segundo tronco. Serve para quase todas as espécies. Os erros mais comuns são troncos do mesmo tamanho, que formam um estilingue, e uma divisão alta demais; o menor deve ficar um pouco atrás ou à frente do maior, e a forquilha, junto ao solo.',
  },
  kabudachi: {
    name: 'Troncos múltiplos',
    description:
      'Vários troncos, em geral em número ímpar, saindo de uma mesma raiz ou de um toco curto. Na natureza aparece quando uma árvore cortada ou quebrada rebrota da base, e Noronha o recomenda para mudas de tronco grosso, porque dá bom resultado em pouco tempo. Como todos os troncos dividem as mesmas raízes, não disputam água e adubo como numa floresta de árvores separadas. O erro mais comum é fazer troncos da mesma espessura e altura ou que se cruzam; eles devem variar de tamanho, ter movimento parecido e não esconder uns aos outros.',
  },
  'yose-ue': {
    name: 'Floresta',
    description:
      'Várias árvores separadas, de preferência da mesma espécie e em número ímpar, plantadas juntas numa bandeja rasa para representar um bosque; Noronha chama de árvores em grupo os conjuntos de até nove e de floresta os maiores. A árvore mais alta e grossa fica perto do centro, as menores vão para trás e para as bordas, e os espaços entre elas são sempre diferentes. Espécies de folha pequena ficam mais convincentes, e árvores fracas sozinhas podem funcionar bem no grupo. O erro mais comum é plantar em fileira ou a distâncias iguais; vistos de frente, três troncos não devem ficar alinhados, nem um esconder o outro.',
  },
  ikadabuki: {
    name: 'Jangada',
    description:
      'Noronha o chama de árvores interligadas; também se diz balsa. É uma árvore deitada de lado cujos galhos viram os troncos de um pequeno bosque, ligados pelo antigo tronco, enterrado ou parcialmente exposto; quando esse tronco deitado é sinuoso, o estilo se chama netsuranari. Imita a árvore que caiu e continuou viva, enraizando onde tocou o chão. É uma boa saída para um material com galhos só de um lado, e espécies que enraízam e rebrotam com facilidade são as mais fáceis. O erro mais comum é deixar os troncos enfileirados como uma cerca; trazer alguns galhos para a frente ou para trás antes de subi-los quebra essa linha.',
  },
  ishitsuki: {
    name: 'Árvore na rocha',
    description:
      'A árvore cresce agarrada a uma pedra, que faz o papel de vaso, com as raízes em fendas e cavidades e sem chegar a outro substrato; a pedra costuma ficar numa bandeja rasa com areia ou água. Representa árvores de encostas e montanhas rochosas, e espécies de raízes fortes, que combinem com a pedra, são as mais indicadas. Quando as raízes abraçam a pedra e descem até o substrato do vaso, o estilo se chama sekijoju (raiz sobre rocha) e é mais fácil de manter. Com tão pouco substrato, a planta seca muito rápido no calor brasileiro, e Noronha o considera impróprio para iniciantes.',
  },
  neagari: {
    name: 'Raiz exposta',
    description:
      'As raízes grossas ficam expostas acima do solo e erguem o tronco, como pernas. Imita árvores de barrancos e margens erodidas, ou de mangue, em que a terra foi levada e as raízes continuaram segurando a árvore. Ficus, jequitibá, paineira e schefflera estão entre as espécies que formam raízes expostas com mais facilidade. A exposição deve ser gradual, tirando um pouco de terra a cada ano; descobrir tudo de uma vez ou deixar uma copa pesada demais para as raízes são os erros mais comuns.',
  },
};

export default styles;
