import { Question } from '../types';

export const questionsEscrevente1: Question[] = [
  {
    id: 1,
    code: 'VUNESP-2025-TJSP-ESC-01',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'windows',
    subtopic: 'Explorador de Arquivos e Pesquisa com Curingas',
    enunciado:
      'Um usuário abriu uma pasta local em seu computador, por meio do Explorador de Arquivos do MS-Windows 11, ambos na configuração padrão, e nela estavam somente os seguintes arquivos vazios: normas_sindicato.txt, busca_indicios.txt, indicativo_correto.txt, Introducao.txt e processo_inicial.txt. Em seguida, usou a barra de pesquisa do Explorador de Arquivos na mesma pasta para pesquisar pelo nome dos arquivos com o seguinte padrão de pesquisa: ind*\n\nQuanto aos arquivos retornados como resultado dessa pesquisa, é correto afirmar que',
    visual: {
      type: 'folder-tree',
      caption: 'Conteúdo da pasta local no Explorador de Arquivos (Windows 11)',
      root: 'C:\\Processos\\Pesquisa',
      items: [
        { name: 'normas_sindicato.txt', kind: 'file', depth: 1 },
        { name: 'busca_indicios.txt', kind: 'file', depth: 1 },
        { name: 'indicativo_correto.txt', kind: 'file', depth: 1 },
        { name: 'Introducao.txt', kind: 'file', depth: 1 },
        { name: 'processo_inicial.txt', kind: 'file', depth: 1 },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'apareceram os arquivos busca_indicios.txt e indicativo_correto.txt, apenas.',
        comment:
          'CORRETA. Na barra de pesquisa do Explorador de Arquivos do Windows 11, caracteres como sublinhado ("_") atuam como separadores de palavras (tokens). O padrão "ind*" busca palavras que comecem com "ind". Assim, retorna "busca_indicios.txt" (a palavra "indicios" inicia com "ind") e "indicativo_correto.txt" ("indicativo" inicia com "ind"). Já em "normas_sindicato.txt", a sequência "ind" aparece no meio da palavra "sindicato", não no início.',
      },
      {
        letter: 'B',
        text: 'apareceram os arquivos normas_sindicato.txt, busca_indicios.txt, indicativo_correto.txt, Introducao.txt e processo_inicial.txt.',
        comment:
          'INCORRETA. "Introducao.txt" e "processo_inicial.txt" sequer possuem a sequência "ind", e "normas_sindicato.txt" contém "ind" no meio da palavra "sindicato", o que não casa com a busca por prefixo "ind*".',
      },
      {
        letter: 'C',
        text: 'apareceu o arquivo indicativo_correto.txt, apenas.',
        comment:
          'INCORRETA. Esta é a pegadinha clássica: o candidato imagina que "ind*" só avalia o início absoluto do nome do arquivo. Contudo, o indexador de busca do Windows trata o sublinhado ("_") como delimitador de palavra, encontrando também "busca_indicios.txt".',
      },
      {
        letter: 'D',
        text: 'apareceram os arquivos normas_sindicato.txt, busca_indicios.txt e indicativo_correto.txt, apenas.',
        comment:
          'INCORRETA. Para encontrar "normas_sindicato.txt" (onde "ind" está no interior da palavra "sindicato"), seria necessário usar asterisco antes e depois: "*ind*". Com "ind*", exige-se início de palavra.',
      },
      {
        letter: 'E',
        text: 'nenhum arquivo coincide com o padrão de pesquisa.',
        comment:
          'INCORRETA. O caractere curinga asterisco (*) substitui zero ou mais caracteres na busca do Windows, portanto há correspondência válida com dois arquivos da pasta.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Na pesquisa do Windows, "_" separa palavras! Por isso, "ind*" encontra tanto "indicativo_correto" quanto "busca_indicios", mas NÃO encontra "sindicato" (que precisaria de "*ind*").',
  },
  {
    id: 2,
    code: 'VUNESP-2025-TJSP-ESC-02',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'word',
    subtopic: 'Formatação de Fonte (Negrito, Itálico e Sublinhado)',
    enunciado:
      'Um escrevente criou um novo documento vazio por meio do MS-Word 365, em sua configuração padrão, e executou as ações a seguir, nesta ordem:\n1. Pressionou o botão sublinhado.\n2. Digitou a palavra TRIBUNAL.\n3. Pressionou a barra de espaços.\n4. Digitou a palavra DE.\n5. Pressionou o botão negrito.\n6. Pressionou a barra de espaços.\n7. Pressionou o botão itálico.\n8. Digitou a palavra JUSTIÇA.\n9. Pressionou o botão negrito.\n10. Pressionou a barra de espaços.\n11. Digitou a palavra DO.\n12. Pressionou a barra de espaços.\n13. Pressionou o botão sublinhado.\n14. Pressionou o botão itálico.\n15. Digitou a palavra ESTADO.\n16. Selecionou todo o parágrafo.\n17. Pressionou o botão sublinhado.\n\nApós todas as ações descritas, os números de palavras com formatação negrito, formatação itálico e formatação sublinhado são, correta e respectivamente,',
    options: [
      {
        letter: 'A',
        text: '1, 2 e 0.',
        comment:
          'INCORRETA. Embora Negrito (1: JUSTIÇA) e Itálico (2: JUSTIÇA e DO) estejam corretos, no passo 16 o parágrafo selecionado tem formatação mista de sublinhado (4 palavras sublinhadas e "ESTADO" sem sublinhado). No MS-Word, ao clicar em Sublinhado com seleção mista, o primeiro clique aplica sublinhado em TODO o trecho (5 palavras), e não o remove.',
      },
      {
        letter: 'B',
        text: '2, 3 e 0.',
        comment:
          'INCORRETA. Apenas a palavra JUSTIÇA recebeu negrito (ativado no passo 5 e desativado no passo 9). Apenas JUSTIÇA e DO receberam itálico (ativado no passo 7 e desativado no passo 14). E o sublinhado ficou ativo nas 5 palavras.',
      },
      {
        letter: 'C',
        text: '2, 2 e 5.',
        comment:
          'INCORRETA. A contagem de negrito está errada: o botão negrito é ativado no passo 5 (antes de JUSTIÇA) e desativado no passo 9 (antes de DO). Assim, apenas 1 palavra está em negrito.',
      },
      {
        letter: 'D',
        text: '2, 1 e 5.',
        comment:
          'INCORRETA. Inverteu as quantidades de negrito e itálico: são 1 palavra em negrito (JUSTIÇA) e 2 em itálico (JUSTIÇA e DO).',
      },
      {
        letter: 'E',
        text: '1, 2 e 5.',
        comment:
          'CORRETA. Rastreando passo a passo: TRIBUNAL [S], DE [S], JUSTIÇA [N, I, S], DO [I, S], ESTADO [sem formatação]. Ao selecionar todo o parágrafo (4 palavras com S e 1 sem S = estado misto), o botão Sublinhado fica desmarcado; ao pressioná-lo no passo 17, todas as 5 palavras ficam sublinhadas. Total: Negrito = 1 (JUSTIÇA); Itálico = 2 (JUSTIÇA, DO); Sublinhado = 5 (todas).',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Regra de ouro no MS-Word: quando você seleciona um trecho com formatação MISTA (parte com sublinhado/negrito e parte sem), o botão aparece desmarcado e o 1º clique APLICA a formatação em tudo!',
  },
  {
    id: 3,
    code: 'VUNESP-2025-TJSP-ESC-03',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'word',
    subtopic: 'Marcadores e Listas Numeradas',
    enunciado:
      'Um usuário do MS-Word 365, em sua configuração padrão, recebeu um documento de texto contendo uma lista numerada de 1 a 5. No entanto, essa lista deveria ser numerada a partir do número 20. Para alterar a lista numerada conforme a necessidade, o usuário deve',
    options: [
      {
        letter: 'A',
        text: 'remover toda a lista item por item e iniciar uma nova lista escolhendo o botão Lista personalizada do grupo Lista da guia Inserir.',
        comment:
          'INCORRETA. Não é necessário apagar a lista, nem existe o grupo "Lista" na guia "Inserir" (os comandos de numeração ficam na guia Página Inicial, grupo Parágrafo).',
      },
      {
        letter: 'B',
        text: 'clicar com o botão primário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção "Valor de Numeração...", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.',
        comment:
          'INCORRETA. O botão primário (esquerdo) apenas seleciona a numeração e não abre o menu de contexto; além disso, o nome exato do comando no Word é "Definir Valor de Numeração...".',
      },
      {
        letter: 'C',
        text: 'clicar com o botão secundário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção "Iniciar Numeração em...", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.',
        comment:
          'INCORRETA. Alterar o valor no item 5 afetaria apenas a partir do item 5 (deixando 1 a 4 intactos), e o nome correto do recurso no menu de contexto é "Definir Valor de Numeração...".',
      },
      {
        letter: 'D',
        text: 'clicar com o botão primário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção "Iniciar Numeração em...", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.',
        comment:
          'INCORRETA. Combina três erros: botão primário (em vez de secundário), número 5 (em vez do 1) e nome de opção inexistente ("Iniciar Numeração em...").',
      },
      {
        letter: 'E',
        text: 'clicar com o botão secundário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção "Definir Valor de Numeração...", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.',
        comment:
          'CORRETA. Ao clicar com o botão secundário (direito) diretamente sobre o primeiro número (1) da lista no Word 365, abre-se o menu de contexto contendo a opção exata "Definir Valor de Numeração...", que permite escolher "Iniciar nova lista" e definir o valor inicial como 20, renumerando automaticamente todos os itens subsequentes.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Menu de contexto (botão direito) sobre o 1º número da lista no Word → "Definir Valor de Numeração...". A VUNESP cobra o nome literal da opção e distingue botão primário (esquerdo) de secundário (direito).',
  },
  {
    id: 4,
    code: 'VUNESP-2025-TJSP-ESC-04',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Funções SE, MAIOR e MENOR',
    enunciado:
      'A planilha a seguir foi elaborada por meio do MS-Excel 365, em sua configuração padrão:\n\nAssinale a alternativa que apresenta corretamente o valor retornado pela fórmula =SE(MAIOR(A2:C3;2)<5;MENOR(A1:B3;3)+B2;MENOR(A1:B3;3)+B1) após esta ser inserida na célula A4.',
    visual: {
      type: 'excel',
      caption: 'Planilha MS-Excel 365',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [1, 2, 4] },
        { rowNumber: 2, cells: [3, 1, 2] },
        { rowNumber: 3, cells: [5, 3, 6] },
        { rowNumber: 4, cells: ['=SE(...)', '', ''] },
      ],
      highlightCell: 'A4',
    },
    options: [
      {
        letter: 'A',
        text: '1',
        comment:
          'INCORRETA. 1 é apenas o menor valor (1º menor) do intervalo A1:B3 ou o valor isolado de B2, não o resultado da fórmula inteira.',
      },
      {
        letter: 'B',
        text: '4',
        comment:
          'CORRETA. Passo 1: intervalo A2:C3 = {3; 1; 2; 5; 3; 6}. Em ordem decrescente: 6 (1º), 5 (2º), 3, 3, 2, 1. Logo MAIOR(A2:C3;2) = 5. Passo 2: teste lógico 5 < 5 é FALSO (5 é igual a 5, não menor!). Passo 3: executa-se o 3º argumento (FALSO): MENOR(A1:B3;3) + B1. O intervalo A1:B3 = {1; 2; 3; 1; 5; 3} em ordem crescente é {1; 1; 2; 3; 3; 5} — lembre que valores repetidos contam posições! Assim, o 3º menor é 2. Somando B1 (2), temos 2 + 2 = 4.',
      },
      {
        letter: 'C',
        text: '5',
        comment:
          'INCORRETA. Ocorreu um erro clássico: desconsiderar valores repetidos no MENOR(A1:B3;3). Se o aluno ignorasse a repetição do 1, acharia que o 3º menor é 3 e faria 3 + 2 = 5. No Excel, repetições SEMPRE ocupam posição na ordenação!',
      },
      {
        letter: 'D',
        text: '3',
        comment:
          'INCORRETA. Esse seria o resultado do ramo VERDADEIRO (MENOR(A1:B3;3) + B2 = 2 + 1 = 3), caso o candidato tivesse considerado equivocadamente que 5 < 5 é verdadeiro.',
      },
      {
        letter: 'E',
        text: '2',
        comment:
          'INCORRETA. 2 corresponde apenas ao valor de MENOR(A1:B3;3), esquecendo-se de somar a célula B1 (+2).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Nas funções MAIOR e MENOR do Excel, valores repetidos CONTAM posição! Ex.: em {1, 1, 2, 3}, o 1º menor é 1, o 2º menor é 1 e o 3º menor é 2. E atenção ao sinal "<" vs "<="!',
  },
  {
    id: 5,
    code: 'VUNESP-2025-TJSP-ESC-05',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Função PROCV e Referência Mista ($)',
    enunciado:
      'Um escrevente preparou a seguinte planilha por meio do MS-Excel 365, em sua configuração padrão, para auxiliar na gestão de processos e suas respectivas situações. Após preencher as colunas A, B e C, digitou a palavra Descrição na célula D6, inseriu uma fórmula na célula D7 e, arrastando a alça de preenchimento de D7 até D9, terminou a planilha.\n\nAssinale a alternativa que apresenta corretamente a fórmula inserida em D7 que atende ao enunciado e aos valores da planilha.',
    visual: {
      type: 'excel',
      caption: 'Planilha de Gestão de Processos — MS-Excel 365',
      columns: ['A', 'B', 'C', 'D'],
      rows: [
        { rowNumber: 1, cells: ['Cód.', 'Situação', '', ''] },
        { rowNumber: 2, cells: [10, 'Em análise', '', ''] },
        { rowNumber: 3, cells: [20, 'Sentenciado', '', ''] },
        { rowNumber: 4, cells: [30, 'Arquivado', '', ''] },
        { rowNumber: 5, cells: ['', '', '', ''] },
        { rowNumber: 6, cells: ['Processo', 'Vara', 'Cód.', 'Descrição'] },
        { rowNumber: 7, cells: ['001/25', '1ª Cível', 20, 'Sentenciado'] },
        { rowNumber: 8, cells: ['002/25', '2ª Cível', 10, 'Em análise'] },
        { rowNumber: 9, cells: ['003/25', '3ª Cível', 30, 'Arquivado'] },
      ],
      highlightCell: 'D7',
    },
    options: [
      {
        letter: 'A',
        text: '=PROCV(A$2:B$4;C7;2)',
        comment:
          'INCORRETA. Inverteu a ordem dos dois primeiros argumentos do PROCV. O 1º argumento deve ser o valor procurado (C7) e o 2º argumento a matriz_tabela (A$2:B$4).',
      },
      {
        letter: 'B',
        text: '=PROCV(C7;A$2:B$4;2)',
        comment:
          'CORRETA. A sintaxe é =PROCV(valor_procurado; matriz_tabela; núm_índice_coluna; [procurar_intervalo]). Em D7, procura-se o código em C7 na 1ª coluna da tabela A$2:B$4 (com "$" travando as linhas 2 e 4 para que não se desloquem ao arrastar até D9) e retorna a coluna 2 ("Descrição"). Como os códigos (10, 20, 30) estão em ordem crescente, omitir o 4º argumento funciona perfeitamente.',
      },
      {
        letter: 'C',
        text: '=PROCV(C7;A2:B4;2)',
        comment:
          'INCORRETA. Sem o cifrão ($) travando as linhas 2 e 4, ao arrastar a alça de preenchimento de D7 para D8 e D9, a matriz mudaria para A3:B5 e A4:B6, deixando de encontrar o código 10 na linha 8 (geraria erro #N/D)!',
      },
      {
        letter: 'D',
        text: '=PROCV(C7;A$2:B$4;1)',
        comment:
          'INCORRETA. O índice de coluna 1 retornaria o próprio código numérico (20, 10, 30) em vez da descrição textual, que está na 2ª coluna da matriz.',
      },
      {
        letter: 'E',
        text: '=PROCH(C7;A$2:B$4;2)',
        comment:
          'INCORRETA. PROCH faz busca horizontal (na primeira linha da tabela). Como a tabela de situações está disposta verticalmente em colunas, a função correta é PROCV.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Sintaxe da VUNESP para PROCV: =PROCV(o_que_procuro; onde_procuro; qual_coluna_retorno). Sempre que o enunciado falar em "arrastar a alça de preenchimento", verifique o cifrão ($) travando a matriz!',
  },
  {
    id: 6,
    code: 'VUNESP-2025-TJSP-ESC-06',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'email',
    subtopic: 'Campos Para, Cc, Cco e Responder a Todos',
    enunciado:
      'Observe a descrição do seguinte e-mail, denominado e-mail 1:\n\nO usuário B, ao receber o e-mail 1, clicou em Responder a Todos e enviou a resposta, que se tornou o e-mail 2. Todos os usuários que receberam o e-mail 2 clicaram em Responder a Todos e enviaram uma resposta.\n\nConsiderando que todos os e-mails, desde o e-mail 1, foram enviados e recebidos com sucesso por meio do Gmail, em sua configuração padrão, assinale a alternativa que apresenta corretamente a quantidade de e-mails recebidos, respectivamente, pelos usuários A, B, C e D.',
    visual: {
      type: 'email-header',
      caption: 'E-mail 1 (Gmail — configuração padrão)',
      from: 'A',
      to: 'B',
      cc: 'C',
      cco: 'D',
      subject: 'manual',
    },
    options: [
      {
        letter: 'A',
        text: '3, 4, 4 e 4.',
        comment:
          'INCORRETA. Considera erroneamente que D (que estava em Cco no e-mail 1) receberia as respostas seguintes e que os remetentes receberiam cópias dos próprios e-mails enviados.',
      },
      {
        letter: 'B',
        text: '2, 3, 3 e 4.',
        comment:
          'INCORRETA. Erra a contagem de D: como D estava em Cco (Cópia Oculta), nenhum outro destinatário (nem B, nem C) sabe que D recebeu o e-mail 1. Logo, D recebe apenas 1 e-mail.',
      },
      {
        letter: 'C',
        text: '2, 2, 3 e 1.',
        comment:
          'INCORRETA. Subestima a quantidade recebida por B: além do e-mail 1 (de A), B recebe as respostas a todos enviadas tanto por A quanto por C a partir do e-mail 2 (total de 3 e-mails para B).',
      },
      {
        letter: 'D',
        text: '3, 2, 3 e 1.',
        comment:
          'INCORRETA. Inverte A e B. A enviou o e-mail 1 (não recebeu a si mesmo), recebeu o e-mail 2 de B e recebeu a resposta de C (total 2). Já B recebeu o e-mail 1 (de A) e as respostas de A e C (total 3).',
      },
      {
        letter: 'E',
        text: '2, 3, 3 e 1.',
        comment:
          'CORRETA. Vamos contabilizar cada envio:\n• E-mail 1 (De: A → Para: B; Cc: C; Cco: D): recebem B (+1), C (+1), D (+1).\n• E-mail 2 (B clica "Responder a Todos" → Para: A; Cc: C — D está oculto!): recebem A (+1), C (+1).\n• Quem recebeu o E-mail 2? Apenas A e C. Ambos clicam "Responder a Todos":\n  – E-mail 3 (De: A → Para: B; Cc: C): recebem B (+1), C (+1).\n  – E-mail 4 (De: C → Para: B; Cc: A): recebem B (+1), A (+1).\nSoma final de recebidos: A = 2; B = 3; C = 3; D = 1.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Questão clássica de contagem de e-mails da VUNESP! Regra absoluta: (1) Quem envia NÃO conta como recebido; (2) Destinatário em Cco NUNCA entra no "Responder a Todos" de quem recebeu a mensagem.',
  },
  {
    id: 7,
    code: 'VUNESP-2025-TJSP-ESC-07',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'internet',
    subtopic: 'Operadores Avançados de Busca no Google',
    enunciado:
      'Um usuário do buscador www.google.com, em sua configuração padrão, deseja buscar páginas que contenham, simultaneamente, as três palavras seguintes no corpo da página: "segurança", "dados" e "privacidade".\n\nAssinale a alternativa que apresenta corretamente a expressão de busca que deve ser usada no buscador.',
    options: [
      {
        letter: 'A',
        text: 'intext:segurança +dados +privacidade',
        comment:
          'INCORRETA. O operador "intext:" restringe apenas a palavra imediatamente seguinte ("segurança") ao corpo da página. As palavras "dados" e "privacidade" poderiam aparecer apenas no título ou na URL, e o sinal "+" não restringe ao corpo do texto.',
      },
      {
        letter: 'B',
        text: 'allintext:segurança dados privacidade',
        comment:
          'CORRETA. O operador "allintext:" exige que TODAS as palavras listadas após os dois-pontos apareçam simultaneamente no corpo (texto) da página, sem exigir que formem uma frase exata contígua.',
      },
      {
        letter: 'C',
        text: 'intext:segurança * dados * privacidade',
        comment:
          'INCORRETA. O asterisco (*) no Google funciona como coringa para substituir palavras desconhecidas em uma expressão, não como operador lógico "E", e "intext:" não abrange todas as palavras.',
      },
      {
        letter: 'D',
        text: '"segurança dados privacidade"',
        comment:
          'INCORRETA. As aspas duplas pesquisam a frase exata na ordem literal ("segurança dados privacidade"), além de não restringir a ocorrência exclusivamente ao corpo da página (pode retornar no título).',
      },
      {
        letter: 'E',
        text: 'segurança +dados +privacidade',
        comment:
          'INCORRETA. Não utiliza nenhum operador que obrigue os termos a constarem especificamente no corpo da página (eles poderiam aparecer apenas na URL ou no título).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Memorize os pares do Google cobrados pela VUNESP: intext: (1 termo no corpo) vs allintext: (TODOS os termos no corpo); intitle: (1 termo no título) vs allintitle: (TODOS no título).',
  },
  {
    id: 8,
    code: 'VUNESP-2025-TJSP-ESC-08',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'teams',
    subtopic: 'Menções e Notificações no Chat',
    enunciado:
      'Em um chat do MS-Teams, em sua configuração padrão, qual é o formato correto para citar um usuário (fulano) de modo que o Teams envie uma notificação automaticamente a esse usuário?',
    options: [
      {
        letter: 'A',
        text: '!fulano',
        comment:
          'INCORRETA. O ponto de exclamação (!) não é um prefixo de menção de usuários no Microsoft Teams.',
      },
      {
        letter: 'B',
        text: '#fulano#',
        comment:
          'INCORRETA. O uso de cerquilhas (#) antes e depois do nome não aciona menções nem notificações de usuário no Teams.',
      },
      {
        letter: 'C',
        text: '#fulano',
        comment:
          'INCORRETA. A cerquilha (#) é associada a hashtags em redes sociais ou tags em certas plataformas, mas não é o símbolo padrão de menção direta a usuários no Microsoft Teams.',
      },
      {
        letter: 'D',
        text: '@fulano',
        comment:
          'CORRETA. No Microsoft Teams, digitar o símbolo arroba (@) seguido do nome do usuário (ex.: @fulano) — ou @equipe / @canal — cria uma @menção, destacando o nome na mensagem e enviando uma notificação direta no feed de Atividades da pessoa citada.',
      },
      {
        letter: 'E',
        text: '&fulano',
        comment:
          'INCORRETA. O caractere "&" (e comercial) não possui função de menção ou notificação no chat do MS-Teams.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'No MS-Teams, usa-se "@" (arroba) para mencionar pessoas (@nome), canais (@canal) ou equipes (@equipe), gerando alerta imediato no feed de Atividades.',
  },
  {
    id: 9,
    code: 'VUNESP-2025-TJSP-ESC-09',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2025 • Escrevente Técnico Judiciário (Capital / 1ª RAJ)',
    topic: 'onedrive',
    subtopic: 'Arquivos sob Demanda e Disponibilidade Local',
    enunciado:
      'Ao usar o OneDrive com o MS-Windows 11, em sua configuração padrão, um arquivo da nuvem marcado como disponível localmente pode deixar de estar disponível localmente',
    options: [
      {
        letter: 'A',
        text: 'se o servidor da nuvem for desligado acidentalmente.',
        comment:
          'INCORRETA. Um arquivo "disponível localmente" já possui cópia baixada no computador; eventuais indisponibilidades no servidor da nuvem não apagam a cópia local.',
      },
      {
        letter: 'B',
        text: 'se a internet do servidor da nuvem ficar fora do ar por mais de dez minutos.',
        comment:
          'INCORRETA. Não existe regra de remoção automática após dez minutos sem conexão com o servidor; pelo contrário, a cópia local permite acesso offline.',
      },
      {
        letter: 'C',
        text: 'em caso de queda da internet local, o que impede que ele seja atualizado e causa sua exclusão automática.',
        comment:
          'INCORRETA. A queda de internet local jamais provoca exclusão do arquivo; ela apenas pausa a sincronização até que a conexão retorne.',
      },
      {
        letter: 'D',
        text: 'por falta de espaço no dispositivo local, de modo que o arquivo pode ser excluído do dispositivo mesmo sem ação direta do usuário.',
        comment:
          'CORRETA. Com o recurso "Arquivos sob Demanda" e o Sensor de Armazenamento do Windows 11, arquivos com status "Disponível localmente" (círculo branco com borda e check verde) podem ter sua cópia local removida automaticamente pelo sistema para liberar espaço em disco (voltando a ficar "Somente online" com ícone de nuvem azul), sem serem apagados da nuvem. Somente arquivos marcados como "Sempre manter neste dispositivo" (círculo verde sólido) ficam protegidos contra essa liberação automática.',
      },
      {
        letter: 'E',
        text: 'caso o usuário local saia da sessão do Windows, fazendo com que o arquivo seja excluído e só volte a ser sincronizado no próximo login, automaticamente.',
        comment:
          'INCORRETA. Encerrar a sessão (fazer logoff) no Windows não remove arquivos já baixados do OneDrive no disco rígido/SSD.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Diferença vital no OneDrive: "Disponível neste dispositivo" (check verde fundo branco) PODE voltar a ser somente nuvem automaticamente se faltar espaço! Já "Sempre manter neste dispositivo" (check branco fundo verde sólido) permanece sempre no disco.',
  },
  {
    id: 10,
    code: 'VUNESP-2024-TJSP-ESC-REAP-01',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'windows',
    subtopic: 'Atalhos e Lixeira do Windows 11',
    enunciado:
      'Um usuário de um computador com o sistema operacional Windows 11, em sua configuração padrão, criou um atalho para o arquivo dados.docx. Posteriormente, não tendo mais necessidade desse arquivo, deletou-o, acarretando sua colocação na Lixeira do Windows 11. Sobre essa ação, é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'quando o usuário deletou o arquivo, uma janela surgiu na tela, perguntando se ele desejava também deletar o atalho desse arquivo.',
        comment:
          'INCORRETA. O Windows não monitora nem pergunta se o usuário deseja apagar atalhos existentes ao excluir o arquivo original.',
      },
      {
        letter: 'B',
        text: 'o atalho não funcionará mais até o arquivo dados.docx ser restaurado no mesmo local em que foi excluído.',
        comment:
          'CORRETA. Um atalho é apenas um ponteiro (arquivo .lnk) que referencia o caminho original do arquivo. Ao enviar dados.docx para a Lixeira, o destino deixa de existir no local apontado e o atalho fica quebrado — voltando a funcionar se o arquivo for restaurado da Lixeira para seu local original.',
      },
      {
        letter: 'C',
        text: 'quando um arquivo é deletado, o seu atalho é deletado automaticamente.',
        comment:
          'INCORRETA. Apagar o arquivo de destino NÃO apaga seus atalhos (e apagar um atalho tampouco apaga o arquivo original).',
      },
      {
        letter: 'D',
        text: 'o atalho passará a apontar para o arquivo dados.docx na Lixeira do Windows 11.',
        comment:
          'INCORRETA. O atalho não se redireciona para a Lixeira, pois arquivos na Lixeira não podem ser abertos/executados diretamente.',
      },
      {
        letter: 'E',
        text: 'caso o usuário clique no atalho, uma caixa de mensagem será exibida, com o texto "Erro – arquivo não encontrado".',
        comment:
          'INCORRETA. A caixa exibida pelo Windows 11 chama-se "Atalho Ausente" / "Problema com Atalho", informando que o item ao qual o atalho se refere foi alterado ou movido e oferecendo a opção de excluí-lo — e não o texto fictício "Erro – arquivo não encontrado".',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Atalho é independente do arquivo original: (1) Apagar o atalho NÃO apaga o arquivo; (2) Apagar o arquivo NÃO apaga o atalho, mas o atalho deixa de funcionar até o arquivo ser restaurado.',
  },
  {
    id: 11,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-01',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'windows',
    subtopic: 'Área de Transferência do Windows 11',
    enunciado:
      'Assinale a alternativa correta em relação à Área de Transferência do sistema operacional Windows 11.',
    options: [
      {
        letter: 'A',
        text: 'Diferentemente da versão presente no Windows 10, no Windows 11 foram criadas duas Áreas de Transferência: uma para textos (ATText) e outra para imagens (ATFig).',
        comment:
          'INCORRETA. Não existem "ATText" nem "ATFig". O Windows 11 possui uma única Área de Transferência que armazena textos, HTML e imagens.',
      },
      {
        letter: 'B',
        text: 'Fixar um item na Área de Transferência não impede que ele seja removido do seu histórico para dar espaço a novos itens.',
        comment:
          'INCORRETA. É justamente o contrário: a função de FIXAR um item (ícone de alfinete) serve para impedir que ele seja removido quando novos itens entram ou quando o computador é reiniciado.',
      },
      {
        letter: 'C',
        text: 'Para se chegar ao histórico da Área de Transferência, deve-se pressionar a tecla do logotipo Windows + H.',
        comment:
          'INCORRETA. Pegadinha clássica! O atalho para abrir o Histórico da Área de Transferência é Windows + V. Já "Windows + H" aciona a digitação por voz (ditado).',
      },
      {
        letter: 'D',
        text: 'Uma novidade do Windows 11 é a cópia de textos e imagens da Área de Transferência de um computador para outro, transferidos por meio de e-mails.',
        comment:
          'INCORRETA. A sincronização entre dispositivos ocorre via conta Microsoft em nuvem (não por e-mails), e esse recurso já existia desde o Windows 10.',
      },
      {
        letter: 'E',
        text: 'O histórico da Área de Transferência permite fixar itens usados com frequência.',
        comment:
          'CORRETA. Ao ativar o histórico da Área de Transferência (acessado com Win + V), é possível manter múltiplos itens recentes (até 25 itens) e fixar (pin) aqueles usados com frequência para que não se percam ao limpar ou reiniciar.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Decore para o Windows 10/11: Histórico da Área de Transferência = tecla Windows + V (NÃO é Win + H!). Ele permite fixar itens frequentes e sincronizar via conta Microsoft.',
  },
  {
    id: 12,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-02',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'word',
    subtopic: 'Inserção de Objetos e Ordenação de Formas (Avançar/Recuar)',
    enunciado:
      'Um usuário do MS-Word do Microsoft 365, em português e em sua configuração padrão (tendo como base a versão 2016), inseriu, na sequência, os seguintes objetos do tipo forma, todos com preenchimento: retângulo, elipse, triângulo e losango. Cada um desses objetos sobrepõe parcialmente o anteriormente inserido, conforme figura.\n\nCaso o botão Avançar seja pressionado, estando selecionado(a)',
    visual: {
      type: 'word-shapes',
      caption: 'Ordem de empilhamento (do fundo para a frente): 1º Retângulo → 2º Elipse → 3º Triângulo → 4º Losango',
    },
    options: [
      {
        letter: 'A',
        text: 'o triângulo, ele ficará à frente do retângulo e atrás das demais formas.',
        comment:
          'INCORRETA. O triângulo já está na 3ª camada (atrás apenas do losango). Ao pressionar "Avançar" (avançar 1 nível), ele passará para a frente do losango, ficando à frente de TODAS as formas.',
      },
      {
        letter: 'B',
        text: 'a elipse, ela permanecerá à frente do retângulo e atrás das demais formas.',
        comment:
          'INCORRETA. Essa é a posição atual da elipse antes do clique. Ao clicar em "Avançar", ela sobe um nível e ultrapassa o triângulo.',
      },
      {
        letter: 'C',
        text: 'a elipse, ela passará a ficar à frente de todas as demais formas.',
        comment:
          'INCORRETA. O botão "Avançar" move o objeto apenas UM nível para frente (passando à frente do triângulo, mas ainda atrás do losango). Para ir à frente de todas de uma vez, seria necessário "Trazer para a Frente".',
      },
      {
        letter: 'D',
        text: 'o retângulo, ele passará a ficar à frente da elipse e atrás do triângulo e do losango.',
        comment:
          'CORRETA. A ordem inicial do fundo para a frente é: [1] Retângulo, [2] Elipse, [3] Triângulo, [4] Losango. Selecionando o Retângulo [1] e clicando no botão "Avançar" (que avança exatamente 1 posição na pilha), a nova ordem passa a ser: [1] Elipse, [2] Retângulo, [3] Triângulo, [4] Losango — portanto o retângulo fica à frente da elipse e atrás do triângulo e do losango.',
      },
      {
        letter: 'E',
        text: 'o losango, ele passará a ficar atrás de todas as demais formas.',
        comment:
          'INCORRETA. O losango já está no topo; clicar em "Avançar" não altera sua posição (quem envia para trás é "Recuar" ou "Enviar para Trás").',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'No MS-Word (Formatar Forma → Organizar): "Avançar" sobe APENAS 1 camada; "Trazer para a Frente" vai para o topo absoluto. "Recuar" desce 1 camada; "Enviar para Trás" vai para o fundo absoluto.',
  },
  {
    id: 13,
    code: 'VUNESP-2024-TJSP-ESC-REAP-02',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'excel',
    subtopic: 'Funções MAIOR e SOMA',
    enunciado:
      'Foi criada a seguinte planilha no MS-Excel presente no Microsoft-365 (tendo como referência a versão 2016), em português e em sua configuração padrão. Posteriormente, na célula C4, foi inserida a seguinte fórmula:\n\n=MAIOR(A1:C3;8)+SOMA(A2:C2)+1\n\nO resultado produzido em C4 é:',
    visual: {
      type: 'excel',
      caption: 'Planilha MS-Excel 365',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [4, 9, 2] },
        { rowNumber: 2, cells: [7, 5, 8] },
        { rowNumber: 3, cells: [1, 6, 3] },
        { rowNumber: 4, cells: ['', '', '=MAIOR(...)'] },
      ],
      highlightCell: 'C4',
    },
    options: [
      {
        letter: 'A',
        text: '23',
        comment:
          'CORRETA. Passo 1: listar os 9 valores de A1:C3 em ordem DECRESCENTE: 9 (1º), 8 (2º), 7 (3º), 6 (4º), 5 (5º), 4 (6º), 3 (7º), 2 (8º), 1 (9º). Logo, MAIOR(A1:C3;8) = 2. Passo 2: SOMA(A2:C2) = 7 + 5 + 8 = 20. Passo 3: somar tudo: 2 + 20 + 1 = 23.',
      },
      {
        letter: 'B',
        text: '21',
        comment:
          'INCORRETA. Ocorreu um erro comum ao confundir "8º maior" com "8º menor" ou esquecer de somar o +1 no final (20 + 1 = 21).',
      },
      {
        letter: 'C',
        text: '24',
        comment:
          'INCORRETA. Seria obtido se o candidato errasse a contagem decrescente e pegasse o 7º maior (3) em vez do 8º maior (2): 3 + 20 + 1 = 24.',
      },
      {
        letter: 'D',
        text: '22',
        comment:
          'INCORRETA. Seria obtido se o candidato pegasse o 9º maior (1) em vez do 8º maior (2): 1 + 20 + 1 = 22.',
      },
      {
        letter: 'E',
        text: '25',
        comment:
          'INCORRETA. O valor 25 não corresponde ao cálculo correto (4 + 20 + 1 = 25 usaria o 6º maior).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Macete rápido: em uma matriz 3×3 (9 números distintos de 1 a 9), o 8º MAIOR é o 2º MENOR (= 2)! Sempre escreva os valores em ordem decrescente no rascunho da prova.',
  },
  {
    id: 14,
    code: 'VUNESP-2024-TJSP-ESC-REAP-03',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'excel',
    subtopic: 'Funções de Texto (MAIÚSCULA, MINÚSCULA e CONCATENAR)',
    enunciado:
      'No MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016), em português e em sua configuração padrão, uma planilha possui os seguintes valores nas células a seguir:\n\nB2: abC\nC3: ABC\n\nConsidere que as seguintes fórmulas foram inseridas nas células C5, C6 e C7:\nC5: =MAIÚSCULA(B2)\nC6: =MINÚSCULA(C3)\nC7: =CONCATENAR(C5;C6)\n\nAssinale a alternativa que apresenta o resultado produzido em C7.',
    options: [
      {
        letter: 'A',
        text: 'AbCaBC',
        comment:
          'INCORRETA. As funções MAIÚSCULA e MINÚSCULA convertem TODAS as letras da cadeia de caracteres, e não apenas a inicial (essa seria PRI.MAIÚSCULA).',
      },
      {
        letter: 'B',
        text: 'ABcabc',
        comment:
          'INCORRETA. Em C5, "=MAIÚSCULA(B2)" converte todas as letras de "abC" para maiúsculas ("ABC"), não deixando o "c" minúsculo.',
      },
      {
        letter: 'C',
        text: 'ABCabc',
        comment:
          'CORRETA. Passo 1: C5 = MAIÚSCULA("abC") resulta em "ABC". Passo 2: C6 = MINÚSCULA("ABC") resulta em "abc". Passo 3: C7 = CONCATENAR(C5;C6) une os dois textos sem inserir espaço entre eles, resultando exatamente em "ABCabc".',
      },
      {
        letter: 'D',
        text: 'abcabc',
        comment:
          'INCORRETA. Converteu equivocadamente C5 para minúsculas também; C5 utiliza =MAIÚSCULA(B2).',
      },
      {
        letter: 'E',
        text: 'abcABC',
        comment:
          'INCORRETA. Inverteu a ordem dos argumentos em CONCATENAR(C5;C6): primeiro vem C5 ("ABC") e depois C6 ("abc").',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Funções de texto no Excel: MAIÚSCULA() transforma tudo em CAIXA ALTA; MINÚSCULA() tudo em caixa baixa; PRI.MAIÚSCULA() só a 1ª letra de cada palavra; CONCATENAR(A;B) junta exatamente sem espaços extras.',
  },
  {
    id: 15,
    code: 'VUNESP-2024-TJSP-ESC-REAP-04',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'email',
    subtopic: 'Visibilidade dos Campos Para, Cc e Cco',
    enunciado:
      'Uma mensagem de e-mail teve seus destinatários especificados da seguinte maneira:\n\nSuponha que todos os destinatários sejam válidos e não tenham problemas para receber a mensagem, tais como filtros de antispam, caixa postal cheia etc. Com base nessas informações, é correto afirmar que',
    visual: {
      type: 'email-header',
      caption: 'Destinatários da mensagem de e-mail',
      to: 'maria@exemplo.com.br',
      cc: 'joao@exemplo.com.br',
      cco: 'pedro@exemplo.com.br',
    },
    options: [
      {
        letter: 'A',
        text: 'pedro@exemplo.com.br só recebe a mensagem após maria@exemplo.com.br e joao@exemplo.com.br excluí-la de suas caixas postais.',
        comment:
          'INCORRETA. A entrega de e-mails é independente entre os destinatários; todos recebem imediatamente, sem depender da exclusão ou leitura por outros.',
      },
      {
        letter: 'B',
        text: 'pedro@exemplo.com.br recebe a mensagem, mas não consegue visualizar que maria@exemplo.com.br e joao@exemplo.com.br também eram destinatários.',
        comment:
          'INCORRETA. Quem está em Cco (Pedro) CONSEGUE visualizar os destinatários dos campos Para (Maria) e Cc (João). Quem não vê Pedro são Maria e João!',
      },
      {
        letter: 'C',
        text: 'joao@exemplo.com.br recebe a mensagem e consegue visualizar que maria@exemplo.com.br também era um destinatário.',
        comment:
          'CORRETA. Os campos "Para" (Maria) e "Cc" (João) são visíveis a todos os destinatários da mensagem. Assim, João recebe a mensagem e vê Maria no campo "Para" (porém não vê Pedro, que está em Cco).',
      },
      {
        letter: 'D',
        text: 'maria@exemplo.com.br recebe a mensagem e consegue visualizar que pedro@exemplo.com.br também era um destinatário.',
        comment:
          'INCORRETA. Pedro está no campo Cco (Cópia Oculta), portanto seu endereço fica oculto tanto para Maria (Para) quanto para João (Cc).',
      },
      {
        letter: 'E',
        text: 'joao@exemplo.com.br só recebe a mensagem após maria@exemplo.com.br excluí-la de sua caixa postal, mas pedro@exemplo.com.br não precisa excluí-la.',
        comment:
          'INCORRETA. O recebimento em Cc nunca depende da exclusão da mensagem pelo destinatário principal.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Regra de visibilidade: Quem está em Cco VÊ todo mundo que está em Para e Cc, mas NINGUÉM (nem Para, nem Cc, nem outros Cco) vê quem está em Cco!',
  },
  {
    id: 16,
    code: 'VUNESP-2024-TJSP-ESC-REAP-05',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'email',
    subtopic: 'Ações em Mensagens (Encaminhar, Responder, Anexos)',
    enunciado:
      'Quando uma mensagem de e-mail é recebida, os aplicativos de e-mail permitem a execução de diversas ações. Tomando como referência o aplicativo Microsoft Outlook ou a interface web do Gmail, aplicações típicas de correio eletrônico, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Na ação "encaminhar", os anexos incluídos na mensagem original são incluídos automaticamente, por padrão, na nova mensagem.',
        comment:
          'CORRETA. Ao clicar em "Encaminhar" (Forward), tanto o texto original quanto os arquivos anexados são mantidos automaticamente na nova mensagem, cabendo ao usuário preencher os novos destinatários.',
      },
      {
        letter: 'B',
        text: 'Na ação "responder para todos", os anexos incluídos na mensagem original são incluídos automaticamente, por padrão, na nova mensagem.',
        comment:
          'INCORRETA. Nas ações "Responder" e "Responder a todos", os anexos da mensagem original NÃO são reincluídos automaticamente (pois parte-se do princípio de que o remetente original já possui aqueles anexos).',
      },
      {
        letter: 'C',
        text: 'Na ação "encaminhar", o assunto da nova mensagem é preenchido com o prefixo "RE:", por padrão, seguido do assunto da mensagem original.',
        comment:
          'INCORRETA. O prefixo "RE:" (ou "RES:") é usado para RESPONDER. Para encaminhar, os clientes utilizam "ENC:" (português) ou "FWD:" (inglês).',
      },
      {
        letter: 'D',
        text: 'Na ação "marcar como não lido", uma cópia da mensagem original é reenviada de volta ao remetente original, contendo os mesmos anexos.',
        comment:
          'INCORRETA. "Marcar como não lido" altera apenas o status visual de leitura na caixa postal do próprio usuário, sem enviar nada ao remetente.',
      },
      {
        letter: 'E',
        text: 'Na ação "excluir" ou "enviar para lixeira", o remetente da mensagem é marcado como fonte de spam, e novas mensagens do mesmo remetente não podem mais ser recebidas.',
        comment:
          'INCORRETA. Excluir uma mensagem apenas a move para a Lixeira / Itens Excluídos; para bloquear ou denunciar remetentes existem ações distintas ("Denunciar spam" / "Bloquear").',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Tabela-resumo que despenca na VUNESP: RESPONDER / RESPONDER A TODOS = sem anexos originais + prefixo RE:/RES:. ENCAMINHAR = COM anexos originais + prefixo ENC:/FWD:.',
  },
  {
    id: 17,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-03',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'email',
    subtopic: 'Prefixos de Assunto (Fwd:, Enc:, Re:)',
    enunciado:
      'Um e-mail recebido por um usuário de uma empresa possui o seguinte assunto:\n\n"Fwd: Enc: Re: **Cancelamento de contrato processado**"\n\nDe acordo com padrões de preenchimento de aplicativos típicos de correio eletrônico, trata-se de uma mensagem',
    options: [
      {
        letter: 'A',
        text: 'gerada automaticamente por um sistema, que não deve ser respondida diretamente ao endereço do remetente, o que é sinalizado pelo prefixo "Fwd:".',
        comment:
          'INCORRETA. "Fwd:" significa Forward (Encaminhado em inglês), não mensagem automática "no-reply".',
      },
      {
        letter: 'B',
        text: 'que contém pelo menos um arquivo anexo, o que é indicado pela menção a um contrato.',
        comment:
          'INCORRETA. O texto do assunto não indica nem garante a existência de anexos (que são indicados visualmente pelo ícone de clipe de papel).',
      },
      {
        letter: 'C',
        text: 'que contém, no total, três endereços de destinatários nos campos "To:" ("Para:") ou "Cc:".',
        comment:
          'INCORRETA. Os prefixos no campo Assunto representam o histórico de ações (respostas e encaminhamentos), e não a quantidade de destinatários.',
      },
      {
        letter: 'D',
        text: 'que resultou de dois encaminhamentos de uma resposta a um e-mail original.',
        comment:
          'CORRETA. Lendo do assunto original para a esquerda (ordem cronológica): primeiro houve o e-mail original ("**Cancelamento de contrato processado**"), depois uma resposta ("Re:" = Reply/Resposta), seguida de um encaminhamento em português ("Enc:" = Encaminhado) e outro encaminhamento em inglês ("Fwd:" = Forward). Logo, dois encaminhamentos de uma resposta!',
      },
      {
        letter: 'E',
        text: 'classificada como spam pelo servidor de e-mails do destinatário da mensagem, o que é sinalizado pelos asteriscos presentes no assunto.',
        comment:
          'INCORRETA. Asteriscos no assunto são apenas caracteres digitados para destaque visual e não constituem marcação padrão de spam.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Leia prefixos de assunto de dentro para fora (da direita para a esquerda): Re:/Res: = Resposta; Enc:/Fwd: = Encaminhamento.',
  },
  {
    id: 18,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-04',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'email',
    subtopic: 'Anexos Criptografados e Segurança no Webmail (Gmail)',
    enunciado:
      'Um usuário de correio eletrônico recebeu um e-mail em sua conta do Gmail, uma aplicação web típica de correio eletrônico. Esse e-mail apresenta o seguinte aviso:\n\n"Aviso de anexo criptografado – Cuidado com este anexo. Esta mensagem tem 1 anexo criptografado e não é possível verificar a presença de conteúdo malicioso. Não faça o download desse arquivo se você não conhecer o remetente ou não tiver certeza de que este e-mail foi enviado por essa pessoa."\n\nNa prática, isso significa que',
    options: [
      {
        letter: 'A',
        text: 'para que o download do arquivo anexo possa ser realizado, o remetente da mensagem deve prover sua liberação por meio do fornecimento de um código enviado por SMS ao destinatário, fazendo com que o remetente seja consultado antes do download.',
        comment:
          'INCORRETA. O Gmail não solicita liberação via SMS ao remetente para baixar um anexo criptografado.',
      },
      {
        letter: 'B',
        text: 'o conteúdo do arquivo anexo é ininteligível para o Gmail, mas pode ser baixado normalmente pelo usuário que o recebeu por meio da interface web dessa plataforma de correio eletrônico.',
        comment:
          'CORRETA. Como o arquivo está criptografado (por exemplo, um arquivo .zip protegido por senha), o scanner antivírus automático do Gmail não consegue ler seu conteúdo (ele é ininteligível para o servidor). Por precaução, o Gmail exibe o alerta, mas NÃO impede que o usuário faça o download pela interface web se confiar no remetente.',
      },
      {
        letter: 'C',
        text: 'o arquivo anexo contém algum tipo de malware, mas seu tipo exato não pôde ser identificado pelo sistema de segurança do Gmail, devendo-se utilizar um software antivírus para removê-lo.',
        comment:
          'INCORRETA. O aviso não afirma que há malware — diz apenas que NÃO É POSSÍVEL verificar se há conteúdo malicioso porque o anexo está criptografado.',
      },
      {
        letter: 'D',
        text: 'o arquivo anexo não pode ser baixado do Gmail via web, devendo-se usar um software especializado que suporta os protocolos POP ou IMAP.',
        comment:
          'INCORRETA. O download continua disponível normalmente via interface web (navegador), sob responsabilidade do usuário.',
      },
      {
        letter: 'E',
        text: 'o usuário precisa utilizar um aplicativo descompactador para conseguir abrir o arquivo anexo.',
        comment:
          'INCORRETA. Um anexo criptografado não é obrigatoriamente um arquivo compactado (pode ser, por exemplo, um documento PDF ou DOCX protegido por senha).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Criptografia embaralha o conteúdo para quem não tem a chave/senha — inclusive para o antivírus do servidor de e-mail! Por isso o Gmail avisa, mas deixa o usuário decidir baixar.',
  },
  {
    id: 19,
    code: 'VUNESP-2024-TJSP-ESC-REAP-06',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'internet',
    subtopic: 'Anatomia Completa de uma URL',
    enunciado:
      'Analise a seguinte URL (Uniform Resource Locator):\n\nSobre as partes que a compõem, é correto afirmar que',
    visual: {
      type: 'url-box',
      caption: 'Endereço URL apresentado pela banca',
      url: 'https://www.site.com:8080/pasta/arquivo.html?id=123#section1',
    },
    options: [
      {
        letter: 'A',
        text: 'www.site.com é o caminho, e https é o protocolo.',
        comment:
          'INCORRETA. Embora "https" seja de fato o protocolo (esquema), "www.site.com" é o domínio (host/servidor), e não o caminho (que é "/pasta/arquivo.html").',
      },
      {
        letter: 'B',
        text: '8080 é a porta no servidor na qual o navegador deve se conectar, e id=123 é a palavra-passe.',
        comment:
          'INCORRETA. 8080 é realmente a porta de comunicação, mas "id=123" após o "?" é a query string (parâmetro de consulta), e não uma palavra-passe (senha).',
      },
      {
        letter: 'C',
        text: 'section1 é o fragmento, e www.site.com é o nome do domínio.',
        comment:
          'CORRETA. Na anatomia padrão de URL: "https" = esquema/protocolo; "www.site.com" = nome de domínio; ":8080" = porta; "/pasta/arquivo.html" = caminho (path); "?id=123" = query string (parâmetro de consulta); "#section1" = fragmento (âncora para uma seção específica da página).',
      },
      {
        letter: 'D',
        text: 'https é o programa, e /pasta/arquivo.html é o arquivo.',
        comment:
          'INCORRETA. "https" é o protocolo (esquema) de comunicação segura, não um programa; e "/pasta/arquivo.html" representa o caminho completo até o recurso.',
      },
      {
        letter: 'E',
        text: 'id=123 é o parâmetro de consulta, e section1 é o número da sessão solicitada.',
        comment:
          'INCORRETA. "id=123" é mesmo o parâmetro de consulta (query string), porém "#section1" é um fragmento/âncora de navegação interna na página HTML, e não um "número de sessão".',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Anatomia completa da URL que a VUNESP AMA: esquema://domínio:porta/caminho?consulta#fragmento. Memorize os separadores: ":" (porta), "/" (caminho), "?" (query string) e "#" (fragmento).',
  },
  {
    id: 20,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-05',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'internet',
    subtopic: 'Conceitos de URL, Protocolos e Portas',
    enunciado:
      'O URL (Uniform Resource Locator) é o formato para designar um endereço na Internet. Sobre o URL, é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'protocolos como o HTTP e o FTP podem ser utilizados no URL. Já o Telnet e Mailto não são aceitos.',
        comment:
          'INCORRETA. A especificação de URLs (RFC 1738 / RFC 3986) aceita diversos esquemas além de HTTP e FTP, incluindo "mailto:", "telnet:", "file:", "https:", entre outros.',
      },
      {
        letter: 'B',
        text: 'o nome de um arquivo no URL pode ser seguido por um ponto de interrogação e dados no formato ASCII.',
        comment:
          'CORRETA. Após o caminho/nome do arquivo na URL, pode-se inserir o caractere "?" (ponto de interrogação) seguido por uma cadeia de consulta (query string) contendo parâmetros em caracteres ASCII (por exemplo, ?busca=tjsp&pagina=2).',
      },
      {
        letter: 'C',
        text: 'a porta associada por padrão ao protocolo HTTP é a porta número 800.',
        comment:
          'INCORRETA. A porta padrão do protocolo HTTP é a 80 (e do HTTPS é a 443), nunca 800.',
      },
      {
        letter: 'D',
        text: 'um dos campos do URL é o domínio, que é o lugar onde o recurso está situado (o diretório e o nome do arquivo solicitado).',
        comment:
          'INCORRETA. Definição invertida! O diretório e o nome do arquivo correspondem ao CAMINHO (path), e não ao domínio.',
      },
      {
        letter: 'E',
        text: 'um dos campos do URL é o caminho, que é o endereço da máquina que designa o servidor que disponibiliza o documento ou o recurso solicitado.',
        comment:
          'INCORRETA. Novamente invertido! O endereço da máquina/servidor corresponde ao DOMÍNIO (host), e não ao caminho.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Cuidado com inversões da VUNESP: Domínio = servidor/máquina (ex.: www.tjsp.jus.br); Caminho = pastas e arquivo (/noticias/edital.pdf); Query = "?" + parâmetros ASCII. Porta HTTP = 80; HTTPS = 443.',
  },
  {
    id: 21,
    code: 'VUNESP-2024-TJSP-ESC-REAP-07',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'teams',
    subtopic: 'Tipos de Canais e Moderação no MS-Teams',
    enunciado:
      'O Microsoft Teams apresenta os seguintes tipos de canais: padrão, privado e compartilhado. Dentre esses tipos de canais, o recurso conhecido como "Moderação" aplica-se',
    options: [
      {
        letter: 'A',
        text: 'apenas aos canais padrão e privado.',
        comment:
          'INCORRETA. Canais privados não possuem o recurso de moderação de canal (apenas proprietários controlam membros e configurações básicas, mas a moderação de postagens é característica do canal padrão).',
      },
      {
        letter: 'B',
        text: 'aos canais privado e compartilhado.',
        comment:
          'INCORRETA. Nem canais privados nem canais compartilhados oferecem a configuração de "Moderação de canal" da forma prevista para o canal padrão.',
      },
      {
        letter: 'C',
        text: 'ao canal compartilhado.',
        comment:
          'INCORRETA. Canais compartilhados focam na colaboração entre pessoas internas e externas à equipe/organização, mas não utilizam a configuração tradicional de moderação de canal.',
      },
      {
        letter: 'D',
        text: 'ao canal padrão.',
        comment:
          'CORRETA. De acordo com a documentação oficial da Microsoft (cobrada literalmente pela VUNESP), a configuração de Moderação de Canal — que permite escolher moderadores autorizados a iniciar novas postagens e controlar se membros podem responder — aplica-se exclusivamente aos canais do tipo Padrão (com exceção do canal Geral, que possui regras próprias de permissão).',
      },
      {
        letter: 'E',
        text: 'ao canal privado.',
        comment:
          'INCORRETA. Canais privados restringem o acesso a um subconjunto da equipe, mas não dispõem do recurso de Moderação de canal.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Tabela de canais do MS-Teams: Padrão (todos da equipe; tem Moderação), Privado (subconjunto da equipe; cadeado), Compartilhado (pessoas dentro e fora da equipe/organização).',
  },
  {
    id: 22,
    code: 'VUNESP-2024-TJSP-ESC-REAP-08',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'teams',
    subtopic: 'Barra de Ferramentas de Reunião — Ícone Exibição',
    enunciado:
      'A realização de reuniões no Microsoft Teams é feita por meio de uma tela, na qual há diversos ícones em sua barra de ferramentas. Um desses ícones recebe a denominação de "Exibição", para a personalização da forma de exibição dos participantes na reunião. Dentre as opções disponibilizadas por meio do acionamento desse ícone está:',
    options: [
      {
        letter: 'A',
        text: 'Destaque.',
        comment:
          'INCORRETA. "Destaque" (Spotlight) é uma ação aplicada a um participante específico clicando nos três pontos ao lado do nome dele (no painel Pessoas ou no vídeo), e não um modo de layout no menu "Exibição".',
      },
      {
        letter: 'B',
        text: 'Galeria.',
        comment:
          'CORRETA. No ícone "Exibição" da barra de ferramentas de reuniões do MS-Teams, o usuário encontra modos de visualização dos participantes como: Galeria (padrão), Galeria grande, Modo Conferência (Together Mode), Orador, Galeria na parte superior e Tela cheia.',
      },
      {
        letter: 'C',
        text: 'Série.',
        comment:
          'INCORRETA. Não existe modo de exibição chamado "Série" nas reuniões do Microsoft Teams.',
      },
      {
        letter: 'D',
        text: 'Filtro.',
        comment:
          'INCORRETA. Filtros de vídeo e efeitos de tela de fundo ficam nas configurações de Câmera / Efeitos de Vídeo, e não no menu "Exibição".',
      },
      {
        letter: 'E',
        text: 'Oculto.',
        comment:
          'INCORRETA. Não existe um modo chamado "Oculto" no menu Exibição (existe a opção "Ocultar-me" clicando no próprio vídeo, mas não um layout chamado "Oculto").',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Menu "Exibição" na reunião do MS-Teams: Galeria, Galeria grande, Modo Conferência (Together), Orador e Tela cheia.',
  },
  {
    id: 23,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-06',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'teams',
    subtopic: 'Recursos dos Canais Privados no MS-Teams',
    enunciado:
      'Assinale a alternativa que apresenta um recurso existente para canais privados na ferramenta Microsoft Teams.',
    options: [
      {
        letter: 'A',
        text: 'O canal pode ser compartilhado diretamente com outras equipes.',
        comment:
          'INCORRETA. Compartilhar diretamente com outras equipes ou pessoas fora da equipe é característica do canal COMPARTILHADO, não do canal privado.',
      },
      {
        letter: 'B',
        text: 'Bots, conectores e extensões de mensagens.',
        comment:
          'INCORRETA. Conforme a documentação oficial do Teams usada como referência pela VUNESP, bots, conectores e extensões de mensagens são recursos com suporte limitado/ausente em canais privados (estão disponíveis plenamente em canais padrão).',
      },
      {
        letter: 'C',
        text: 'Reuniões agendadas.',
        comment:
          'INCORRETA. Na documentação clássica do MS-Teams cobrada pela VUNESP, canais privados suportam reuniões instantâneas ("Reunir agora"), mas historicamente possuem restrições quanto a reuniões de canal agendadas diretamente no calendário (diferente do canal padrão).',
      },
      {
        letter: 'D',
        text: 'Participantes externos podem participar do canal.',
        comment:
          'INCORRETA. Para participar de um canal privado, a pessoa deve primeiro ser membro (ou convidado) da EQUIPE pai. Colaboração direta com participantes externos à equipe é recurso de canal compartilhado.',
      },
      {
        letter: 'E',
        text: 'A associação ao canal pode ser limitada a um subconjunto da equipe.',
        comment:
          'CORRETA. Essa é a definição exata de canal privado no Microsoft Teams: um espaço focado e restrito dentro de uma equipe, cuja associação é limitada apenas a um subconjunto específico de membros daquela equipe (identificado pelo ícone de cadeado).',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Canal Privado no Teams = ícone de cadeado + associação restrita a um SUBCONJUNTO de membros da própria equipe. E atenção: canal padrão NÃO se converte em privado e vice-versa!',
  },
  {
    id: 24,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-07',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'teams',
    subtopic: 'Configurações — Aparência e Acessibilidade',
    enunciado:
      'Verificando o Microsoft Teams, é possível personalizar o visual exibido para chamadas de vídeo, bem como para os chats. Dessa forma, considerando a opção Aparência e acessibilidade, disponibilizada por meio das Configurações desse aplicativo, é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'uma das opções de temas disponibilizadas é Suave.',
        comment:
          'INCORRETA. Os temas disponíveis no MS-Teams são: "Seguir tema do sistema operacional", "Claro" (ou Padrão), "Escuro" e "Alto contraste" — não existe tema "Suave".',
      },
      {
        letter: 'B',
        text: 'uma das opções disponibilizadas em Aparência e acessibilidade é Privacidade.',
        comment:
          'INCORRETA. "Privacidade" é uma categoria separada na barra lateral das Configurações do Teams, e não uma subopção dentro de "Aparência e acessibilidade".',
      },
      {
        letter: 'C',
        text: 'é possível configurar a densidade do chat entre as opções Suave e Alto contraste.',
        comment:
          'INCORRETA. A densidade do chat permite escolher entre "Confortável" e "Compacta" (não "Suave" e "Alto contraste", que aliás é um tema).',
      },
      {
        letter: 'D',
        text: 'entre as opções disponibilizadas em Aparência e acessibilidade, inclui-se a opção Duração.',
        comment:
          'INCORRETA. Não existe nenhuma opção denominada "Duração" em Aparência e acessibilidade.',
      },
      {
        letter: 'E',
        text: 'entre as opções de temas disponibilizadas, está Seguir tema do sistema operacional.',
        comment:
          'CORRETA. Em Configurações → Aparência e acessibilidade → Tema, o novo Microsoft Teams oferece: "Seguir tema do sistema operacional", "Claro", "Escuro" e "Alto contraste".',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'MS-Teams → Configurações → Aparência e acessibilidade: Temas (Seguir tema do SO, Claro, Escuro, Alto contraste) e Densidade do chat (Confortável ou Compacta).',
  },
  {
    id: 25,
    code: 'VUNESP-2024-TJSP-ESC-REAP-09',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'onedrive',
    subtopic: 'Configurações Avançadas — Limitar Taxas de Transferência',
    enunciado:
      'Na tela "Sincronizar e fazer backup" do Microsoft OneDrive, há a possibilidade de ajustar as chamadas "Configurações avançadas", que apresentam como opção limitar, especificamente, as taxas de',
    options: [
      {
        letter: 'A',
        text: 'upload e exclusão.',
        comment:
          'INCORRETA. Não existe "taxa de exclusão" nas configurações de banda do OneDrive.',
      },
      {
        letter: 'B',
        text: 'monitoramento e identificação.',
        comment:
          'INCORRETA. Termos inventados pela banca; as configurações avançadas tratam de largura de banda de rede (download e carregamento/upload).',
      },
      {
        letter: 'C',
        text: 'modificação e criptografia.',
        comment:
          'INCORRETA. Não há limitação de taxa de modificação ou criptografia nessa tela.',
      },
      {
        letter: 'D',
        text: 'compactação e captura.',
        comment:
          'INCORRETA. O OneDrive não controla taxas de compactação ou captura nessa opção.',
      },
      {
        letter: 'E',
        text: 'download e carregamento.',
        comment:
          'CORRETA. Nas Configurações do OneDrive → Sincronizar e fazer backup → Configurações avançadas, existe exatamente o bloco "Limitar taxa de download" e "Limitar taxa de carregamento" (upload), permitindo limitar a velocidade em KB/s para não congestionar a conexão de internet.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'No OneDrive em português, "upload" aparece traduzido como "carregamento". Em Sincronizar e fazer backup → Configurações avançadas → Limitar taxa de DOWNLOAD e CARREGAMENTO!',
  },
];
