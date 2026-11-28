const bancoQuestoes = {
  // FASE 1: FÁCIL (10 questões - Aplicações diretas sem restrições)
  fase1: [
    {
      id: "F1_01",
      objeto: "A tela do monitor pede uma senha numérica simples para liberar o acesso.",
      enunciado: "Você precisa criar uma senha de 3 dígitos distintos usando apenas os números 1, 2, 3 e 4. Quantas senhas diferentes podem ser formadas?",
      correta: 24,
      resolucao: "Pelo Princípio Fundamental da Contagem (PFC): 4 × 3 × 2 = 24 senhas."
    },
    {
      id: "F1_02",
      objeto: "Um bloco de anotações ao lado do teclado mostra um enigma sobre letras.",
      enunciado: "Quantos anagramas (embaralhamentos) diferentes podem ser formados com todas as letras da palavra NOTE?",
      correta: 24,
      resolucao: "Permutação simples de 4 letras distintas: P4 = 4! = 4 × 3 × 2 × 1 = 24."
    },
    {
      id: "F1_03",
      objeto: "O sistema de login pede que você escolha uma dupla de monitores.",
      enunciado: "Entre 5 alunos presentes no laboratório, de quantas maneiras diferentes podemos escolher 2 alunos para formar uma dupla de estudos?",
      correta: 10,
      resolucao: "Combinação simples (a ordem não importa): C(5,2) = (5 × 4) / 2 = 10."
    },
    {
      id: "F1_04",
      objeto: "Um painel de configuração exibe opções de periféricos na bancada.",
      enunciado: "Para montar um computador, você pode escolher entre 3 modelos de mouse, 4 de teclado e 2 de monitor. De quantas formas diferentes pode montar o kit?",
      correta: 24,
      resolucao: "Pelo PFC: 3 × 4 × 2 = 24 kits diferentes."
    },
    {
      id: "F1_05",
      objeto: "Na parede há um quadro com a ordem de apresentação dos grupos.",
      enunciado: "Três alunos (Ana, Bruno e Carla) vão apresentar seus trabalhos em sequência. De quantas ordens diferentes essa apresentação pode acontecer?",
      correta: 6,
      resolucao: "Permutação simples de 3 pessoas: P3 = 3! = 3 × 2 × 1 = 6."
    },
    {
      id: "F1_06",
      objeto: "Um cadeado eletrônico exige um código de 2 letras diferentes.",
      enunciado: "Usando apenas as 5 vogais (A, E, I, O, U) sem repetir letras, quantos códigos de 2 letras podem ser criados?",
      correta: 20,
      resolucao: "Arranjo simples de 5 elementos tomados 2 a 2: A(5,2) = 5 × 4 = 20."
    },
    {
      id: "F1_07",
      objeto: "Uma caixa de cabos de rede está trancada com uma pergunta rápida.",
      enunciado: "Você tem 6 cabos de cores diferentes e precisa escolher 3 deles para levar para outra sala. De quantas formas pode fazer essa escolha?",
      correta: 20,
      resolucao: "Combinação simples: C(6,3) = (6 × 5 × 4) / (3 × 2 × 1) = 20."
    },
    {
      id: "F1_08",
      objeto: "O roteador da mesa possui 4 portas numeradas para conectar cabos.",
      enunciado: "De quantas maneiras diferentes podemos conectar 2 cabos distintos (um azul e um amarelo) nas 4 portas disponíveis do roteador?",
      correta: 12,
      resolucao: "Arranjo simples: 4 opções para o cabo azul × 3 opções para o amarelo = 12."
    },
    {
      id: "F1_09",
      objeto: "Um post-it colado no gabinete traz um desafio sobre códigos binários.",
      enunciado: "Quantas sequências diferentes de 4 dígitos podem ser formadas usando apenas 0 e 1 (podendo repetir)?",
      correta: 16,
      resolucao: "Pelo PFC: 2 × 2 × 2 × 2 = 2^4 = 16 sequências."
    },
    {
      id: "F1_10",
      objeto: "A etiqueta da cadeira giratória tem um código numérico.",
      enunciado: "Quantos números de 2 algarismos distintos podemos formar com os dígitos 1, 2, 3, 4, 5 e 6?",
      correta: 30,
      resolucao: "Pelo PFC: 6 opções para a dezena × 5 para a unidade = 30."
    }
  ],

  // FASE 2: BÁSICO (10 questões - Permutação com repetição, Arranjo e Combinação diretos)
  fase2: [
    {
      id: "F2_01",
      objeto: "O cadeado do armário exige o total de combinações de uma palavra-chave.",
      enunciado: "Quantos anagramas diferentes podem ser formados com todas as letras da palavra DADOS?",
      correta: 60,
      resolucao: "Permutação com repetição (letra D aparece 2 vezes): 5! / 2! = 120 / 2 = 60."
    },
    {
      id: "F2_02",
      objeto: "No painel da porta há um desafio sobre escolha de representantes.",
      enunciado: "Uma turma tem 8 alunos e precisa eleger 1 presidente e 1 vice-presidente. De quantas maneiras diferentes essa chapa pode ser formada?",
      correta: 56,
      resolucao: "Arranjo simples (a ordem importa): A(8,2) = 8 × 7 = 56."
    },
    {
      id: "F2_03",
      objeto: "Dentro do armário há uma pasta com exercícios de revisão.",
      enunciado: "De um grupo de 8 alunos, quantas comissões diferentes de 3 alunos podem ser formadas para organizar a semana acadêmica?",
      correta: 56,
      resolucao: "Combinação simples (a ordem não importa): C(8,3) = (8 × 7 × 6) / 6 = 56."
    },
    {
      id: "F2_04",
      objeto: "Uma estante possui livros idênticos de disciplinas diferentes.",
      enunciado: "De quantas maneiras podemos enfileirar 6 livros na estante, sendo 3 iguais de Cálculo e 3 iguais de Algoritmos?",
      correta: 20,
      resolucao: "Permutação com repetição: 6! / (3! × 3!) = 720 / (6 × 6) = 20."
    },
    {
      id: "F2_05",
      objeto: "O leitor magnético pede o número de pódios possíveis de uma maratona.",
      enunciado: "Dez equipes participaram da maratona de programação. De quantas formas diferentes o pódio (1º, 2º e 3º lugares) pode ser formado?",
      correta: 720,
      resolucao: "Arranjo simples: A(10,3) = 10 × 9 × 8 = 720."
    },
    {
      id: "F2_06",
      objeto: "Um cartão de acesso possui uma palavra embaralhada no verso.",
      enunciado: "Quantos anagramas distintos existem para a palavra SISTEMA?",
      correta: 2520,
      resolucao: "Permutação de 7 letras com a letra S repetida 2 vezes: 7! / 2! = 5040 / 2 = 2520."
    },
    {
      id: "F2_07",
      objeto: "O sistema de reservas da biblioteca pede o cálculo de combinações de salas.",
      enunciado: "A biblioteca possui 7 salas de estudo e você precisa reservar 4 delas para um evento. De quantas formas diferentes pode escolher essas 4 salas?",
      correta: 35,
      resolucao: "Combinação simples: C(7,4) = (7 × 6 × 5) / (3 × 2 × 1) = 35."
    },
    {
      id: "F2_08",
      objeto: "Um teclado numérico está travado com um problema sobre números ímpares.",
      enunciado: "Quantos números de 3 algarismos distintos podemos formar usando apenas os dígitos ímpares (1, 3, 5, 7, 9)?",
      correta: 60,
      resolucao: "Arranjo simples: 5 × 4 × 3 = 60."
    },
    {
      id: "F2_09",
      objeto: "Uma placa na parede mostra uma sequência de luzes coloridas.",
      enunciado: "Um painel tem 5 lâmpadas em linha: 2 vermelhas iguais e 3 verdes iguais. Quantos padrões visuais diferentes podem ser formados?",
      correta: 10,
      resolucao: "Permutação com repetição: 5! / (2! × 3!) = 120 / 12 = 10."
    },
    {
      id: "F2_10",
      objeto: "O visor da porta pede a quantidade de apertos de mão em uma reunião.",
      enunciado: "Em uma sala com 9 professores, todos cumprimentam uns aos outros uma única vez com um aperto de mão. Quantos apertos de mão ocorrem ao todo?",
      correta: 36,
      resolucao: "Combinação simples de 9 pessoas tomadas 2 a 2: C(9,2) = (9 × 8) / 2 = 36."
    }
  ],

  // FASE 3: INTERMEDIÁRIO (10 questões - Problemas com 1 restrição)
  fase3: [
    {
      id: "F3_01",
      objeto: "O notebook exige uma senha alfabética com uma regra de início.",
      enunciado: "Quantos anagramas da palavra COMPUTAR começam obrigatoriamente com a letra C?",
      correta: 5040,
      resolucao: "Fixando a letra C na 1ª posição, permutamos as 7 letras restantes: 7! = 5040."
    },
    {
      id: "F3_02",
      objeto: "O cofre de chaves exibe um enigma sobre senhas pares.",
      enunciado: "Quantos números pares de 3 algarismos distintos podemos formar com os dígitos 1, 2, 3, 4 e 5?",
      correta: 24,
      resolucao: "Para ser par, o último dígito tem 2 opções (2 ou 4). Sobram 4 opções para o 1º e 3 para o 2º: 4 × 3 × 2 = 24."
    },
    {
      id: "F3_03",
      objeto: "Um arquivo na tela pede a formação de uma equipe com restrição.",
      enunciado: "Entre 5 homens e 4 mulheres, de quantas maneiras podemos formar uma comissão de 3 pessoas que tenha exatamente 2 mulheres e 1 homem?",
      correta: 30,
      resolucao: "C(4,2) × C(5,1) = 6 × 5 = 30."
    },
    {
      id: "F3_04",
      objeto: "Uma foto da turma na parede traz uma pergunta sobre posicionamento.",
      enunciado: "Cinco amigos vão tirar uma foto lado a lado, mas Lucas e Pedro fazem questão de ficar sempre juntos. De quantas maneiras eles podem se posicionar?",
      correta: 48,
      resolucao: "Bloco (Lucas+Pedro) conta como 1 elemento: 4! = 24. Como podem trocar entre si (2!): 24 × 2 = 48."
    },
    {
      id: "F3_05",
      objeto: "O sistema de senhas bloqueia vogais no final do código.",
      enunciado: "Quantos anagramas da palavra TECLADO terminam com uma consoante? (Nota: todas as 7 letras são distintas).",
      correta: 2880,
      resolucao: "Consoantes: T, C, L, D (4 opções para o final). Restam 6 letras para permutar: 6! × 4 = 720 × 4 = 2880."
    },
    {
      id: "F3_06",
      objeto: "O cofre exige o cálculo de senhas maiores que um valor limite.",
      enunciado: "Quantos números de 3 algarismos distintos maiores que 300 podemos formar usando apenas os dígitos 1, 2, 3, 4 e 5?",
      correta: 36,
      resolucao: "O 1º dígito pode ser 3, 4 ou 5 (3 opções). Depois sobram 4 e 3 opções: 3 × 4 × 3 = 36."
    },
    {
      id: "F3_07",
      objeto: "Uma planilha de monitoria mostra os horários disponíveis.",
      enunciado: "De um grupo de 7 alunos, precisamos escolher 4 para um projeto, mas o aluno Carlos já está garantido na equipe. De quantas formas podemos completar o grupo?",
      correta: 20,
      resolucao: "Como Carlos já está dentro, escolhemos 3 entre os 6 restantes: C(6,3) = (6 × 5 × 4) / 6 = 20."
    },
    {
      id: "F3_08",
      objeto: "O terminal pede a contagem de palavras com letras fixas nas pontas.",
      enunciado: "Quantos anagramas da palavra LOGICA começam com vogal e terminam com consoante?",
      correta: 216,
      resolucao: "3 vogais (O, I, A) para o início × 3 consoantes (L, G, C) para o fim × 4! para o meio = 3 × 3 × 24 = 216."
    },
    {
      id: "F3_09",
      objeto: "Um aviso na mesa fala sobre divisão de tarefas no laboratório.",
      enunciado: "Em uma sala com 6 alunos, queremos escolher 3 para apresentar o trabalho, mas Ana e Bia não podem ficar juntas no grupo. De quantas formas isso é possível?",
      correta: 16,
      resolucao: "Total de grupos C(6,3) = 20. Grupos com Ana e Bia juntas: C(4,1) = 4. Logo: 20 - 4 = 16."
    },
    {
      id: "F3_10",
      objeto: "O visor do cofre pergunta sobre múltiplos de 5.",
      enunciado: "Quantos números de 4 algarismos distintos divisíveis por 5 podemos formar com os dígitos 1, 2, 3, 4 e 5?",
      correta: 24,
      resolucao: "Para ser divisível por 5, deve terminar em 5 (1 opção). Restam 4 × 3 × 2 = 24."
    }
  ],

  // FASE 4: AVANÇADO (10 questões - Integração de conceitos / dois passos)
  fase4: [
    {
      id: "F4_01",
      objeto: "O Arquivo A exige que você escolha e depois ordene uma equipe.",
      enunciado: "Entre 6 alunos, você deve escolher 3 para formar uma equipe e, em seguida, definir quem será o líder, o relator e o apresentador. De quantas formas isso pode ser feito?",
      correta: 120,
      resolucao: "Escolher 3: C(6,3) = 20. Ordenar os 3 cargos: 3! = 6. Total: 20 × 6 = 120 (ou A(6,3) = 120)."
    },
    {
      id: "F4_02",
      objeto: "O Terminal Central apresenta um problema de comissão mista.",
      enunciado: "Um departamento tem 5 professores de Matemática e 4 de Computação. De quantas maneiras podemos formar uma banca de 4 professores com pelo menos 1 de Computação?",
      correta: 121,
      resolucao: "Total sem restrição: C(9,4) = 126. Bancas só de Matemática: C(5,4) = 5. Logo: 126 - 5 = 121."
    },
    {
      id: "F4_03",
      objeto: "O Cofre de Documentos pede a contagem de senhas alfanuméricas.",
      enunciado: "Uma senha deve ter 2 vogais distintas seguidas de 3 algarismos distintos (de 0 a 9). Quantas senhas diferentes existem?",
      correta: 14400,
      resolucao: "Vogais: 5 × 4 = 20. Algarismos: 10 × 9 × 8 = 720. Total: 20 × 720 = 14400."
    },
    {
      id: "F4_04",
      objeto: "Um cronograma de provas exige organização sem matérias seguidas.",
      enunciado: "De quantas maneiras podemos organizar 4 provas de Exatas e 3 de Humanas em uma semana (7 dias), de modo que as 3 de Humanas fiquem em dias consecutivos?",
      correta: 720,
      resolucao: "O bloco de Humanas + 4 de Exatas = 5 elementos (5! = 120). Permutação interna de Humanas (3! = 6). Total: 120 × 6 = 720."
    },
    {
      id: "F4_05",
      objeto: "O sistema acadêmico calcula combinações de duplas de laboratório.",
      enunciado: "Há 6 alunos no laboratório e eles serão divididos em 3 duplas para usar 3 computadores idênticos. De quantas maneiras diferentes essa divisão em 3 duplas pode ser feita?",
      correta: 15,
      resolucao: "[C(6,2) × C(4,2) × C(2,2)] / 3! = (15 × 6 × 1) / 6 = 15."
    },
    {
      id: "F4_06",
      objeto: "Uma gaveta trancada contém senhas formadas a partir de subconjuntos.",
      enunciado: "Quantas palavras de 4 letras distintas podemos formar escolhendo 2 vogais entre (A, E, I) e 2 consoantes entre (B, C, D, F), podendo embaralhar todas as 4 letras?",
      correta: 432,
      resolucao: "Escolher vogais: C(3,2) = 3. Escolher consoantes: C(4,2) = 6. Embaralhar as 4 letras: 4! = 24. Total: 3 × 6 × 24 = 432."
    },
    {
      id: "F4_07",
      objeto: "O terminal pede a quantidade de anagramas com vogais separadas.",
      enunciado: "Quantos anagramas da palavra LIVRO têm as duas vogais (I e O) separadas (não adjacentes)?",
      correta: 72,
      resolucao: "Total de anagramas: 5! = 120. Com vogais juntas: 4! × 2! = 48. Separadas: 120 - 48 = 72."
    },
    {
      id: "F4_08",
      objeto: "Um formulário da secretaria exige distribuição de bolsas de estudo.",
      enunciado: "Existem 3 bolsas de estudo diferentes (Iniciação Científica, Monitoria e Extensão) para serem distribuídas entre 7 alunos, sendo no máximo 1 bolsa por aluno. De quantas formas isso pode ser feito?",
      correta: 210,
      resolucao: "Arranjo simples: 7 × 6 × 5 = 210."
    },
    {
      id: "F4_09",
      objeto: "O sistema de arquivos verifica códigos com dígitos repetidos e distintos.",
      enunciado: "Quantos números de 3 algarismos têm pelo menos dois algarismos iguais? (Considere números de 100 a 999).",
      correta: 252,
      resolucao: "Total de números de 3 algarismos: 9 × 10 × 10 = 900. Com todos distintos: 9 × 9 × 8 = 648. Logo: 900 - 648 = 252."
    },
    {
      id: "F4_10",
      objeto: "A última gaveta exige o cálculo de triângulos em um diagrama de rede.",
      enunciado: "Em um esquema de rede há 8 servidores posicionados em círculo (nenhum trio alinhado). Quantos triângulos diferentes podem ser formados ligando 3 desses servidores?",
      correta: 56,
      resolucao: "Combinação simples: C(8,3) = (8 × 7 × 6) / 6 = 56."
    }
  ],

  // FASE 5: DIFÍCIL (10 questões - Estilo ENEM / Vestibulares com múltiplas restrições)
  fase5: [
    {
      id: "F5_01",
      objeto: "Trava Superior Esquerda: exige o cálculo de anagramas com restrição dupla.",
      enunciado: "Quantos anagramas da palavra ALGORITMO começam por vogal e terminam por consoante? (Atenção à letra O repetida!).",
      correta: 50400,
      resolucao: "A palavra tem 3 vogais distintas para a primeira posição e 5 consoantes para a última. Se começar com A ou I, o O continua repetido entre as 7 letras do meio: 2 × 5 × (7! ÷ 2!) = 25.200. Se começar com O, as 7 letras restantes são distintas: 1 × 5 × 7! = 25.200. Somando os casos: 25.200 + 25.200 = 50.400."
    },
    {
      id: "F5_02",
      objeto: "Trava Superior Direita: bloqueio por formação de comissões excludentes.",
      enunciado: "Uma equipe de 5 pessoas será formada a partir de 6 analistas e 5 programadores. Sabendo que deve haver pelo menos 2 analistas e pelo menos 2 programadores, quantas equipes diferentes podem ser formadas?",
      correta: 350,
      resolucao: "Caso 1 (3 analistas e 2 programadores): C(6,3) × C(5,2) = 20 × 10 = 200. Caso 2 (2 analistas e 3 programadores): C(6,2) × C(5,3) = 15 × 10 = 150. Total: 200 + 150 = 350."
    },
    {
      id: "F5_03",
      objeto: "Painel Biométrico: exige a contagem de soluções inteiras não negativas.",
      enunciado: "Você precisa distribuir 7 créditos extras idênticos entre 3 projetos de alunos (A, B e C), podendo algum projeto não receber nenhum crédito. De quantas formas essa distribuição pode ser feita?",
      correta: 36,
      resolucao: "Combinação com repetição (ou traços e bolas: x + y + z = 7): C(7 + 3 - 1, 3 - 1) = C(9,2) = (9 × 8) / 2 = 36."
    },
    {
      id: "F5_04",
      objeto: "Fechadura Mestre: código com algarismos em ordem estritamente crescente.",
      enunciado: "Quantas senhas de 4 algarismos podemos formar escolhendo dígitos de 1 a 9 de modo que os algarismos apareçam em ordem estritamente crescente da esquerda para a direita (ex: 1358)?",
      correta: 126,
      resolucao: "Para cada subconjunto de 4 dígitos distintos escolhidos entre 9, existe apenas 1 ordem crescente possível: C(9,4) = (9 × 8 × 7 × 6) / 24 = 126."
    },
    {
      id: "F5_05",
      objeto: "Circuito Auxiliar 01: problema clássico de fila com duas restrições.",
      enunciado: "Seis alunos (A, B, C, D, E, F) vão entrar em fila no laboratório. De quantas maneiras eles podem formar a fila se A deve ficar antes de B (não necessariamente juntos)?",
      correta: 360,
      resolucao: "Por simetria, em metade das permutações A está antes de B, e na outra metade B está antes de A: 6! / 2 = 720 / 2 = 360."
    },
    {
      id: "F5_06",
      objeto: "Circuito Auxiliar 02: alocação em veículos com capacidade limitada.",
      enunciado: "Sete alunos vão viajar para um congresso em dois carros: um carro leva 4 pessoas e o outro leva 3 pessoas. De quantas maneiras diferentes podemos dividir os 7 alunos entre os dois carros?",
      correta: 35,
      resolucao: "Escolhendo os 4 alunos do primeiro carro, os outros 3 ficam automaticamente no segundo: C(7,4) = 35."
    },
    {
      id: "F5_07",
      objeto: "Circuito Auxiliar 03: senha bancária do laboratório com restrição de repetição.",
      enunciado: "Quantos números pares de 4 algarismos distintos podemos formar com os dígitos 0, 1, 2, 3, 4 e 5? (Atenção: o número não pode começar com 0).",
      correta: 156,
      resolucao: "Termina em 0 (1 opção): 5 × 4 × 3 = 60. Termina em 2 ou 4 (2 opções): o 1º dígito não pode ser 0 (4 opções), depois 4 e 3 opções -> 4 × 4 × 3 × 2 = 96. Total: 60 + 96 = 156."
    },
    {
      id: "F5_08",
      objeto: "Circuito Auxiliar 04: anagramas mantendo a ordem relativa das vogais.",
      enunciado: "Quantos anagramas da palavra FACULDADE mantêm todas as vogais (A, U, A, E) exatamente nessa mesma ordem relativa em que aparecem na palavra?",
      correta: 7560,
      resolucao: "Sem restrição, há 9! ÷ (2! × 2!) = 90.720 anagramas, porque A e D se repetem. Entre as 4 vogais, há 4! ÷ 2! = 12 ordens possíveis (os dois As são iguais). Só uma mantém a ordem relativa pedida; então 90.720 ÷ 12 = 7.560."
    },
    {
      id: "F5_09",
      objeto: "Circuito Auxiliar 05: montagem de prova com questões por tema.",
      enunciado: "Um professor tem 4 questões de PFC, 3 de Permutação e 3 de Combinação. Ele vai montar uma prova com 4 questões contendo pelo menos 1 questão de cada tema. De quantas formas pode escolher as questões?",
      correta: 126,
      resolucao: "As distribuições possíveis são (2,1,1), (1,2,1) e (1,1,2). Caso (2 PFC, 1 Perm, 1 Comb): C(4,2)×C(3,1)×C(3,1) = 6×3×3 = 54. Caso (1,2,1): 4×3×3 = 36. Caso (1,1,2): 4×3×3 = 36. Total: 54 + 36 + 36 = 126."
    },
    {
      id: "F5_10",
      objeto: "Circuito Final: problema de permutação caótica (desarranjo).",
      enunciado: "Quatro alunos deixaram suas mochilas iguais na entrada do laboratório. Na saída, cada um pega uma mochila ao acaso. De quantas maneiras NENHUM dos quatro alunos pega a própria mochila?",
      correta: 9,
      resolucao: "Permutação caótica de 4 elementos (D4): D4 = 4! × (1 - 1/1! + 1/2! - 1/3! + 1/4!) = 24 × (1/2 - 1/6 + 1/24) = 12 - 4 + 1 = 9."
    }
  ]
};