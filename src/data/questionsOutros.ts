import { Question } from '../types';

export const questionsOutros: Question[] = [
  {
    id: 77,
    code: 'VUNESP-2024-TJSP-ASOC-01',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Assistente Social Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJ-SP 2024 • Assistente Social Judiciário',
    topic: 'word',
    subtopic: 'Tabelas no MS-Word 365 — Dividir Células',
    enunciado:
      'Um usuário criou um documento vazio por meio do MS-Word 365, em sua configuração padrão, e inseriu uma tabela com 3 linhas e 2 colunas. Em seguida, com o cursor dentro da célula da primeira coluna e primeira linha, escolheu o ícone Dividir células e, na janela de opções aberta, escolheu 2 para Número de colunas e 1 para Número de linhas, clicando em OK para aplicar as opções.\n\nAssinale a alternativa que apresenta a quantidade total de células da tabela após a ação descrita no enunciado.',
    options: [
      {
        letter: 'A',
        text: '5',
        comment:
          'INCORRETA. 5 seria o resultado se o usuário tivesse MESCLADO duas células (6 - 1 = 5), mas o enunciado pediu DIVIDIR células.',
      },
      {
        letter: 'B',
        text: '8',
        comment:
          'INCORRETA. Ocorreu a confusão de imaginar que toda a coluna inteira foi dividida. Como o cursor estava apenas em UMA célula (1ª linha, 1ª coluna), somente aquela célula foi dividida em 2.',
      },
      {
        letter: 'C',
        text: '7',
        comment:
          'CORRETA. Tabela inicial: 3 linhas × 2 colunas = 6 células. Ao posicionar o cursor na célula (L1, C1) e dividi-la em 2 colunas e 1 linha, apenas essa 1 célula transforma-se em 2 células menores (a linha 1 passa a ter 3 células; as linhas 2 e 3 continuam com 2 células cada). Total: 3 + 2 + 2 = 7 células!',
      },
      {
        letter: 'D',
        text: '6',
        comment:
          'INCORRETA. 6 era a quantidade inicial de células antes da divisão.',
      },
      {
        letter: 'E',
        text: '9',
        comment:
          'INCORRETA. 9 ocorreria se o usuário tivesse inserido uma coluna inteira nova (3 linhas × 3 colunas = 9), mas ele usou "Dividir células" em apenas uma célula.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'No MS-Word, "Dividir células" (guia contextual Layout da Tabela → grupo Mesclar) afeta SOMENTE a(s) célula(s) selecionada(s), e não a coluna ou linha inteira!',
  },
  {
    id: 78,
    code: 'VUNESP-2025-TJSP-PSIC-01',
    year: 2025,
    orgao: 'TJ-SP',
    cargo: 'Psicólogo Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJ-SP 2025 • Psicólogo Judiciário',
    topic: 'windows',
    subtopic: 'Hierarquia de Pastas e Cópia Recursiva (Ctrl + C)',
    enunciado:
      'Considere a seguinte estrutura de pastas e seus conteúdos, totalmente expandidos, em um computador com Microsoft Windows 10, em sua configuração original, onde as pastas estão com o nome de Pasta X e os arquivos estão com o nome de Arquivo X.\n\nAssinale a alternativa que indica, corretamente, o elemento dentro da Pasta A que, se selecionado e o usuário pressionar CTRL+C, irá copiar a maior quantidade de elementos (pastas e arquivos) para a Área de Transferência.',
    visual: {
      type: 'folder-tree',
      caption: 'Árvore de diretórios expandida dentro da Pasta A (Windows 10)',
      root: 'Pasta A',
      items: [
        { name: 'Pasta B', kind: 'folder', depth: 1 },
        { name: 'Pasta C', kind: 'folder', depth: 2 },
        { name: 'Arquivo 3.docx', kind: 'file', depth: 3 },
        { name: 'Arquivo 4.pdf', kind: 'file', depth: 3 },
        { name: 'Arquivo 1.txt', kind: 'file', depth: 2 },
        { name: 'Pasta D', kind: 'folder', depth: 1 },
        { name: 'Arquivo 2.xlsx', kind: 'file', depth: 2 },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Pasta D',
        comment:
          'INCORRETA. Selecionar Pasta D copia apenas 2 elementos (Pasta D + Arquivo 2.xlsx).',
      },
      {
        letter: 'B',
        text: 'Arquivo 1.txt',
        comment:
          'INCORRETA. Selecionar um arquivo isolado copia apenas 1 único elemento.',
      },
      {
        letter: 'C',
        text: 'Arquivo 2.xlsx',
        comment:
          'INCORRETA. Copia apenas 1 único elemento (o próprio arquivo).',
      },
      {
        letter: 'D',
        text: 'Pasta C',
        comment:
          'INCORRETA. Selecionar Pasta C copia 3 elementos (Pasta C + Arquivo 3.docx + Arquivo 4.pdf), menos que Pasta B.',
      },
      {
        letter: 'E',
        text: 'Pasta B',
        comment:
          'CORRETA. Ao copiar uma pasta com Ctrl+C no Windows, copiam-se recursivamente a própria pasta e TODAS as suas subpastas e arquivos internos. Selecionando Pasta B, copiam-se 5 elementos: Pasta B, Pasta C, Arquivo 3.docx, Arquivo 4.pdf e Arquivo 1.txt — a maior quantidade dentro da Pasta A!',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Em árvores de pastas na VUNESP, observe atentamente a indentação (recuo visual): copiar uma pasta pai carrega junto TODAS as subpastas e arquivos recuados abaixo dela!',
  },
  {
    id: 79,
    code: 'VUNESP-2019-TJSP-CONT-01',
    year: 2019,
    orgao: 'TJ-SP',
    cargo: 'Contador Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJ-SP 2019 • Contador Judiciário',
    topic: 'excel',
    subtopic: 'Obtenção de Dados Externos no MS-Excel',
    enunciado:
      'Por meio do MS-Excel 2016/365, em sua configuração padrão, um usuário pode acessar dados de um banco de dados institucional como, por exemplo, o MS-SQL Server, permitindo realizar cálculos e visualizações com dados externos ao invés de digitá-los manualmente na planilha.\n\nA guia onde se encontra o recurso para obter dados externos é:',
    options: [
      {
        letter: 'A',
        text: 'Revisão.',
        comment:
          'INCORRETA. A guia Revisão reúne revisão ortográfica, comentários e proteção de planilha/pasta de trabalho.',
      },
      {
        letter: 'B',
        text: 'Transformação.',
        comment:
          'INCORRETA. Não existe uma guia padrão chamada "Transformação" na Faixa de Opções principal do Excel (o grupo "Obter e Transformar Dados" fica dentro da guia Dados).',
      },
      {
        letter: 'C',
        text: 'Dados.',
        comment:
          'CORRETA. O grupo "Obter e Transformar Dados" (ou "Obter Dados Externos") — que permite importar de banco de dados SQL Server, Access, arquivos de texto/CSV, Web e outras fontes — localiza-se na guia DADOS, assim como Classificar e Filtrar!',
      },
      {
        letter: 'D',
        text: 'Fórmulas.',
        comment:
          'INCORRETA. A guia Fórmulas agrupa a Biblioteca de Funções, Nomes Definidos, Auditoria de Fórmulas e Opções de Cálculo.',
      },
      {
        letter: 'E',
        text: 'Layout da Página.',
        comment:
          'INCORRETA. A guia Layout da Página controla temas, margens, orientação, área de impressão e linhas de grade.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Olhe o edital do TJ-SP Escrevente: "obtenção de dados externos, classificação de dados". Ambos os recursos ficam na guia DADOS do MS-Excel!',
  },
  {
    id: 80,
    code: 'VUNESP-2019-TJSP-ADM-01',
    year: 2019,
    orgao: 'TJ-SP',
    cargo: 'Administrador Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJ-SP 2019 • Administrador Judiciário',
    topic: 'windows',
    subtopic: 'Atalhos de Teclado da Tecla Windows',
    enunciado:
      'Um usuário do MS-Windows 10/11, em sua configuração padrão, que precise organizar seus arquivos e pastas deve usar o aplicativo padrão Explorador de Arquivos, que pode ser aberto rapidamente por meio de um atalho por teclado, segurando-se a tecla do logotipo do Windows e, em seguida, pressionando-se a letra',
    options: [
      {
        letter: 'A',
        text: 'T',
        comment:
          'INCORRETA. Windows + T alterna o foco entre os ícones de aplicativos fixados na Barra de Tarefas.',
      },
      {
        letter: 'B',
        text: 'F',
        comment:
          'INCORRETA. Windows + F abre o Hub de Comentários (Feedback Hub) e realiza captura de tela no Windows 10/11.',
      },
      {
        letter: 'C',
        text: 'R',
        comment:
          'INCORRETA. Windows + R abre a caixa de diálogo "Executar" (Run).',
      },
      {
        letter: 'D',
        text: 'E',
        comment:
          'CORRETA. Windows + E (de Explorer) abre imediatamente uma nova janela do Explorador de Arquivos tanto no Windows 10 quanto no Windows 11.',
      },
      {
        letter: 'E',
        text: 'A',
        comment:
          'INCORRETA. Windows + A abre a Central de Ações (no Windows 10) ou Configurações Rápidas (no Windows 11).',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Top 7 atalhos com a tecla Windows na VUNESP: Win+E (Explorador) | Win+D (Área de Trabalho) | Win+L (Bloquear/Lock) | Win+R (Executar) | Win+I (Configurações) | Win+V (Histórico Área de Transferência) | Win+Shift+S (Captura de Tela).',
  },
  {
    id: 81,
    code: 'VUNESP-2025-TJMSP-TEC-01',
    year: 2025,
    orgao: 'TJM-SP',
    cargo: 'Técnico em Informática Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJM-SP 2025 • Técnico em Informática Judiciário',
    topic: 'word',
    subtopic: 'Efeitos de Fonte no MS-Word 365 (Tachado)',
    enunciado:
      'No aplicativo Word do MS-Office 365, em português e em sua configuração padrão (tendo como base a versão 2016), deseja-se que o texto "Mata fechada", escrito com fonte Arial 12, no formato Normal, fique com a mesma fonte Arial 12, porém com essas palavras riscadas ao centro, ou seja, com uma linha horizontal no meio delas.\n\nPara isso, o estilo ou efeito de fonte que deve ser aplicado sobre o texto original é:',
    options: [
      {
        letter: 'A',
        text: 'Negrito.',
        comment:
          'INCORRETA. Negrito (Ctrl + N) apenas aumenta a espessura do traço das letras, sem riscá-las.',
      },
      {
        letter: 'B',
        text: 'Sublinhado.',
        comment:
          'INCORRETA. Sublinhado (Ctrl + S) coloca uma linha ABAIXO da base do texto, e não cortando o meio das letras.',
      },
      {
        letter: 'C',
        text: 'Versalete.',
        comment:
          'INCORRETA. Versalete exibe letras minúsculas com formato de maiúsculas menores.',
      },
      {
        letter: 'D',
        text: 'Itálico.',
        comment:
          'INCORRETA. Itálico (Ctrl + I) apenas inclina os caracteres para a direita.',
      },
      {
        letter: 'E',
        text: 'Tachado.',
        comment:
          'CORRETA. O efeito "Tachado" (grupo Fonte da guia Página Inicial, ícone "abc" riscado) desenha uma linha horizontal exatamente no centro das palavras selecionadas (ex.: Mata fechada).',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Sublinhado = linha EMBAIXO (Ctrl + S). Tachado = linha NO MEIO das palavras (muito usado no Judiciário para indicar trechos revogados/suprimidos!).',
  },
  {
    id: 82,
    code: 'VUNESP-2026-PMSP-OFI-01',
    year: 2026,
    orgao: 'PM-SP',
    cargo: '2º Tenente PM Estagiário',
    cargoGroup: 'outros',
    provaLabel: 'PM-SP 2026 • Oficial PM (VUNESP)',
    topic: 'word',
    subtopic: 'Guia Referências — Diferença entre Índice e Sumário',
    enunciado:
      'O MS-Word 2016/365 tem algumas funcionalidades para organização interna de documentos na guia Referências, sendo Índice e Sumário dois exemplos delas. Sobre esses recursos, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Apenas o Índice permite a configuração de estilos.',
        comment:
          'INCORRETA. Tanto o Sumário quanto o Índice utilizam estilos próprios do Word (e o Sumário depende diretamente dos estilos de título).',
      },
      {
        letter: 'B',
        text: 'Índice e Sumário utilizam exclusivamente títulos de capítulos.',
        comment:
          'INCORRETA. O Sumário lista os títulos/capítulos em ordem de aparição no documento; já o Índice (índice remissivo, ao final do livro/documento) lista palavras-chave/termos em ordem alfabética.',
      },
      {
        letter: 'C',
        text: 'O Índice exige marcação manual de termos, enquanto o Sumário é criado automaticamente baseado na inserção de títulos a partir de estilos no documento.',
        comment:
          'CORRETA. Na guia Referências do Word: (1) SUMÁRIO (grupo Sumário) gera automaticamente a estrutura de capítulos/seções com base nos estilos de título (Título 1, Título 2, Título 3...); (2) ÍNDICE (grupo Índice — índice remissivo alfabético) exige que o usuário marque previamente as entradas no texto usando "Marcar Entrada" (Alt + Shift + X) antes de clicar em "Inserir Índice".',
      },
      {
        letter: 'D',
        text: 'Índice e Sumário são criados automaticamente, sem necessidade de adicionar nenhum elemento de referência ou estilo.',
        comment:
          'INCORRETA. Sem estilos de título, o Sumário automático fica vazio; sem marcação de entradas, o Índice não encontra termos para listar.',
      },
      {
        letter: 'E',
        text: 'O Índice organiza termos sem necessidade de marcação manual, e o Sumário organiza seções baseadas nas quebras de seção do documento.',
        comment:
          'INCORRETA. Inverte o funcionamento real: o Índice precisa da marcação de termos e o Sumário baseia-se em estilos de título (ou níveis de tópico), não em quebras de seção.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Diferença de edital (Guia Referências do Word): SUMÁRIO = automático pelos Estilos Título 1, 2, 3 (início do texto, ordem das páginas) | ÍNDICE (Remissivo) = exige "Marcar Entrada" manual (final do texto, ordem alfabética)!',
  },
  {
    id: 83,
    code: 'VUNESP-2025-PMSP-SD-01',
    year: 2025,
    orgao: 'PM-SP',
    cargo: 'Soldado PM de 2ª Classe',
    cargoGroup: 'outros',
    provaLabel: 'PM-SP 2025 • Soldado PM (VUNESP)',
    topic: 'excel',
    subtopic: 'Função CONT.SES (Múltiplos Critérios)',
    enunciado:
      'Em uma planilha de escala de serviço no MS-Excel 2016/365 (versão em português brasileiro), a coluna A contém o identificador do servidor, a coluna B contém as horas cumpridas no mês (em formato numérico) e a coluna C indica a equipe ("A", "B" ou "C"). A primeira linha contém o cabeçalho (A1:C1) e os dados estão preenchidos em A2:C31.\n\nDeseja-se contar a quantidade de servidores da equipe "A" que cumpriram 160 horas ou mais no mês, sem criar colunas auxiliares. Considerando o separador ponto e vírgula (;), qual fórmula atende corretamente ao pedido?',
    options: [
      {
        letter: 'A',
        text: '=CONT.SE(C2:C31;"A")',
        comment:
          'INCORRETA. Conta TODOS os servidores da equipe "A", ignorando o segundo critério (ter cumprido 160 horas ou mais).',
      },
      {
        letter: 'B',
        text: '=CONT.VALORES(B2:B31;"A")',
        comment:
          'INCORRETA. CONT.VALORES conta células não vazias; não faz contagem condicional com critérios.',
      },
      {
        letter: 'C',
        text: '=SE(C2:C31="A";B2:B31>=160)',
        comment:
          'INCORRETA. A função SE não retorna a contagem total de registros que satisfazem ambas as condições em um único número na célula.',
      },
      {
        letter: 'D',
        text: '=CONT.SES(C2:C31;"A";B2:B31;">=160")',
        comment:
          'CORRETA. Para contar células que atendem SIMULTANEAMENTE a dois ou mais critérios (lógica E), usa-se =CONT.SES(intervalo_critérios1; critérios1; intervalo_critérios2; critérios2). Aqui: na coluna C2:C31 deve ser "A" E na coluna B2:B31 deve ser ">=160" (sempre entre aspas!).',
      },
      {
        letter: 'E',
        text: '=SOMASE(B2:B31;">=160")',
        comment:
          'INCORRETA. SOMASE SOMA as horas (em vez de CONTAR a quantidade de pessoas) e ainda ignora o filtro da equipe "A".',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Singular vs Plural no Excel: CONT.SE = 1 critério | CONT.SES = 2 ou mais critérios! SOMASE = 1 critério | SOMASES = 2 ou mais critérios! E lembre: operadores relacionais como ">=160" vão SEMPRE entre aspas!',
  },
  {
    id: 84,
    code: 'VUNESP-2024-UNICAMP-01',
    year: 2024,
    orgao: 'UNICAMP',
    cargo: 'Técnico de Edificações',
    cargoGroup: 'outros',
    provaLabel: 'UNICAMP 2024 • Técnico de Edificações (VUNESP)',
    topic: 'teams',
    subtopic: 'Coautoria e Compartilhamento de Planilha no Microsoft Teams',
    enunciado:
      'Um servidor deseja trabalhar em um arquivo de planilha do MS-Excel 365 em conjunto com sua equipe, de forma que todos os membros possam editar e gravar suas alterações no mesmo arquivo simultaneamente e, para isso, decidiu utilizar a ferramenta Microsoft Teams.\n\nConsiderando que esse servidor e todos os membros de sua equipe estão em um mesmo chat, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Ele deve enviar o arquivo por e-mail, pedir para a equipe fazer as alterações nos arquivos recebidos e solicitar a cada membro do grupo que grave seu arquivo no chat, que irá automaticamente combinar as alterações feitas.',
        comment:
          'INCORRETA. Enviar arquivos separados por e-mail e subi-los separadamente gera múltiplas cópias divergentes; o Teams não mescla magicamente arquivos diferentes com nomes distintos.',
      },
      {
        letter: 'B',
        text: 'Ele deve adicionar o arquivo na guia "Arquivos" (ou anexá-lo ao chat) com permissão de edição para todos os participantes do chat.',
        comment:
          'CORRETA. Ao carregar um arquivo do Microsoft 365 (Word, Excel ou PowerPoint) na guia "Arquivos" de um chat ou canal no MS-Teams com permissão de edição, ele fica armazenado em nuvem (OneDrive/SharePoint) e habilita a COAUTORIA EM TEMPO REAL: todos podem abrir e editar o mesmo arquivo simultaneamente com salvamento automático.',
      },
      {
        letter: 'C',
        text: 'Ele deve adicionar o arquivo diretamente no chat, com permissão de edição ativada apenas para seu dono.',
        comment:
          'INCORRETA. Se a permissão de edição ficar restrita apenas ao dono, os demais membros terão apenas acesso de leitura e não poderão editar o arquivo.',
      },
      {
        letter: 'D',
        text: 'Não é possível editar documentos simultaneamente utilizando o Microsoft Teams.',
        comment:
          'INCORRETA. A edição colaborativa simultânea (coautoria) de documentos Word, Excel e PowerPoint é justamente um dos pilares centrais do Microsoft Teams (explicitamente citado no edital do TJ-SP!).',
      },
      {
        letter: 'E',
        text: 'O Microsoft Teams apenas possibilita o download do arquivo, que deverá ser manipulado em outra plataforma, como o Excel 365 online.',
        comment:
          'INCORRETA. É possível abrir e editar a planilha DIRETAMENTE dentro da própria interface do Microsoft Teams (ou escolher abrir no navegador / aplicativo da área de trabalho mantendo a coautoria sincronizada).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Edital TJ-SP ("trabalho em equipe: Word, Excel, PowerPoint, SharePoint e OneNote"): arquivos colocados em um Canal ficam armazenados no SharePoint; arquivos enviados em um Chat ficam no OneDrive de quem enviou — ambos permitem COAUTORIA simultânea!',
  },
  {
    id: 85,
    code: 'VUNESP-2024-UNICAMP-02',
    year: 2024,
    orgao: 'UNICAMP',
    cargo: 'Técnico de Edificações',
    cargoGroup: 'outros',
    provaLabel: 'UNICAMP 2024 • Técnico de Edificações (VUNESP)',
    topic: 'email',
    subtopic: 'Quando um Destinatário em Cco Clica em "Responder a Todos"',
    enunciado:
      'Analise o e-mail enviado por Carlos aos colegas de trabalho, utilizando a plataforma Microsoft Outlook em sua configuração padrão.\n\nAssinale a alternativa correta sobre esse e-mail.',
    visual: {
      type: 'email-header',
      caption: 'E-mail enviado por Carlos — Microsoft Outlook',
      from: 'Carlos',
      to: 'Alex, Amanda, Sérgio',
      cc: 'Alberto',
      cco: 'Janaína',
      attachment: 'Orcamento_2024.xlsx',
    },
    options: [
      {
        letter: 'A',
        text: 'Janaína, ao clicar em Responder a Todos, terá um e-mail automaticamente criado pelo Outlook com Carlos, Alex, Amanda, Sérgio e Alberto como destinatários.',
        comment:
          'CORRETA. Embora Carlos tenha ocultado Janaína em Cco, JANAÍNA enxerga todos os destinatários visíveis (Remetente: Carlos; Para: Alex, Amanda, Sérgio; Cc: Alberto). Portanto, se Janaína clicar em "Responder a Todos", o Outlook prepara a resposta dirigida a TODOS esses cinco participantes (o que, inclusive, acaba revelando aos demais que ela havia recebido o e-mail!).',
      },
      {
        letter: 'B',
        text: 'Alberto, ao clicar em Responder a Todos, terá um e-mail automaticamente criado pelo Outlook com Carlos, Alex, Amanda, Sérgio e Janaína como destinatários.',
        comment:
          'INCORRETA. Alberto (Cc) NÃO enxerga Janaína (Cco), logo Janaína NÃO é incluída quando Alberto clica em Responder a Todos.',
      },
      {
        letter: 'C',
        text: 'Janaína é a única pessoa que não receberá o anexo do e-mail original, enviado por Carlos.',
        comment:
          'INCORRETA. Destinatários em Cco recebem normalmente todos os arquivos anexados.',
      },
      {
        letter: 'D',
        text: 'Caso Amanda clique em Responder a Todos, o e-mail automaticamente criado pelo Outlook terá o anexo sendo reenviado ao Remetente, aos Destinatários, ao CC e ao CCo.',
        comment:
          'INCORRETA. Dois erros graves: (1) "Responder a Todos" NÃO reenvia anexos originais automaticamente; (2) Amanda não vê nem envia para Janaína (Cco).',
      },
      {
        letter: 'E',
        text: 'Janaína não possui habilitada a opção de Responder a Todos em razão de estar em CCo.',
        comment:
          'INCORRETA. O botão "Responder a Todos" permanece habilitado normalmente para quem recebeu uma mensagem em Cco.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Atenção à pegadinha sutil: Se quem estava em Cco clicar em "Responder a Todos", a resposta VAI para o Remetente + todos de Para + todos de Cc (apenas outros eventuais Cco ficam de fora)!',
  },
  {
    id: 86,
    code: 'VUNESP-2024-UNIFESP-01',
    year: 2024,
    orgao: 'UNIFESP',
    cargo: 'Técnico em Contabilidade / Laboratório',
    cargoGroup: 'outros',
    provaLabel: 'UNIFESP 2024 • Cargos Técnicos (VUNESP)',
    topic: 'email',
    subtopic: 'Pasta Rascunhos no Microsoft Outlook',
    enunciado:
      'Um usuário do Outlook 2016/365, em sua configuração padrão, recebeu um e-mail e começou a redigir uma resposta a partir da funcionalidade Responder a Todos. Sem querer, o usuário fechou o programa Outlook (salvando automaticamente o progresso) enquanto digitava, antes de clicar em Enviar.\n\nAssinale a alternativa que apresenta corretamente a pasta do Outlook na qual está salvo o que havia sido digitado como resposta pelo usuário até então.',
    options: [
      {
        letter: 'A',
        text: 'Itens enviados.',
        comment:
          'INCORRETA. "Itens enviados" armazena exclusivamente mensagens que já foram efetivamente enviadas ao servidor.',
      },
      {
        letter: 'B',
        text: 'Arquivo morto.',
        comment:
          'INCORRETA. "Arquivo morto" (Arquivo) serve para guardar mensagens antigas que o usuário arquivou para limpar a Caixa de Entrada sem excluí-las.',
      },
      {
        letter: 'C',
        text: 'Caixa de saída.',
        comment:
          'INCORRETA. Uma mensagem só vai para a "Caixa de saída" DEPOIS que o usuário clica no botão "Enviar" e enquanto ela ainda está aguardando transmissão.',
      },
      {
        letter: 'D',
        text: 'Lixo eletrônico.',
        comment:
          'INCORRETA. "Lixo eletrônico" recebe mensagens recebidas classificadas como spam.',
      },
      {
        letter: 'E',
        text: 'Rascunho.',
        comment:
          'CORRETA. Toda mensagem iniciada (nova mensagem, resposta ou encaminhamento) que ainda não foi enviada pelo usuário fica gravada na pasta "Rascunhos" (Rascunho), permitindo retomar a digitação posteriormente.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Nunca confunda na VUNESP: Não clicou em Enviar ainda = RASCUNHOS! Clicou em Enviar mas caiu a internet = CAIXA DE SAÍDA! Enviou com sucesso = ITENS ENVIADOS!',
  },
  {
    id: 87,
    code: 'VUNESP-2024-CAM-CAMP-01',
    year: 2024,
    orgao: 'Câmara de Campinas - SP',
    cargo: 'Técnico de Transcrição',
    cargoGroup: 'outros',
    provaLabel: 'Câmara de Campinas 2024 • Técnico de Transcrição (VUNESP)',
    topic: 'email',
    subtopic: 'Contagem de E-mails com Responder a Todos (Para + Cc + Cco)',
    enunciado:
      'Maria enviou um e-mail por meio do Gmail.com, em sua configuração padrão, com os campos abaixo.\n\nTanto João quanto Joaquim, ao receberem o e-mail de Maria, escolheram a opção Responder a Todos (não alteraram os destinatários da mensagem preparada pelo Gmail) e enviaram suas respostas.\n\nConsiderando que todos os 3 e-mails foram enviados e recebidos com sucesso pelos participantes, após os 3 envios descritos, o número de e-mails recebidos por João, Adalberto e Joaquim são, respectivamente,',
    visual: {
      type: 'email-header',
      caption: 'E-mail 1 enviado por Maria (Gmail)',
      from: 'Maria',
      to: 'João',
      cc: 'Adalberto',
      cco: 'Joaquim',
    },
    options: [
      {
        letter: 'A',
        text: '2, 3, 3',
        comment:
          'INCORRETA. Joaquim (Cco) não recebe a resposta de João (pois João não sabe que Joaquim recebeu o e-mail) nem recebe o próprio e-mail que ele mesmo enviou.',
      },
      {
        letter: 'B',
        text: '2, 3, 1',
        comment:
          'CORRETA. Contabilizando cada um dos 3 envios:\n1º) E-mail de Maria → recebem: João (+1), Adalberto (+1), Joaquim (+1).\n2º) Resposta a Todos de João → João vê apenas Maria e Adalberto (Joaquim está oculto em Cco!) → recebem: Maria (+1), Adalberto (+1).\n3º) Resposta a Todos de Joaquim → Joaquim vê Maria (De), João (Para) e Adalberto (Cc) → recebem: Maria (+1), João (+1), Adalberto (+1).\nTotais recebidos: João = 2 | Adalberto = 3 | Joaquim = 1.',
      },
      {
        letter: 'C',
        text: '2, 2, 2',
        comment:
          'INCORRETA. Adalberto recebe todos os 3 e-mails (de Maria, de João e de Joaquim), e Joaquim recebe apenas 1 (de Maria).',
      },
      {
        letter: 'D',
        text: '2, 3, 2',
        comment:
          'INCORRETA. Joaquim recebe apenas 1 e-mail (o original de Maria), e não 2.',
      },
      {
        letter: 'E',
        text: '3, 3, 3',
        comment:
          'INCORRETA. Nenhum participante recebe a própria mensagem que enviou, e João não envia para Joaquim (Cco).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Treine esse modelo de questão! Ele caiu quase idêntico em Câmara de Campinas 2024 e TJ-SP Escrevente 2025: monte uma mini-tabela de 3 linhas no rascunho marcando "+1" para quem recebe cada envio!',
  },
  {
    id: 88,
    code: 'VUNESP-2024-CAM-CAMP-02',
    year: 2024,
    orgao: 'Câmara de Campinas - SP',
    cargo: 'Técnico de Transcrição',
    cargoGroup: 'outros',
    provaLabel: 'Câmara de Campinas 2024 • Técnico de Transcrição (VUNESP)',
    topic: 'word',
    subtopic: 'Rastreamento Passo a Passo de Botões de Formatação',
    enunciado:
      'Um usuário do MS-Word 2016/365, em sua configuração padrão, criou um documento vazio e realizou as seguintes ações, nessa ordem:\n1. Clicou com o botão principal do mouse no ícone Negrito.\n2. Digitou Câmara. Pressionou Enter.\n3. Clicou com o botão principal do mouse no ícone Itálico.\n4. Digitou Municipal. Pressionou Enter.\n5. Clicou com o botão principal do mouse no ícone Sublinhado.\n6. Digitou De. Pressionou Enter.\n7. Clicou com o botão principal do mouse no ícone Negrito.\n8. Digitou Campinas.\n\nAo final das ações descritas, o número de palavras formatadas em negrito é',
    options: [
      {
        letter: 'A',
        text: '3.',
        comment:
          'CORRETA. Os efeitos são cumulativos e permanecem ativos após pressionar Enter até que sejam clicados novamente para desligar! Passo a passo:\n• Passo 1: Negrito ON → "Câmara" [N]\n• Passo 3: Itálico ON (Negrito segue ON!) → "Municipal" [N, I]\n• Passo 5: Sublinhado ON (Negrito e Itálico seguem ON!) → "De" [N, I, S]\n• Passo 7: Clicou em Negrito → Negrito OFF! → "Campinas" [I, S]\nTotal de palavras em negrito: 3 (Câmara, Municipal e De).',
      },
      {
        letter: 'B',
        text: '1.',
        comment:
          'INCORRETA. Pressionar Enter ou ativar Itálico/Sublinhado NÃO desliga o Negrito; o Negrito só foi desligado no passo 7.',
      },
      {
        letter: 'C',
        text: '4.',
        comment:
          'INCORRETA. O clique no ícone Negrito no passo 7 DESATIVOU o negrito antes da digitação da palavra "Campinas".',
      },
      {
        letter: 'D',
        text: '0.',
        comment:
          'INCORRETA. Como nenhuma palavra estava selecionada no passo 7, desativar o botão Negrito afeta apenas o texto digitado dali em diante, preservando o negrito nas 3 palavras anteriores.',
      },
      {
        letter: 'E',
        text: '2.',
        comment:
          'INCORRETA. Esqueceu que "De" também foi digitada antes de o Negrito ser desligado no passo 7.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'No MS-Word, pressionar Enter herda a formatação de fonte do parágrafo anterior! Um efeito (N, I, S) só desliga quando o botão correspondente é pressionado novamente.',
  },
  {
    id: 89,
    code: 'VUNESP-2023-CAM-BADY-01',
    year: 2023,
    orgao: 'Câmara de Bady Bassitt - SP',
    cargo: 'Assistente Legislativo',
    cargoGroup: 'outros',
    provaLabel: 'Câmara de Bady Bassitt 2023 • Assistente Legislativo (VUNESP)',
    topic: 'windows',
    subtopic: 'Seleção Combinada de Arquivos com CTRL e SHIFT no Windows',
    enunciado:
      'Considere uma pasta do Microsoft Windows 10, em sua configuração padrão, contendo em sequência vertical: Pasta1, Pasta2, Arquivo1.txt, Arquivo2.txt, Arquivo3.txt, Arquivo4.txt, Arquivo5.txt e Arquivo6.txt.\n\nUsando o Explorador de Arquivos, o usuário pressionou a tecla CTRL e, com o botão principal do mouse, clicou em Pasta1, Arquivo1.txt e Arquivo2.txt, nessa sequência. Em seguida, o usuário soltou a tecla CTRL, pressionou a tecla SHIFT e, com o botão principal do mouse, clicou em Arquivo6.txt.\n\nApós essas ações, o(s) item(ns) selecionado(s) será(ão):',
    visual: {
      type: 'folder-tree',
      caption: 'Itens em ordem na pasta (após 1ª etapa com CTRL: Pasta1, Arquivo1.txt e Arquivo2.txt selecionados)',
      root: 'C:\\Documentos',
      items: [
        { name: 'Pasta1', kind: 'folder', depth: 1, selected: true },
        { name: 'Pasta2', kind: 'folder', depth: 1 },
        { name: 'Arquivo1.txt', kind: 'file', depth: 1, selected: true },
        { name: 'Arquivo2.txt (último clique = âncora)', kind: 'file', depth: 1, selected: true },
        { name: 'Arquivo3.txt', kind: 'file', depth: 1 },
        { name: 'Arquivo4.txt', kind: 'file', depth: 1 },
        { name: 'Arquivo5.txt', kind: 'file', depth: 1 },
        { name: 'Arquivo6.txt (alvo do SHIFT + clique)', kind: 'file', depth: 1 },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Arquivo6.txt, apenas.',
        comment:
          'INCORRETA. Isso ocorreria apenas se o usuário clicasse em Arquivo6.txt SEM pressionar SHIFT nem CTRL.',
      },
      {
        letter: 'B',
        text: 'Pasta1, Arquivo1.txt, Arquivo2.txt, Arquivo6.txt, apenas.',
        comment:
          'INCORRETA. Isso ocorreria se o usuário tivesse mantido CTRL pressionado (seleção alternada/individual) em vez de trocar para SHIFT.',
      },
      {
        letter: 'C',
        text: 'Arquivo2.txt, Arquivo3.txt, Arquivo4.txt, Arquivo5.txt, Arquivo6.txt, apenas.',
        comment:
          'CORRETA. Comportamento exato do Explorador de Arquivos do Windows: ao soltar CTRL e usar APENAS SHIFT + clique em Arquivo6.txt, o Windows descarta as seleções anteriores descontínuas (Pasta1 e Arquivo1.txt) e cria uma seleção CONTÍNUA começando no ÚLTIMO item clicado (a âncora: Arquivo2.txt) até o destino (Arquivo6.txt)!',
      },
      {
        letter: 'D',
        text: 'Pasta1, Arquivo1.txt, Arquivo2.txt, Arquivo3.txt, Arquivo4.txt, Arquivo5.txt, Arquivo6.txt, apenas.',
        comment:
          'INCORRETA. Para preservar Pasta1 e Arquivo1.txt ao fazer a seleção contínua até Arquivo6.txt, seria preciso manter CTRL + SHIFT pressionados simultaneamente! Com SHIFT sozinho, Pasta1 e Arquivo1.txt são desmarcados.',
      },
      {
        letter: 'E',
        text: 'Pasta1, Pasta2, Arquivo1.txt, Arquivo2.txt, Arquivo3.txt, Arquivo4.txt, Arquivo5.txt, Arquivo6.txt.',
        comment:
          'INCORRETA. A âncora do SHIFT é sempre o ÚLTIMO clique (Arquivo2.txt), e não o primeiro clique (Pasta1).',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Pegadinha nível hard da VUNESP no Windows: CTRL = seleciona itens alternados; SHIFT sozinho = seleciona bloco contínuo do ÚLTIMO clique (âncora) até o novo clique (desmarcando os anteriores!). CTRL + SHIFT juntos = preserva os anteriores + adiciona bloco contínuo!',
  },
  {
    id: 90,
    code: 'VUNESP-2026-PREF-SJRP-01',
    year: 2026,
    orgao: 'Prefeitura de S. J. do Rio Preto - SP',
    cargo: 'Engenheiro Civil',
    cargoGroup: 'outros',
    provaLabel: 'Pref. S. J. do Rio Preto 2026 • Engenheiro Civil (VUNESP)',
    topic: 'excel',
    subtopic: 'Função CONT.NÚM e Tipos de Valores Contabilizados',
    enunciado:
      'Em uma planilha do Microsoft Excel 2016/365, em sua configuração padrão, um usuário inseriu a função =CONT.NÚM(A1:C3) na célula A5 e o resultado retornado foi 6.\n\nSabendo que o intervalo A1:C3 possui 9 células preenchidas, assinale a alternativa que apresenta um cenário plenamente compatível com o resultado 6 na função CONT.NÚM.',
    options: [
      {
        letter: 'A',
        text: 'Existem 6 números maiores ou iguais a 0, e 3 números negativos.',
        comment:
          'INCORRETA. Números negativos TAMBÉM são contados por CONT.NÚM! Nesse cenário o resultado seria 9, e não 6.',
      },
      {
        letter: 'B',
        text: 'Existem 6 células com valor igual a 0, e 3 células com números negativos.',
        comment:
          'INCORRETA. Tanto zeros quanto números negativos são números válidos no Excel; CONT.NÚM retornaria 9.',
      },
      {
        letter: 'C',
        text: 'Existem 6 números (menores que zero, zero ou maiores que zero) e 3 células com letras.',
        comment:
          'CORRETA. A função =CONT.NÚM(intervalo) conta TODAS as células que contenham números (positivos, negativos, decimais, zero ou datas, pois datas são armazenadas como números) e IGNORA células vazias ou que contenham textos/letras. Portanto, 6 números quaisquer + 3 células com letras resulta exatamente em 6!',
      },
      {
        letter: 'D',
        text: 'Existem 6 números maiores do que 0, e 3 menores ou iguais a zero.',
        comment:
          'INCORRETA. Todos os 9 valores são numéricos; CONT.NÚM retornaria 9.',
      },
      {
        letter: 'E',
        text: 'Existem 6 células com números digitados e 3 células com a função =SOMA retornando valores maiores do que zero.',
        comment:
          'INCORRETA. CONT.NÚM avalia o RESULTADO das células: se uma fórmula =SOMA(...) retorna um número, ela TAMBÉM é contada por CONT.NÚM (resultaria em 9)!',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Família CONT no Excel: CONT.NÚM = só números (inclui negativos, zero, datas e fórmulas cujo resultado é número) | CONT.VALORES = tudo que NÃO está vazio (números + textos) | CONTAR.VAZIO = só células vazias!',
  },
  {
    id: 91,
    code: 'VUNESP-2025-PREF-CAMP-01',
    year: 2025,
    orgao: 'Prefeitura de Campinas - SP',
    cargo: 'Engenheiro Agrônomo',
    cargoGroup: 'outros',
    provaLabel: 'Prefeitura de Campinas 2025 • Engenheiro (VUNESP)',
    topic: 'word',
    subtopic: 'Controle de Alterações — Modo "Todas as Marcações"',
    enunciado:
      'Assinale a alternativa correta sobre o recurso Controle de Alterações, presente na guia Revisão do MS-Word 365, em sua configuração padrão.',
    options: [
      {
        letter: 'A',
        text: 'São marcadas as exclusões com negrito.',
        comment:
          'INCORRETA. Por padrão, exclusões no Controle de Alterações são marcadas com texto TACHADO (riscado) — ou em balões na margem —, e não em negrito.',
      },
      {
        letter: 'B',
        text: 'São marcadas as adições com negrito.',
        comment:
          'INCORRETA. Por padrão, inserções (adições) no Controle de Alterações são marcadas com SUBLINHADO colorido, não com negrito.',
      },
      {
        letter: 'C',
        text: 'No modo de exibição "Todas as Marcações", os trechos alterados são destacados com uma cor diferente.',
        comment:
          'CORRETA. No Controle de Alterações do Word 365, ao escolher "Todas as Marcações" (guia Revisão → grupo Controle), todas as inserções, exclusões e comentários ficam visíveis diretamente no texto, destacados com cores distintas (geralmente uma cor por autor) além da linha vertical na margem esquerda.',
      },
      {
        letter: 'D',
        text: 'Não há diferenciação das alterações por autor.',
        comment:
          'INCORRETA. O Word atribui automaticamente cores diferentes para cada autor/revisor e registra o nome e a data/hora de cada modificação.',
      },
      {
        letter: 'E',
        text: 'Além da permissão de edição no documento, é necessário também possuir permissão de revisão para poder utilizá-la.',
        comment:
          'INCORRETA. Quem tem permissão de edição já tem permissão plena para ativar e usar o Controle de Alterações (aliás, o modo de revisão é um nível mais restrito do que o de edição completa).',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Controle de Alterações no Word (padrão): Adições = SUBLINHADO colorido | Exclusões = TACHADO colorido (ou balão) | Modo "Marcação Simples" = mostra só barrinha vertical na margem | Modo "Todas as Marcações" = mostra todo o detalhamento colorido por autor.',
  },
  {
    id: 92,
    code: 'VUNESP-2024-PREF-SA-01',
    year: 2024,
    orgao: 'Prefeitura de Santo André - SP',
    cargo: 'Técnico de Informática / Defesa do Consumidor',
    cargoGroup: 'outros',
    provaLabel: 'Prefeitura de Santo André 2024 • Cargos Técnicos (VUNESP)',
    topic: 'excel',
    subtopic: 'Referência de Coluna Inteira (B:B) na Função SOMASE',
    enunciado:
      'Usando o Microsoft Excel 2016/365, em sua configuração padrão, um usuário digitou na célula A1 a função =SOMASE(B:B;">3").\n\nAssinale a alternativa correta sobre o efeito dessa fórmula.',
    options: [
      {
        letter: 'A',
        text: 'Serão somados apenas os valores maiores do que 3 de todas as linhas da coluna B.',
        comment:
          'CORRETA. A referência "B:B" no Excel indica TODA a coluna B (da linha 1 até a última linha 1.048.576). Como o 3º argumento (intervalo_soma) foi omitido, a função SOMASE soma as próprias células do intervalo testado (coluna B) que satisfazem o critério ">3".',
      },
      {
        letter: 'B',
        text: 'Serão somados apenas os valores das linhas 1 e 2 da coluna B.',
        comment:
          'INCORRETA. Para somar apenas linhas 1 e 2, a referência seria B1:B2 — e não B:B.',
      },
      {
        letter: 'C',
        text: 'Serão somados os valores da coluna B, apenas a partir da linha 3.',
        comment:
          'INCORRETA. ">3" é o critério sobre o VALOR contido na célula (números maiores que 3), e não sobre o número da linha!',
      },
      {
        letter: 'D',
        text: 'Serão somados apenas os valores maiores do que 3 no intervalo entre B1 e B1.',
        comment:
          'INCORRETA. "B:B" representa a coluna B inteira, jamais uma única célula.',
      },
      {
        letter: 'E',
        text: 'Serão somados os valores da coluna B, apenas se o valor da célula A1 for maior do que 3.',
        comment:
          'INCORRETA. O critério ">3" é avaliado célula a célula dentro da coluna B (inclusive, se A1 dependesse de si mesma ocorreria referência circular!).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Notação de faixas inteiras no Excel: "B:B" = toda a coluna B; "A:C" = todas as colunas A, B e C; "2:2" = toda a linha 2! E em SOMASE com 2 argumentos, o próprio 1º intervalo é testado e somado.',
  },
  {
    id: 93,
    code: 'VUNESP-2024-PREF-MA-01',
    year: 2024,
    orgao: 'Prefeitura de Monte Alto - SP',
    cargo: 'Veterinário',
    cargoGroup: 'outros',
    provaLabel: 'Prefeitura de Monte Alto 2024 • Nível Superior (VUNESP)',
    topic: 'teams',
    subtopic: 'Perfis de Usuários em Equipes no Microsoft Teams (Proprietário, Membro, Convidado)',
    enunciado:
      'Considerando as permissões e papéis de participantes em uma Equipe no Microsoft Teams, em sua configuração padrão, é correto afirmar que uma Equipe',
    options: [
      {
        letter: 'A',
        text: 'deverá possuir um chefe cadastrado como seu organizador.',
        comment:
          'INCORRETA. As funções (papéis) oficiais de uma equipe no Teams chamam-se "Proprietário" e "Membro" (e "Convidado" para externos) — não existe cargo de "chefe" ou "organizador" de equipe (organizador é termo de reunião).',
      },
      {
        letter: 'B',
        text: 'pode abrigar um chat, apenas.',
        comment:
          'INCORRETA. Uma equipe abriga diversos canais (cada um com suas próprias conversas/postagens, reuniões e arquivos), além de chats paralelos.',
      },
      {
        letter: 'C',
        text: 'abriga pessoas apenas de dentro de uma mesma organização.',
        comment:
          'INCORRETA. O Teams permite adicionar pessoas de fora da organização (com conta comercial ou pessoal externa) por meio do acesso de Convidado.',
      },
      {
        letter: 'D',
        text: 'pode abrigar um membro externo à organização na mesma categoria dos membros da organização.',
        comment:
          'INCORRETA. Usuários externos à organização ingressam em uma equipe com permissões reduzidas na categoria específica de "Convidado" (Guest), e não na mesma categoria de Membro interno.',
      },
      {
        letter: 'E',
        text: 'abriga membro externo à organização apenas na categoria de convidado.',
        comment:
          'CORRETA. No Microsoft Teams, existem três funções dentro de uma equipe: Proprietário (interno), Membro (interno) e Convidado (Guest — exclusivamente para usuários externos à organização, com recursos restritos em relação aos membros internos).',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Papéis numa Equipe do MS-Teams: Proprietário (administra a equipe, interno) | Membro (usuário interno comum) | Convidado (usuário EXTERNO à organização, com ícone/rótulo "Convidado" e permissões reduzidas).',
  },
  {
    id: 94,
    code: 'VUNESP-2025-PREF-PAUL-01',
    year: 2025,
    orgao: 'Prefeitura de Paulínia - SP',
    cargo: 'Analista de Procuradoria',
    cargoGroup: 'outros',
    provaLabel: 'Prefeitura de Paulínia 2025 • Analista de Procuradoria (VUNESP)',
    topic: 'email',
    subtopic: 'Gmail — Integração com Agenda (Criar Evento a partir de E-mail)',
    enunciado:
      'Um usuário recebeu um e-mail por intermédio do Gmail.com, em sua configuração padrão, e, aproveitando a integração com o serviço Google Agenda, na própria barra de ações superior da tela de leitura do e-mail criou um evento acionando o botão __________ e, em seguida, escolhendo a opção __________.\n\nAssinale a alternativa que preenche, correta e respectivamente, as lacunas do enunciado.',
    options: [
      {
        letter: 'A',
        text: 'Mais … Criar evento',
        comment:
          'CORRETA. Ao abrir uma mensagem no Gmail (interface web em português), na barra superior de ferramentas há o botão "Mais" (ícone de três pontos verticais ⋮). Ao clicar nele, o menu suspenso exibe opções como "Marcar como não lida", "Adicionar às tarefas", "Filtrar mensagens como estas" e exatamente "Criar evento" — que abre o Google Agenda já preenchido com o assunto e os participantes do e-mail!',
      },
      {
        letter: 'B',
        text: 'Evento … Criar novo',
        comment:
          'INCORRETA. Não existe um botão chamado "Evento" na barra superior de leitura do Gmail.',
      },
      {
        letter: 'C',
        text: 'Mais … Novo evento',
        comment:
          'INCORRETA. O botão "Mais" está certo, porém a nomenclatura exata da opção no menu do Gmail em português é "Criar evento" (e não "Novo evento").',
      },
      {
        letter: 'D',
        text: 'Novo … Evento',
        comment:
          'INCORRETA. No Gmail não existe botão "Novo" na barra de leitura da mensagem (o botão para redigir chama-se "Escrever").',
      },
      {
        letter: 'E',
        text: 'Novo … Agenda',
        comment:
          'INCORRETA. Nenhuma das duas nomenclaturas corresponde ao fluxo de criação de evento dentro de um e-mail no Gmail.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'A VUNESP cobra cliques literais do Gmail! Dentro de um e-mail aberto: botão "Mais" (⋮) → "Criar evento" abre o Google Agenda automaticamente com o título e os convidados do e-mail.',
  },
  {
    id: 95,
    code: 'VUNESP-2022-PCSP-INV-01',
    year: 2022,
    orgao: 'PC-SP',
    cargo: 'Investigador de Polícia',
    cargoGroup: 'outros',
    provaLabel: 'PC-SP 2022 • Investigador de Polícia (VUNESP)',
    topic: 'word',
    subtopic: 'Seleção com Duplo Clique e Formatação no MS-Word',
    enunciado:
      'No editor de texto MS-Word 2016/365, em português e em sua configuração padrão, foi digitado um parágrafo, conforme mostrado a seguir, seguido da tecla ENTER:\n\n"Comprou-se um microcomputador de cor preta, com dois discos rígidos e com quatro entradas USB."\n\nPosteriormente, deu-se um duplo clique no meio da palavra microcomputador e, a seguir, clicou-se sobre o botão Itálico (do grupo Fonte da guia Página Inicial). Como resultado,',
    options: [
      {
        letter: 'A',
        text: 'todas as palavras da linha na qual estava a palavra microcomputador ficaram com o estilo de fonte itálico.',
        comment:
          'INCORRETA. Para selecionar a linha inteira seria necessário clicar uma vez na margem esquerda da linha, e não dar duplo clique sobre a palavra.',
      },
      {
        letter: 'B',
        text: 'a palavra microcomputador ficou com o estilo de fonte itálico.',
        comment:
          'CORRETA. No MS-Word, um duplo clique com o botão esquerdo sobre qualquer ponto de uma palavra seleciona a PALAVRA INTEIRA ("microcomputador"). Em seguida, clicar no botão Itálico aplica o estilo itálico exclusivamente sobre essa palavra selecionada.',
      },
      {
        letter: 'C',
        text: 'duas letras da palavra microcomputador ficaram com o estilo de fonte itálico, a que estava imediatamente à esquerda e a que estava imediatamente à direita do ponto do clique.',
        comment:
          'INCORRETA. O duplo clique seleciona sempre a palavra completa delimitada por espaços/pontuação, nunca apenas duas letras.',
      },
      {
        letter: 'D',
        text: 'nada ocorreu.',
        comment:
          'INCORRETA. Como a palavra ficou selecionada após o duplo clique, o comando Itálico é aplicado normalmente a ela (aliás, mesmo com apenas 1 clique no meio da palavra no Word, clicar em Itálico também aplica à palavra inteira!).',
      },
      {
        letter: 'E',
        text: 'todas as palavras do parágrafo no qual estava a palavra microcomputador ficaram com o estilo de fonte itálico.',
        comment:
          'INCORRETA. Selecionar o parágrafo inteiro exigiria TRIPLO clique sobre a palavra (e não duplo clique).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'No MS-Word: 2 cliques sobre a palavra = seleciona a PALAVRA | 3 cliques = seleciona o PARÁGRAFO. Detalhe extra: mesmo com apenas 1 clique (cursor piscando no meio da palavra sem arrastar), clicar em Negrito/Itálico/Sublinhado formata a palavra inteira!',
  },
  {
    id: 96,
    code: 'VUNESP-2022-TJSP-ASOC-02',
    year: 2022,
    orgao: 'TJ-SP',
    cargo: 'Assistente Social Judiciário',
    cargoGroup: 'outros',
    provaLabel: 'TJ-SP 2022 • Assistente Social Judiciário',
    topic: 'internet',
    subtopic: 'Atalhos do Google Chrome — Localizar Texto na Página (Ctrl + F vs Ctrl + L)',
    enunciado:
      'Um servidor, por meio do Google Chrome, em sua configuração padrão, estava lendo uma página da Internet encontrada em uma busca por "violência doméstica". Para usar o recurso de localizar uma palavra no texto da página exibida — para encontrar, por exemplo, a palavra "feminicídio" —, deve ser utilizado o atalho por teclado:',
    options: [
      {
        letter: 'A',
        text: 'Ctrl + F',
        comment:
          'CORRETA. Nos navegadores web (Google Chrome, Microsoft Edge e Mozilla Firefox), o atalho para abrir a barra "Localizar na página" (Find) é sempre Ctrl + F (diferente do MS-Word em português, onde é Ctrl + L!).',
      },
      {
        letter: 'B',
        text: 'Ctrl + B',
        comment:
          'INCORRETA. No Google Chrome, Ctrl + B não localiza palavras na página (no MS-Word em português, Ctrl + B salva o documento).',
      },
      {
        letter: 'C',
        text: 'Ctrl + L',
        comment:
          'INCORRETA. A pegadinha mais famosa da VUNESP! No MS-Word em português, Ctrl + L abre "Localizar", mas no Google Chrome (e Edge/Firefox) Ctrl + L seleciona a BARRA DE ENDEREÇOS (igual a Alt + D ou F6)!',
      },
      {
        letter: 'D',
        text: 'Ctrl + H',
        comment:
          'INCORRETA. No Google Chrome, Ctrl + H abre a guia de HISTÓRICO de navegação (History).',
      },
      {
        letter: 'E',
        text: 'Ctrl + D',
        comment:
          'INCORRETA. No Google Chrome, Ctrl + D adiciona a página atual aos FAVORITOS (Bookmarks).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Atenção à tabela de "Falsos Amigos" entre MS-Word PT-BR e Navegadores (Chrome/Edge): Localizar = Ctrl+L no Word, mas Ctrl+F no Chrome! | Ctrl+L no Chrome = Barra de Endereços! | Ctrl+H = Substituir no Word, mas Histórico no Chrome! | Ctrl+D = Fonte no Word, mas Favoritos no Chrome!',
  },
];
