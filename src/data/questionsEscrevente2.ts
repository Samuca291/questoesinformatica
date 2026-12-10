import { Question } from '../types';

export const questionsEscrevente2: Question[] = [
  {
    id: 26,
    code: 'VUNESP-2024-TJSP-ESC-REAP-10',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (Reaplicação Capital)',
    topic: 'onedrive',
    subtopic: 'Cofre Pessoal do Microsoft OneDrive',
    enunciado:
      'O Microsoft OneDrive conta com uma pasta denominada Cofre Pessoal, que tem como uma de suas propriedades:',
    options: [
      {
        letter: 'A',
        text: 'armazenar, exclusivamente, arquivos com camada dupla de criptografia.',
        comment:
          'INCORRETA. O Cofre Pessoal armazena quaisquer arquivos comuns (PDF, DOCX, fotos de documentos, planilhas), sem exigir que o arquivo já possua criptografia dupla prévia.',
      },
      {
        letter: 'B',
        text: 'possuir uma camada extra de proteção para seu acesso.',
        comment:
          'CORRETA. O Cofre Pessoal (Personal Vault) é uma área protegida dentro do OneDrive que exige um método forte de autenticação ou segunda etapa de verificação de identidade (como impressão digital, reconhecimento facial, PIN, código via SMS/e-mail ou aplicativo Microsoft Authenticator), oferecendo uma camada extra de segurança além da senha da conta.',
      },
      {
        letter: 'C',
        text: 'ser acessível, exclusivamente, a partir de tablets e celulares.',
        comment:
          'INCORRETA. O Cofre Pessoal pode ser acessado tanto pelo computador (Windows/Explorador de Arquivos e navegadores web) quanto por dispositivos móveis (Android/iOS).',
      },
      {
        letter: 'D',
        text: 'não permitir armazenamento de arquivos maiores do que 1 Megabyte.',
        comment:
          'INCORRETA. Não existe limite de 1 MB por arquivo no Cofre Pessoal; o limite de tamanho segue as cotas gerais do plano OneDrive (e no plano gratuito há limite de até 3 arquivos no Cofre).',
      },
      {
        letter: 'E',
        text: 'armazenar, exclusivamente, arquivos de mídia, como mp4.',
        comment:
          'INCORRETA. O Cofre Pessoal aceita qualquer formato de arquivo (documentos, PDFs, planilhas, imagens, vídeos etc.).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Cofre Pessoal (Personal Vault) no OneDrive = área com CAMADA EXTRA DE PROTEÇÃO (autenticação em duas etapas/biometria), bloqueio automático após inatividade e proibição de compartilhamento direto.',
  },
  {
    id: 27,
    code: 'VUNESP-2024-TJSP-ESC-ORIG-08',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2024 • Escrevente Técnico Judiciário (2ª a 10ª RAJ)',
    topic: 'onedrive',
    subtopic: 'Regras de Compartilhamento e Limites do Cofre Pessoal',
    enunciado:
      'Considerando a pasta denominada Cofre Pessoal, disponibilizada por meio do OneDrive, é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'considerando o modo gratuito do OneDrive, podem ser adicionados até 5 arquivos em Cofre Pessoal.',
        comment:
          'INCORRETA. Pegadinha numérica clássica da VUNESP! No plano gratuito do OneDrive, o limite do Cofre Pessoal é de até 3 arquivos (e não 5). Apenas assinantes Microsoft 365 podem armazenar arquivos ilimitados (dentro do espaço do plano).',
      },
      {
        letter: 'B',
        text: 'uma vez bloqueada, ela é desbloqueada automaticamente após um intervalo de 2 horas.',
        comment:
          'INCORRETA. É exatamente o oposto do ponto de vista de segurança: o Cofre Pessoal BLOQUEIA-SE automaticamente após um período de inatividade (por padrão, 20 minutos na web/PC ou poucos minutos no celular) — jamais se desbloqueia sozinho!',
      },
      {
        letter: 'C',
        text: 'ela não permite o compartilhamento direto de arquivos nela inseridos.',
        comment:
          'CORRETA. Por medida de segurança, arquivos guardados dentro do Cofre Pessoal NÃO podem ser compartilhados diretamente com outras pessoas. Caso deseje compartilhar um arquivo, o usuário precisa primeiro movê-lo para fora do Cofre Pessoal.',
      },
      {
        letter: 'D',
        text: 'ela comporta somente arquivos editados e salvos por meio do Windows Office.',
        comment:
          'INCORRETA. Qualquer tipo de arquivo (PDF, JPEG, ZIP, TXT, Office etc.) pode ser armazenado no Cofre Pessoal.',
      },
      {
        letter: 'E',
        text: 'ela funciona exclusivamente na plataforma Windows.',
        comment:
          'INCORRETA. O Cofre Pessoal funciona na web (qualquer navegador/SO), no Windows e nos aplicativos móveis para Android e iOS.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Três números/regras do Cofre Pessoal que a VUNESP adora: (1) Plano gratuito = máx. 3 arquivos; (2) Bloqueio automático por inatividade (20 min na web/PC); (3) NÃO permite compartilhamento direto!',
  },
  {
    id: 28,
    code: 'VUNESP-2023-TJSP-ESC-GSP-01',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'windows',
    subtopic: 'Explorador de Arquivos e Atalho Ctrl + Z',
    enunciado:
      'Em um computador com Microsoft Windows 11, em sua configuração original, um usuário está com a pasta C:\\TEMP aberta no Explorador de Arquivos, também em sua configuração original, que contém apenas um arquivo, chamado Controle.txt. Esse usuário pressionou as teclas CTRL+Z e o Explorador de Arquivos passou a exibir, na mesma pasta C:\\TEMP, apenas o arquivo Projeto.txt.\n\nAssinale a alternativa correta.',
    visual: {
      type: 'folder-tree',
      caption: 'Pasta C:\\TEMP antes (Controle.txt) e depois de CTRL+Z (Projeto.txt)',
      root: 'C:\\TEMP',
      items: [
        { name: 'Antes de CTRL+Z → Controle.txt (único arquivo)', kind: 'file', depth: 1 },
        { name: 'Depois de CTRL+Z → Projeto.txt (único arquivo)', kind: 'file', depth: 1, selected: true },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'O arquivo Projeto.txt havia sido renomeado para Controle.txt.',
        comment:
          'CORRETA. O atalho Ctrl+Z no Explorador de Arquivos executa a ação "Desfazer". Como antes havia apenas Controle.txt e, após desfazer a última operação, passou a existir apenas Projeto.txt (no mesmo local, substituindo o nome), conclui-se que a última ação do usuário havia sido renomear Projeto.txt para Controle.txt — e o Ctrl+Z desfez essa renomeação.',
      },
      {
        letter: 'B',
        text: 'O arquivo Controle.txt foi enviado para a Lixeira do Windows.',
        comment:
          'INCORRETA. Se o Ctrl+Z tivesse desfeito a criação de Controle.txt, a pasta ficaria vazia — não apareceria Projeto.txt simultaneamente com o desaparecimento de Controle.txt.',
      },
      {
        letter: 'C',
        text: 'O arquivo Controle.txt foi configurado como oculto.',
        comment:
          'INCORRETA. Ctrl+Z desfaz ações de arquivo (mover, copiar, excluir, renomear); ele não oculta arquivos nem faria surgir Projeto.txt.',
      },
      {
        letter: 'D',
        text: 'O arquivo Projeto.txt foi recuperado da Lixeira do Windows.',
        comment:
          'INCORRETA. Se Ctrl+Z apenas restaurasse Projeto.txt da Lixeira, o arquivo Controle.txt continuaria na pasta, resultando em DOIS arquivos na pasta — porém o enunciado diz que passou a exibir APENAS Projeto.txt.',
      },
      {
        letter: 'E',
        text: 'O arquivo Controle.txt foi apagado em definitivo, sem ser enviado para a Lixeira do Windows.',
        comment:
          'INCORRETA. O atalho Ctrl+Z jamais apaga arquivos definitivamente (isso seria Shift+Delete), além de não explicar o surgimento de Projeto.txt.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Ctrl + Z no Explorador de Arquivos desfaz renomeação, movimentação, cópia ou exclusão para a Lixeira (mas NÃO desfaz exclusão definitiva com Shift + Delete!).',
  },
  {
    id: 29,
    code: 'VUNESP-2023-TJSP-ESC-GSP-02',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'word',
    subtopic: 'Mostrar Tudo (¶) — Marcas de Parágrafo, Tabulação e Espaços',
    enunciado:
      'Tem-se o seguinte documento, editado no Microsoft Word 365, em sua configuração original. Considerando que as marcas de parágrafo (Mostrar Tudo) estão ativadas e que os números de 1 a 5 são apenas uma referência às linhas, assinale a alternativa que indica a linha que contém a maior quantidade de espaços em branco entre as palavras Palavra1 e Palavra2.',
    visual: {
      type: 'word-marks',
      caption: 'Documento no MS-Word 365 com o botão Mostrar Tudo (¶) ativado',
      lines: [
        { num: 1, content: 'Palavra1 → Palavra2¶' },
        { num: 2, content: 'Palavra1·Palavra2¶' },
        { num: 3, content: 'Palavra1·····Palavra2¶' },
        { num: 4, content: 'Palavra1 → → Palavra2¶' },
        { num: 5, content: 'Palavra1 → → → Palavra2¶' },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Linha 3.',
        comment:
          'CORRETA. Com o recurso "Mostrar Tudo" (¶) ativado no Word: cada pontinho central (·) representa 1 espaço em branco (barra de espaço); cada seta para a direita (→) representa 1 tecla TAB (tabulação); e o símbolo ¶ representa quebra de parágrafo (Enter). A Linha 3 possui 5 pontos centrais (·····), ou seja, 5 espaços em branco — a maior quantidade entre todas as linhas!',
      },
      {
        letter: 'B',
        text: 'Linha 4.',
        comment:
          'INCORRETA. A Linha 4 possui duas tabulações (→ →), e não espaços em branco produzidos pela barra de espaço.',
      },
      {
        letter: 'C',
        text: 'Linha 2.',
        comment:
          'INCORRETA. A Linha 2 possui apenas 1 espaço em branco (·), menos do que os 5 espaços presentes na Linha 3.',
      },
      {
        letter: 'D',
        text: 'Linha 1.',
        comment:
          'INCORRETA. A Linha 1 contém 1 caractere de tabulação (→), e nenhum espaço simples.',
      },
      {
        letter: 'E',
        text: 'Linha 5.',
        comment:
          'INCORRETA. Pegadinha visual! Embora pareça mais larga na tela, a Linha 5 contém 3 tabulações (→ → →), e não espaços em branco.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Símbolos do botão Mostrar Tudo (¶ — atalho Ctrl + *) no Word: · (ponto) = Espaço; → (seta) = Tabulação (TAB); ¶ = Quebra de parágrafo (Enter); ↵ = Quebra de linha manual (Shift + Enter).',
  },
  {
    id: 30,
    code: 'VUNESP-2023-TJSP-ESC-GSP-03',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Inserção de Colunas e Atualização Automática de Fórmulas',
    enunciado:
      'Tem-se uma planilha criada no Microsoft Excel 365, em sua configuração padrão, onde as colunas A e B (linhas 1 a 5) contêm números cuja soma é 62, e a célula A7 contém a fórmula =SOMA(A1:B5), exibindo assim o valor 62.\n\nUm usuário selecionou a coluna B por completo, clicou com o botão secundário do mouse sobre a letra B e clicou na opção Inserir, inserindo assim uma nova coluna em branco. Em seguida, nessa nova coluna B em branco, o usuário inseriu o valor 1 em todas as células de B1 até B5.\n\nAssinale a alternativa com o conteúdo exibido na célula A7 após as operações descritas no enunciado.',
    visual: {
      type: 'excel',
      caption: 'Estado APÓS inserir nova coluna B e preencher B1:B5 com o valor 1 (antiga coluna B virou C)',
      columns: ['A', 'B (nova)', 'C (antiga B)'],
      rows: [
        { rowNumber: 1, cells: [5, 1, 7] },
        { rowNumber: 2, cells: [6, 1, 8] },
        { rowNumber: 3, cells: [4, 1, 9] },
        { rowNumber: 4, cells: [7, 1, 3] },
        { rowNumber: 5, cells: [7, 1, 6] },
        { rowNumber: 6, cells: ['', '', ''] },
        { rowNumber: 7, cells: ['=SOMA(A1:C5)', '', ''] },
      ],
      highlightCell: 'A7',
    },
    options: [
      {
        letter: 'A',
        text: '29',
        comment:
          'INCORRETA. 29 corresponde apenas à soma dos valores originais da coluna A (5+6+4+7+7), ignorando tanto os novos valores em B quanto os valores deslocados para C.',
      },
      {
        letter: 'B',
        text: '62',
        comment:
          'INCORRETA. A fórmula não permanece congelada em A1:B5! Ao inserir uma coluna DENTRO do intervalo referenciado (em B, empurrando a antiga coluna B para C), o Excel expande automaticamente o intervalo da fórmula de =SOMA(A1:B5) para =SOMA(A1:C5).',
      },
      {
        letter: 'C',
        text: '67',
        comment:
          'CORRETA. Ao clicar com o botão direito sobre a letra B e escolher "Inserir", uma nova coluna em branco surge na posição B e a antiga coluna B desloca-se para a coluna C. Automaticamente, o Excel atualiza a fórmula em A7 de =SOMA(A1:B5) para =SOMA(A1:C5). Quando o usuário digita o valor 1 nas 5 células de B1 até B5, elas passam a integrar o somatório: 62 + 5 × 1 = 67.',
      },
      {
        letter: 'D',
        text: '5',
        comment:
          'INCORRETA. 5 representa apenas a soma dos cinco números "1" inseridos na nova coluna B.',
      },
      {
        letter: 'E',
        text: '34',
        comment:
          'INCORRETA. 34 seria a soma de A1:B5 após a inserção (29 + 5), caso a fórmula NÃO tivesse sido atualizada pelo Excel para A1:C5.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Regra de ouro no Excel: ao inserir uma coluna/linha no meio ou sobre a extremidade final de um intervalo (como inserir na coluna B de A1:B5), o Excel EXPANDE a fórmula automaticamente (para A1:C5)!',
  },
  {
    id: 31,
    code: 'VUNESP-2023-TJSP-ESC-GSP-04',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Funções Aninhadas CONT.SE e MAIOR',
    enunciado:
      'Tem-se a seguinte planilha, criada no Microsoft Excel 365, em sua configuração padrão:\n\nAssinale a alternativa com o resultado correto da função =CONT.SE(A1:C3;MAIOR(A1:C3;1)) ao ser inserida na célula A4.',
    visual: {
      type: 'excel',
      caption: 'Planilha MS-Excel 365',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [8, 7, 11] },
        { rowNumber: 2, cells: [6, 10, 9] },
        { rowNumber: 3, cells: [12, 11, 8] },
        { rowNumber: 4, cells: ['=CONT.SE(...)', '', ''] },
      ],
      highlightCell: 'A4',
    },
    options: [
      {
        letter: 'A',
        text: '1',
        comment:
          'CORRETA. Resolvendo de dentro para fora: 1º) MAIOR(A1:C3;1) retorna o 1º maior valor do intervalo A1:C3, que é 12 (na célula A3). 2º) Substituindo na função externa, temos =CONT.SE(A1:C3;12), que conta quantas células no intervalo A1:C3 possuem valor igual a 12. Como o número 12 aparece uma única vez, o resultado é 1.',
      },
      {
        letter: 'B',
        text: '2',
        comment:
          'INCORRETA. O número 11 aparece 2 vezes (em C1 e B3), mas ele é o 2º maior valor — a fórmula pediu MAIOR(A1:C3;1), que é 12.',
      },
      {
        letter: 'C',
        text: '11',
        comment:
          'INCORRETA. 11 é o 2º maior número da tabela, não uma contagem.',
      },
      {
        letter: 'D',
        text: '9',
        comment:
          'INCORRETA. 9 é a quantidade total de células no intervalo A1:C3, mas CONT.SE só conta as células que atendem ao critério (=12).',
      },
      {
        letter: 'E',
        text: '12',
        comment:
          'INCORRETA. 12 é apenas o resultado interno de MAIOR(A1:C3;1). A função externa é CONT.SE, que retorna a QUANTIDADE de ocorrências do critério 12 (e não o valor 12).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Em funções aninhadas no Excel, resolva sempre DE DENTRO PARA FORA! Primeiro o critério MAIOR(A1:C3;1) = 12; depois CONT.SE(A1:C3; 12) = quantas vezes 12 aparece.',
  },
  {
    id: 32,
    code: 'VUNESP-2023-TJSP-ESC-GSP-05',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Funções de Data — Função DIA()',
    enunciado:
      'Considere a seguinte planilha, criada no Microsoft Excel 365, em sua configuração original, com as células A1 e B1 formatadas como data.\n\nAo inserir na célula A2 a fórmula =DIA(B1)-DIA(A1), o resultado será:',
    visual: {
      type: 'excel',
      caption: 'Planilha com datas formatadas em A1 e B1',
      columns: ['A', 'B'],
      rows: [
        { rowNumber: 1, cells: ['20/03/2023', '20/04/2023'] },
        { rowNumber: 2, cells: ['=DIA(B1)-DIA(A1)', ''] },
      ],
      highlightCell: 'A2',
    },
    options: [
      {
        letter: 'A',
        text: '1',
        comment:
          'INCORRETA. 1 seria o resultado de =MÊS(B1)-MÊS(A1) (4 - 3 = 1), pois a diferença entre os meses é 1.',
      },
      {
        letter: 'B',
        text: '20',
        comment:
          'INCORRETA. 20 é o valor retornado individualmente por DIA(B1) ou por DIA(A1), antes da subtração.',
      },
      {
        letter: 'C',
        text: '4',
        comment:
          'INCORRETA. 4 corresponde apenas ao número do mês de B1 (=MÊS(B1)).',
      },
      {
        letter: 'D',
        text: '31',
        comment:
          'INCORRETA. Pegadinha brilhante da VUNESP! 31 seria o resultado da subtração direta de datas (=B1-A1) ou da função =DIAS(B1;A1), que calcula quantos dias existem entre 20/03 e 20/04. Mas a fórmula usou DIA() no singular!',
      },
      {
        letter: 'E',
        text: '0',
        comment:
          'CORRETA. A função =DIA(data) extrai apenas o número do dia do mês (um inteiro de 1 a 31). Logo: DIA(20/04/2023) = 20, e DIA(20/03/2023) = 20. Fazendo a subtração: 20 - 20 = 0!',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Atenção máxima à diferença no Excel: =DIA(data) extrai o dia do mês (1 a 31); já =DIAS(data_fim; data_início) ou =B1-A1 calcula a diferença total de dias entre duas datas!',
  },
  {
    id: 33,
    code: 'VUNESP-2023-TJSP-ESC-GSP-06',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'teams',
    subtopic: 'Estrutura Padrão de uma Equipe e Canal Geral',
    enunciado:
      'Ao criar uma equipe no Microsoft Teams, em sua configuração original, é criado automaticamente o canal "Geral" contendo, por padrão, 2 guias (recursos) principais ao lado do nome do canal na parte superior.\n\nAssinale a alternativa que apresenta corretamente esses 2 recursos padrão.',
    options: [
      {
        letter: 'A',
        text: 'Word e Excel.',
        comment:
          'INCORRETA. Aplicativos como Word e Excel podem ser integrados ou adicionados como novas guias (via botão "+"), mas não são as duas guias padrão criadas automaticamente no canal.',
      },
      {
        letter: 'B',
        text: 'Postagens e Arquivos.',
        comment:
          'CORRETA. Ao criar uma nova equipe no Microsoft Teams (versão atual / configuração original), todo canal — começando pelo canal Geral — nasce com duas guias padrão essenciais: "Postagens" (para conversas e comunicados do canal) e "Arquivos" (para compartilhamento e coautoria de documentos via SharePoint).',
      },
      {
        letter: 'C',
        text: 'Postagens e Membros.',
        comment:
          'INCORRETA. O gerenciamento de membros fica nas opções da Equipe ("Gerenciar equipe"), e não como uma guia padrão ao lado de Postagens.',
      },
      {
        letter: 'D',
        text: 'Arquivos e Membros.',
        comment:
          'INCORRETA. "Membros" não é uma guia padrão do canal, e faltou a guia "Postagens".',
      },
      {
        letter: 'E',
        text: 'Wiki e Arquivos.',
        comment:
          'INCORRETA. A guia "Wiki" foi descontinuada pela Microsoft como guia padrão em novas equipes (substituída pelo OneNote opcional), deixando "Postagens" e "Arquivos" como os dois recursos padrão.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'No MS-Teams atual, toda equipe nasce com o canal "Geral" e as duas guias padrão: POSTAGENS e ARQUIVOS (o antigo "Wiki" foi aposentado pela Microsoft!).',
  },
  {
    id: 34,
    code: 'VUNESP-2023-TJSP-ESC-GSP-07',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Grande SP — 1ª RAJ)',
    topic: 'onedrive',
    subtopic: 'Ícones de Status do OneDrive no Explorador de Arquivos',
    enunciado:
      'Têm-se 3 arquivos em um computador com Microsoft Windows 11, com o status do OneDrive exibido no Explorador de Arquivos, todos em sua configuração padrão, conforme representado abaixo.\n\nAssinale a alternativa com o(s) arquivo(s) que NÃO consome(m) espaço em disco nesse computador.',
    visual: {
      type: 'onedrive-status',
      caption: 'Explorador de Arquivos do Windows 11 — Coluna Status do OneDrive',
      files: [
        { name: 'Atividades.txt', size: '18 KB', status: 'cloud', statusLabel: 'Nuvem azul (Apenas online)' },
        { name: 'Contrato.docx', size: '245 KB', status: 'local-check', statusLabel: 'Círculo branco c/ check verde' },
        { name: 'Financeiro.xlsx', size: '512 KB', status: 'always-keep', statusLabel: 'Círculo verde sólido c/ check branco' },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Contrato.docx, apenas.',
        comment:
          'INCORRETA. O ícone de círculo branco com contorno e marca de seleção verde indica "Disponível neste dispositivo" — o arquivo já foi baixado e CONSOME espaço no disco local.',
      },
      {
        letter: 'B',
        text: 'Atividades.txt e Contrato.docx, apenas.',
        comment:
          'INCORRETA. Embora Atividades.txt não consuma espaço (nuvem azul), Contrato.docx já está baixado localmente e ocupa espaço no disco.',
      },
      {
        letter: 'C',
        text: 'Contrato.docx e Financeiro.xlsx, apenas.',
        comment:
          'INCORRETA. É exatamente o inverso do pedido: esses dois arquivos SÃO os que consomem espaço em disco no computador.',
      },
      {
        letter: 'D',
        text: 'Atividades.txt, apenas.',
        comment:
          'CORRETA. O ícone de nuvem azul vazada ao lado de Atividades.txt indica o status "Disponível somente online" (Arquivos sob Demanda): o arquivo reside apenas na nuvem do OneDrive e NÃO ocupa espaço no disco do computador até ser aberto.',
      },
      {
        letter: 'E',
        text: 'Financeiro.xlsx, apenas.',
        comment:
          'INCORRETA. O ícone de círculo verde preenchido com marca branca indica "Sempre disponível neste dispositivo", ou seja, mantido permanentemente baixado no disco (consumindo espaço).',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Decore os 3 ícones do OneDrive no Windows: ☁️ Nuvem azul = SÓ ONLINE (não ocupa disco; exige download ao abrir); ⚪✓ Check verde fundo branco = Baixado localmente (ocupa disco; pode ser liberado); 🟢✓ Check branco fundo verde = SEMPRE NO DISCO (ocupa disco; funciona offline sempre).',
  },
  {
    id: 35,
    code: 'VUNESP-2023-TJSP-ESC-CAP-01',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'windows',
    subtopic: 'Configurações → Sistema → Área de Transferência',
    enunciado:
      'Um usuário de um computador com o sistema operacional Windows 10, em sua configuração padrão, selecionou: botão Iniciar > Configurações > Sistema > Área de Transferência. Algumas opções são exibidas e podem ser ativadas ou desativadas, dentre elas:',
    options: [
      {
        letter: 'A',
        text: 'o salvamento diário, em um arquivo enviado por e-mail ao usuário, de todo o conteúdo da Área de Transferência.',
        comment:
          'INCORRETA. O Windows não envia o conteúdo da Área de Transferência por e-mail diariamente.',
      },
      {
        letter: 'B',
        text: 'a edição de mensagens (e-mails) a serem enviadas, e que ficam na Área de Transferência até que a conexão com a Internet seja estabelecida.',
        comment:
          'INCORRETA. Mensagens aguardando conexão ficam na "Caixa de Saída" do cliente de e-mail, sem relação com a Área de Transferência do Windows.',
      },
      {
        letter: 'C',
        text: 'o emprego de senha para se utilizar a Área de Transferência.',
        comment:
          'INCORRETA. Não existe recurso de senha específica para utilizar a Área de Transferência em Configurações → Sistema → Área de Transferência.',
      },
      {
        letter: 'D',
        text: 'a criptografia do conteúdo da Área de Transferência.',
        comment:
          'INCORRETA. Não há chave de ativação de "criptografia da Área de Transferência" nessa tela de configurações do Windows 10.',
      },
      {
        letter: 'E',
        text: 'que o histórico da Área de Transferência seja salvo para que itens nela presentes possam ser utilizados em outro momento.',
        comment:
          'CORRETA. Em Configurações → Sistema → Área de Transferência no Windows 10/11, a principal chave é "Histórico da área de transferência" ("Salve vários itens na área de transferência para usar depois. Pressione a tecla do logotipo do Windows + V para exibir o histórico e colar a partir dele."), além de "Sincronizar entre dispositivos" e "Limpar dados da área de transferência".',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Em Configurações → Sistema → Área de Transferência (Win 10/11), há três opções principais: (1) Histórico da área de transferência; (2) Sincronizar entre dispositivos; (3) Limpar dados da área de transferência.',
  },
  {
    id: 36,
    code: 'VUNESP-2023-TJSP-ESC-CAP-02',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'word',
    subtopic: 'Guia Inserir — Grupos de Elementos Gráficos SmartArt',
    enunciado:
      'No MS-Word, presente no Microsoft-365 (tendo como referência a versão 2016), é possível inserir objetos, como um SmartArt, em um documento em edição. São exemplos de grupos (categorias) de SmartArts presentes no MS-Word:',
    options: [
      {
        letter: 'A',
        text: 'Processo e Hierarquia.',
        comment:
          'CORRETA. Ao acessar Inserir → Ilustrações → SmartArt no MS-Word, as categorias exibidas na janela "Escolher um Elemento Gráfico SmartArt" são: Tudo, Lista, Processo, Ciclo, Hierarquia, Relação, Matriz, Pirâmide e Imagem. Portanto, Processo e Hierarquia são categorias autênticas!',
      },
      {
        letter: 'B',
        text: 'Lista e Tabela.',
        comment:
          'INCORRETA. "Lista" é uma categoria de SmartArt, mas "Tabela" é um botão/recurso próprio da guia Inserir, não uma categoria de SmartArt.',
      },
      {
        letter: 'C',
        text: 'Imagem e Som.',
        comment:
          'INCORRETA. "Imagem" é uma categoria de SmartArt, mas não existe categoria "Som".',
      },
      {
        letter: 'D',
        text: 'Matriz e Vetor.',
        comment:
          'INCORRETA. "Matriz" existe no SmartArt, mas "Vetor" não é categoria de SmartArt.',
      },
      {
        letter: 'E',
        text: 'Relação e Conjunto.',
        comment:
          'INCORRETA. "Relação" existe no SmartArt, mas "Conjunto" não existe.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Mnemônico das 8 categorias do SmartArt (Cai TODO ANO na VUNESP!): LI-PRO-CI-HI-RE-MA-PI-IM → Lista, Processo, Ciclo, Hierarquia, Relação, Matriz, Pirâmide, Imagem.',
  },
  {
    id: 37,
    code: 'VUNESP-2023-TJSP-ESC-CAP-03',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'excel',
    subtopic: 'Funções Lógicas SE e E',
    enunciado:
      'Considere a seguinte planilha editada no MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016).\n\nCaso na célula A5 seja inserida a fórmula =SE(E((A1>A2);(B1>B2));C1+C2;C3+C4), o resultado produzido nessa célula será:',
    visual: {
      type: 'excel',
      caption: 'Planilha oficial da prova TJ-SP 2023 (Capital)',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [12, 2, 6] },
        { rowNumber: 2, cells: [8, 2, 1] },
        { rowNumber: 3, cells: [7, 0, 3] },
        { rowNumber: 4, cells: [6, 4, 5] },
        { rowNumber: 5, cells: ['=SE(...)', '', ''] },
      ],
      highlightCell: 'A5',
    },
    options: [
      {
        letter: 'A',
        text: '15',
        comment:
          'INCORRETA. 15 corresponde à soma total da coluna C (6+1+3+5 = 15), não ao resultado da condição lógica.',
      },
      {
        letter: 'B',
        text: '8',
        comment:
          'CORRETA. Vamos avaliar o teste lógico E((A1>A2);(B1>B2)):\n• A1 > A2 → 12 > 8 → VERDADEIRO.\n• B1 > B2 → 2 > 2 → FALSO! (2 não é maior que 2, é igual!).\nNa função E(), basta UM argumento ser FALSO para o resultado lógico ser FALSO. Assim, a função SE executa o 3º argumento (valor_se_falso): C3 + C4 = 3 + 5 = 8.',
      },
      {
        letter: 'C',
        text: '7',
        comment:
          'INCORRETA. 7 seria o resultado do 2º argumento (C1 + C2 = 6 + 1 = 7), caso o candidato se distraísse e considerasse 2 > 2 como verdadeiro.',
      },
      {
        letter: 'D',
        text: '10',
        comment:
          'INCORRETA. 10 seria a soma de A1+A2? Não (20), ou B4+C1 (4+6 = 10) — valor distrator sem correspondência com os ramos da função SE.',
      },
      {
        letter: 'E',
        text: '12',
        comment:
          'INCORRETA. 12 é apenas o valor isolado da célula A1.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'A função E() exige que TODOS os testes sejam VERDADEIROS; a função OU() precisa de apenas UM VERDADEIRO. Cuidado clássico: 2 > 2 é FALSO (só seria verdadeiro com ">=")!',
  },
  {
    id: 38,
    code: 'VUNESP-2023-TJSP-ESC-CAP-04',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'excel',
    subtopic: 'Guia Layout da Página — Área de Impressão',
    enunciado:
      'No MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016), por meio da guia Layout da Página, tem-se o botão Área de Impressão, que permite, diretamente por meio dele, duas ações:',
    options: [
      {
        letter: 'A',
        text: 'Definir área de impressão; Limpar área de impressão.',
        comment:
          'CORRETA. Ao clicar no botão "Área de Impressão" (guia Layout da Página → grupo Configurar Página), o menu suspenso exibe exatamente duas ações diretas: "Definir área de impressão" (restringe a impressão apenas às células selecionadas) e "Limpar área de impressão" (remove a restrição, voltando a imprimir toda a planilha).',
      },
      {
        letter: 'B',
        text: 'Impressão para arquivo; Impressão em rede.',
        comment:
          'INCORRETA. A escolha de impressora em rede ou saída para arquivo/PDF é feita na tela Arquivo → Imprimir, não no botão Área de Impressão.',
      },
      {
        letter: 'C',
        text: 'Preencher área de impressão; Completar área de impressão.',
        comment:
          'INCORRETA. Opções fictícias criadas como distratores pela banca.',
      },
      {
        letter: 'D',
        text: 'Impressão completa; Impressão personalizada.',
        comment:
          'INCORRETA. "Impressão personalizada" é nomenclatura da tela Arquivo → Imprimir (muito associada ao MS-Word), e não do botão Área de Impressão do Excel.',
      },
      {
        letter: 'E',
        text: 'Impressão colorida; Impressão em preto e branco.',
        comment:
          'INCORRETA. A opção "Preto e branco" fica dentro da caixa de diálogo Configurar Página (aba Planilha) ou propriedades da impressora, não no botão Área de Impressão.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Excel → Guia Layout da Página → Configurar Página → botão "Área de Impressão" tem APENAS duas opções: (1) Definir área de impressão; (2) Limpar área de impressão.',
  },
  {
    id: 39,
    code: 'VUNESP-2023-TJSP-ESC-CAP-05',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'email',
    subtopic: 'Envio sem Campo Para, com Cc, Cco e Anexo',
    enunciado:
      'Um usuário de um computador enviou um e-mail utilizando um programa típico para essa finalidade, como o Gmail. Esse e-mail continha um arquivo anexado de nome texto.pdf, e os destinatários foram: Cc: a@empresa.com, e Cco: b@empresa.com e c@empresa.com.\n\nSobre esse envio, tem-se que:',
    visual: {
      type: 'email-header',
      caption: 'E-mail enviado via Gmail (campo Para deixado em branco)',
      to: '(vazio)',
      cc: 'a@empresa.com',
      cco: 'b@empresa.com, c@empresa.com',
      attachment: 'texto.pdf',
    },
    options: [
      {
        letter: 'A',
        text: 'A mensagem e o texto.pdf foram entregues a a@empresa.com, b@empresa.com e c@empresa.com. a@empresa.com sabe que b@empresa.com e c@empresa.com receberam a mensagem e o texto.pdf.',
        comment:
          'INCORRETA. Todos recebem a mensagem e o anexo, PORÉM a@empresa.com NÃO sabe que b@empresa.com e c@empresa.com receberam, pois eles estavam em Cco (Cópia Oculta).',
      },
      {
        letter: 'B',
        text: 'A mensagem foi entregue a a@empresa.com. b@empresa.com e c@empresa.com receberam o texto.pdf, mas não receberam a mensagem.',
        comment:
          'INCORRETA. Não existe envio separado só do anexo sem a mensagem: todos os destinatários (Para, Cc e Cco) recebem o corpo da mensagem E todos os anexos.',
      },
      {
        letter: 'C',
        text: 'A mensagem e o texto.pdf foram entregues a a@empresa.com, b@empresa.com e c@empresa.com. a@empresa.com não sabe que a mensagem e o texto.pdf também foram entregues a b@empresa.com e c@empresa.com.',
        comment:
          'CORRETA. Primeiro: é perfeitamente válido enviar um e-mail com o campo "Para" vazio, desde que haja ao menos um destinatário em "Cc" ou "Cco". Segundo: TODOS os destinatários (inclusive em Cco) recebem tanto o texto quanto o anexo (texto.pdf). Terceiro: a@empresa.com (Cc) não enxerga b@empresa.com nem c@empresa.com (Cco).',
      },
      {
        letter: 'D',
        text: 'A mensagem não foi enviada, pois a opção Cco: permite a especificação de um único destinatário. Uma mensagem de erro foi exibida.',
        comment:
          'INCORRETA. O campo Cco aceita múltiplos destinatários (na verdade, é muito utilizado justamente para enviar comunicados em massa ocultando a lista de e-mails).',
      },
      {
        letter: 'E',
        text: 'A mensagem foi entregue a a@empresa.com, b@empresa.com e c@empresa.com. O texto.pdf foi entregue exclusivamente a a@empresa.com.',
        comment:
          'INCORRETA. Anexos são entregues igualmente a todos os destinatários dos campos Para, Cc e Cco.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Fique atento a dois mitos derrubados pela VUNESP: (1) É POSSÍVEL enviar e-mail com o campo "Para" vazio se houver Cc ou Cco; (2) Anexos vão para TODOS os destinatários, inclusive os de Cco!',
  },
  {
    id: 40,
    code: 'VUNESP-2023-TJSP-ESC-CAP-06',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'internet',
    subtopic: 'Operadores de Refinamento de Pesquisa (Google)',
    enunciado:
      'Na Internet, é possível refinar as pesquisas em mecanismos de busca como o Google. Por exemplo, utilizando a barra de pesquisa no navegador Google Chrome, tem-se que, ao se digitar',
    options: [
      {
        letter: 'A',
        text: 'related:empresax.com.br<Enter>, será realizada uma busca excluindo da pesquisa o site empresax.com.br.',
        comment:
          'INCORRETA. O operador "related:" busca sites RELACIONADOS (similares) ao domínio informado, e não exclui o site (para excluir usa-se o sinal de menos: -site:empresax.com.br).',
      },
      {
        letter: 'B',
        text: 'maior * do Brasil<Enter>, será realizada uma pesquisa quando não se sabe a palavra a se colocar após maior.',
        comment:
          'CORRETA. No Google, o asterisco (*) funciona como caractere curinga (marcador de posição) para palavras desconhecidas ou variáveis dentro de uma expressão — por exemplo, "maior * do Brasil" encontra "maior rio do Brasil", "maior estado do Brasil", "maior tribunal do Brasil" etc.',
      },
      {
        letter: 'C',
        text: 'velocidade do jaguar >carro<Enter>, exclui-se da pesquisa a palavra carro.',
        comment:
          'INCORRETA. O símbolo para excluir uma palavra da pesquisa no Google é o hífen / sinal de menos (-) colado antes do termo (ex.: velocidade do jaguar -carro), e não o sinal ">".',
      },
      {
        letter: 'D',
        text: 'smartphone$5000<Enter>, realiza-se a pesquisa de preço do produto smartphone com valores superiores a 5.000 reais.',
        comment:
          'INCORRETA. O cifrão ($) pesquisa preços específicos naquela moeda/valor (ex.: smartphone $5000 ou R$5000) ou faixas com dois pontos (R$3000..R$5000), não "valores superiores a 5.000".',
      },
      {
        letter: 'E',
        text: 'site:empresax.com.br<Enter>, será realizada uma busca em todos os sites que citam a empresax.com.br, exceto ela própria.',
        comment:
          'INCORRETA. É exatamente o contrário: o operador "site:" restringe a pesquisa para buscar APENAS dentro do site empresax.com.br.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Operadores clássicos do Google na VUNESP: "frase" (exata) | -termo (exclui) | * (palavra desconhecida) | site:dominio (busca só dentro do site) | related:dominio (sites parecidos) | filetype:pdf (tipo de arquivo).',
  },
  {
    id: 41,
    code: 'VUNESP-2023-TJSP-ESC-CAP-07',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'teams',
    subtopic: 'Limites do Microsoft Teams (Versão Gratuita vs Paga)',
    enunciado:
      'A Microsoft disponibiliza versões distintas do software Microsoft Teams, incluindo a versão gratuita e planos pagos/Premium. Considerando a política da Microsoft avaliada pela banca, é correto afirmar que a versão',
    options: [
      {
        letter: 'A',
        text: 'gratuita tem limitação de até 50 mensagens no chat.',
        comment:
          'INCORRETA. Mesmo na versão gratuita do Microsoft Teams, o envio de mensagens de chat é ilimitado.',
      },
      {
        letter: 'B',
        text: 'Premium permite a realização de reuniões de, no máximo, 6 horas.',
        comment:
          'INCORRETA. Nos planos pagos/Premium do Teams, as reuniões podem durar até 30 horas (e não apenas 6 horas).',
      },
      {
        letter: 'C',
        text: 'gratuita permite a realização de reuniões em grupo de até 120 minutos.',
        comment:
          'INCORRETA. Na versão gratuita do MS-Teams, o limite de duração para reuniões em grupo é de 60 minutos (1 hora), e não 120 minutos.',
      },
      {
        letter: 'D',
        text: 'Premium suporta até 500 participantes em uma reunião padrão.',
        comment:
          'INCORRETA. Reuniões padrão dos planos pagos do Teams suportam até 300 participantes (ou até 1.000 em planos Enterprise E3/E5 / Premium, não 500).',
      },
      {
        letter: 'E',
        text: 'gratuita suporta até 100 participantes em uma reunião.',
        comment:
          'CORRETA. De acordo com a tabela oficial de planos da Microsoft (cobrada literalmente pela VUNESP): a versão gratuita do Teams suporta reuniões em grupo com até 100 participantes e duração máxima de 60 minutos, com chat ilimitado e 5 GB de armazenamento em nuvem por usuário.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Guarde os números oficiais do MS-Teams Gratuito na VUNESP: até 100 participantes por reunião | até 60 minutos por reunião em grupo | chat ILIMITADO | 5 GB de armazenamento.',
  },
  {
    id: 42,
    code: 'VUNESP-2023-TJSP-ESC-CAP-08',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'teams',
    subtopic: 'Agendamento de Reuniões Periódicas (Recorrência)',
    enunciado:
      'O agendamento de reuniões no Microsoft Teams pode ser feito de modo que se tenham reuniões agendadas de forma periódica (recorrente). Assim, o Teams, além de agendamentos personalizados, tem um conjunto de períodos predeterminados, composto, dentre eles, por reuniões a serem agendadas:',
    options: [
      {
        letter: 'A',
        text: 'De hora em hora e Anualmente.',
        comment:
          'INCORRETA. "Anualmente" existe, mas NÃO existe a opção predeterminada "De hora em hora" no menu de recorrência do Teams.',
      },
      {
        letter: 'B',
        text: 'Diariamente e Semanalmente.',
        comment:
          'CORRETA. Ao agendar uma reunião pelo Calendário do Microsoft Teams, o campo de repetição (padrão "Não se repete") traz exatamente estas opções predeterminadas: "Todos os dias da semana (Seg a Sex)", "Diariamente", "Semanalmente", "Mensalmente", "Anualmente" e "Personalizar".',
      },
      {
        letter: 'C',
        text: 'Trimestralmente e Semanalmente.',
        comment:
          'INCORRETA. "Semanalmente" existe, mas "Trimestralmente" não é opção predeterminada (teria de ser configurada em "Personalizar" a cada 3 meses).',
      },
      {
        letter: 'D',
        text: 'Bimestralmente e Todos os dias da semana.',
        comment:
          'INCORRETA. "Todos os dias da semana (Seg a Sex)" existe, mas "Bimestralmente" não está na lista predeterminada.',
      },
      {
        letter: 'E',
        text: 'Um final de semana a cada mês e Diariamente.',
        comment:
          'INCORRETA. "Um final de semana a cada mês" não é uma opção predeterminada no menu de recorrência.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Opções predeterminadas de recorrência no Calendário do MS-Teams: Não se repete | Todos os dias da semana (Seg–Sex) | Diariamente | Semanalmente | Mensalmente | Anualmente | Personalizar.',
  },
  {
    id: 43,
    code: 'VUNESP-2023-TJSP-ESC-CAP-09',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2023 • Escrevente Técnico Judiciário (Capital)',
    topic: 'onedrive',
    subtopic: 'Características e Formas de Acesso ao Microsoft OneDrive',
    enunciado:
      'Com relação ao acesso ao Microsoft OneDrive, é correto afirmar que este apresenta como uma de suas características o seguinte:',
    options: [
      {
        letter: 'A',
        text: 'não permite o compartilhamento de arquivos por ele tratados.',
        comment:
          'INCORRETA. Uma das principais funções do OneDrive é justamente o compartilhamento de arquivos e pastas (por link ou convite por e-mail, com permissão de leitura ou edição).',
      },
      {
        letter: 'B',
        text: 'somente é acessível a partir de dispositivos móveis.',
        comment:
          'INCORRETA. O OneDrive é multiplataforma: pode ser acessado em computadores (Windows, macOS, Linux via navegador) e dispositivos móveis.',
      },
      {
        letter: 'C',
        text: 'necessita de conexão do tipo 5G nos dispositivos.',
        comment:
          'INCORRETA. Funciona em qualquer tipo de conexão com a Internet (Wi-Fi, fibra, cabo, 3G, 4G, 5G) e ainda permite editar arquivos sincronizados localmente em modo offline.',
      },
      {
        letter: 'D',
        text: 'seu acesso não pode ser feito a partir de um tablet.',
        comment:
          'INCORRETA. Tablets (Android ou iPadOS) acessam o OneDrive tanto pelo aplicativo oficial quanto pelo navegador.',
      },
      {
        letter: 'E',
        text: 'o acesso pode ser feito por meio de um navegador Internet.',
        comment:
          'CORRETA. Além do cliente sincronizador integrado ao Windows e dos aplicativos móveis, o Microsoft OneDrive pode ser plenamente acessado via web em qualquer navegador de Internet moderno (onedrive.live.com / portal Microsoft 365).',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Em questões sobre Computação em Nuvem / OneDrive, desconfie imediatamente de palavras restritivas como "somente", "exclusivamente" ou "não permite". A nuvem preza por acesso multiplataforma (inclusive via navegador!).',
  },
  {
    id: 44,
    code: 'VUNESP-2021-TJSP-ESC-01',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'windows',
    subtopic: 'Propriedades e Atributos de Pastas no Windows 10',
    enunciado:
      'No sistema operacional MS-Windows 10, selecionou-se uma pasta com o botão direito do mouse, este em sua configuração padrão, e selecionou-se Propriedades na relação de opções que foi exibida. Na janela que se abriu (aba Geral), há a possibilidade de se escolher os atributos da pasta, que são:',
    options: [
      {
        letter: 'A',
        text: 'Somente escrita e Somente leitura.',
        comment:
          'INCORRETA. Não existe atributo "Somente escrita" na janela Propriedades de pastas do Windows.',
      },
      {
        letter: 'B',
        text: 'Compactada, Criptografada e Protegida.',
        comment:
          'INCORRETA. As opções de compactação e criptografia ficam ocultas dentro do botão "Avançados...", e não existe atributo "Protegida" na aba Geral.',
      },
      {
        letter: 'C',
        text: 'Oculto e Visível.',
        comment:
          'INCORRETA. Existe a caixa de seleção "Oculto" (marcada = oculta; desmarcada = visível), mas não existe uma segunda caixa chamada "Visível".',
      },
      {
        letter: 'D',
        text: 'Somente leitura (arquivos da pasta) e Oculto.',
        comment:
          'CORRETA. Na aba "Geral" da janela Propriedades de uma pasta no Windows 10/11, a seção "Atributos:" apresenta exatamente duas caixas de seleção: "Somente leitura (só se aplica a arquivos da pasta)" e "Oculto" (além do botão "Avançados...").',
      },
      {
        letter: 'E',
        text: 'Compactada e Somente leitura (arquivos da pasta).',
        comment:
          'INCORRETA. "Compactada" não aparece diretamente nos dois checkboxes de Atributos da aba Geral (fica no botão Avançados...).',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Janela Propriedades de Pasta (aba Geral → Atributos) no Windows 10/11: exatamente DOIS atributos diretos — "Somente leitura (só se aplica a arquivos da pasta)" e "Oculto".',
  },
  {
    id: 45,
    code: 'VUNESP-2021-TJSP-ESC-02',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'windows',
    subtopic: 'Área de Transferência do Office vs Windows',
    enunciado:
      'A Área de Transferência do MS-Windows 10, em sua configuração padrão, permite que o conjunto de aplicativos do MS-Office 2016 possa copiar itens de documentos do Office e os cole em outro documento do Office. Em relação à quantidade máxima de itens que podem ser copiados na Área de Transferência do Office (ou no histórico do Windows 10), tem-se que ela',
    options: [
      {
        letter: 'A',
        text: 'é maior ou igual a 100 e inferior a 1 000 itens.',
        comment:
          'INCORRETA. Tanto a Área de Transferência do Microsoft Office (máx. 24 itens) quanto o histórico da Área de Transferência do Windows 10/11 (máx. 25 itens) ficam bem abaixo de 100 itens.',
      },
      {
        letter: 'B',
        text: 'depende do tamanho da memória do computador.',
        comment:
          'INCORRETA. Embora os itens fiquem na memória RAM, a quantidade máxima de entradas no painel é um limite fixo do software (24 no Office; 25 no histórico do Windows).',
      },
      {
        letter: 'C',
        text: 'é maior ou igual a 20 e inferior a 100 itens.',
        comment:
          'CORRETA. A Área de Transferência do Microsoft Office armazena até 24 itens (e o histórico da Área de Transferência do Windows 10/11 armazena até 25 itens). Ambos os valores situam-se na faixa "maior ou igual a 20 e inferior a 100 itens" — forma inteligente usada pela VUNESP para evitar divergências entre 24 e 25!',
      },
      {
        letter: 'D',
        text: 'depende do tamanho do disco do computador.',
        comment:
          'INCORRETA. A Área de Transferência opera em memória principal (RAM) e possui limite fixo de itens, não dependendo da capacidade do HD/SSD.',
      },
      {
        letter: 'E',
        text: 'é maior ou igual a 1 000 itens.',
        comment:
          'INCORRETA. O limite é de 24 itens no Office (25 no Windows), muito inferior a 1 000.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Decore os números mágicos da Área de Transferência: Microsoft Office = até 24 itens | Histórico do Windows 10/11 (Win+V) = até 25 itens (limite de 4 MB por item).',
  },
  {
    id: 46,
    code: 'VUNESP-2021-TJSP-ESC-03',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'word',
    subtopic: 'Efeitos de Fonte (Sobrescrito, Subscrito, Tachado, Versalete)',
    enunciado:
      'Um usuário do MS-Word 2016, em português e na sua configuração padrão, selecionou uma palavra de um parágrafo que estava com estilo normal de fonte. A seguir, com essa palavra selecionada, escolheu, na guia Página Inicial, grupo Fonte, um efeito de fonte que deixou essa palavra com letras bem pequenas acima da linha de texto.\n\nO efeito selecionado foi o',
    options: [
      {
        letter: 'A',
        text: 'Sobrescrito.',
        comment:
          'CORRETA. O efeito Sobrescrito (ícone x² — atalho Ctrl + Shift + +) exibe letras bem pequenas ACIMA da linha base do texto (muito usado em expoentes matemáticos como m² ou ordinais como 1º).',
      },
      {
        letter: 'B',
        text: 'Subscrito.',
        comment:
          'INCORRETA. O efeito Subscrito (ícone x₂ — atalho Ctrl + =) coloca letras bem pequenas ABAIXO da linha base do texto (como em fórmulas químicas: H₂O).',
      },
      {
        letter: 'C',
        text: 'Tachado.',
        comment:
          'INCORRETA. Tachado (ícone abc riscado) traça uma linha horizontal cortando o meio das letras.',
      },
      {
        letter: 'D',
        text: 'Todas em maiúsculas.',
        comment:
          'INCORRETA. Converte todas as letras para caixa alta no tamanho padrão da fonte, sem elevá-las acima da linha.',
      },
      {
        letter: 'E',
        text: 'Versalete.',
        comment:
          'INCORRETA. Versalete exibe as letras minúsculas com o formato de letras maiúsculas em tamanho reduzido, mantendo-as alinhadas na linha normal do texto (não acima dela).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Macete infalível: SOBREscrito = SOBRE (acima da linha, x²); SUBscrito = SUB (abaixo da linha, H₂O); Tachado = riscado ao meio; Versalete = minúsculas com cara de maiúsculas menores.',
  },
  {
    id: 47,
    code: 'VUNESP-2021-TJSP-ESC-04',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'word',
    subtopic: 'Configuração de Impressão — Impressão Personalizada',
    enunciado:
      'Deseja-se, no MS-Word 2016, em português e na sua configuração padrão, imprimir um documento que possui mais de 20 páginas. Ao se navegar no aplicativo via Arquivo > Imprimir, pode-se configurar a impressão. Em particular, a opção de configuração Impressão Personalizada permite, por exemplo,',
    options: [
      {
        letter: 'A',
        text: 'configurar uma marca d’água no documento a ser impresso.',
        comment:
          'INCORRETA. Marca d’água é inserida na guia Design → grupo Plano de Fundo da Página, não na opção Impressão Personalizada.',
      },
      {
        letter: 'B',
        text: 'inserir numeração de páginas no documento a ser impresso.',
        comment:
          'INCORRETA. Número de página é configurado em Inserir → grupo Cabeçalho e Rodapé.',
      },
      {
        letter: 'C',
        text: 'imprimir somente as páginas e/ou intervalo de páginas digitadas no quadro "Páginas:".',
        comment:
          'CORRETA. Em Arquivo → Imprimir → Configurações → Impressão Personalizada, o usuário pode especificar exatamente quais páginas ou intervalos deseja imprimir no campo "Páginas:" — usando vírgula para páginas avulsas e hífen para intervalos contínuos (ex.: "1, 3, 5-12").',
      },
      {
        letter: 'D',
        text: 'colocar uma cor de fundo no documento a ser impresso.',
        comment:
          'INCORRETA. Cor da Página fica na guia Design → grupo Plano de Fundo da Página.',
      },
      {
        letter: 'E',
        text: 'inserir data de impressão no documento a ser impresso.',
        comment:
          'INCORRETA. Data e hora são inseridas no corpo ou cabeçalho/rodapé via guia Inserir → grupo Texto.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Na caixa "Páginas:" da Impressão Personalizada no Word: vírgula (,) ou ponto e vírgula (;) separa páginas avulsas (ex: 1,5 = páginas 1 e 5); hífen (-) define intervalo contínuo (ex: 3-6 = páginas 3, 4, 5 e 6).',
  },
  {
    id: 48,
    code: 'VUNESP-2021-TJSP-ESC-05',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'excel',
    subtopic: 'Função CONCATENAR e Sintaxe de Textos',
    enunciado:
      'No MS-Excel 2016, em português e na sua configuração padrão, elaborou-se a seguinte planilha, contendo as atividades a serem desenvolvidas em uma empresa, as descrições dessas atividades e o responsável por cada atividade.\n\nDeseja-se inserir, na célula D2, uma fórmula que junte os conteúdos das células B2 e C2, que devem ficar separados pelo caractere \'-\', gerando o seguinte resultado em D2: Planejamento-André\n\nA fórmula que, se inserida na célula D2, produz esse resultado é:',
    visual: {
      type: 'excel',
      caption: 'Planilha de Atividades — TJ-SP 2021',
      columns: ['A', 'B', 'C', 'D'],
      rows: [
        { rowNumber: 1, cells: ['Cód.', 'Descrição', 'Responsável', 'Resumo'] },
        { rowNumber: 2, cells: [1, 'Planejamento', 'André', 'Planejamento-André'] },
        { rowNumber: 3, cells: [2, 'Execução', 'Beatriz', ''] },
      ],
      highlightCell: 'D2',
    },
    options: [
      {
        letter: 'A',
        text: '=CONCATENAR(B2-C2)',
        comment:
          'INCORRETA. Sem aspas nem ponto e vírgula, o Excel interpreta "B2-C2" como uma subtração matemática entre dois textos, resultando no erro #VALOR!.',
      },
      {
        letter: 'B',
        text: '=CONCATENAR(B2;"-";C2)',
        comment:
          'CORRETA. No Excel em português, os argumentos de funções são separados por ponto e vírgula (;) e cadeias de texto literais (como o hífen) devem vir obrigatoriamente entre aspas duplas ("-"). Assim, =CONCATENAR(B2;"-";C2) retorna exatamente "Planejamento-André" (equivalente a =B2&"-"&C2).',
      },
      {
        letter: 'C',
        text: '=SOMASE(B2-C2)',
        comment:
          'INCORRETA. SOMASE soma números mediante critério; não junta textos, além da sintaxe inválida.',
      },
      {
        letter: 'D',
        text: '=SOMASE(B2;"-";C2)',
        comment:
          'INCORRETA. SOMASE realiza soma condicional numérica, não concatenação de texto.',
      },
      {
        letter: 'E',
        text: '=CONCATENAR(B2,-,C2)',
        comment:
          'INCORRETA. Comete dois erros de sintaxe no Excel em português: usa vírgula (,) em vez de ponto e vírgula (;) para separar argumentos e não coloca o hífen entre aspas duplas.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'No Excel em português: argumentos SEMPRE separados por ponto e vírgula (;) e textos fixos SEMPRE entre aspas duplas ("-"). Lembre-se também do operador "&": =B2&"-"&C2 faz a mesma coisa!',
  },
  {
    id: 49,
    code: 'VUNESP-2018-TJSP-ESC-INT-01',
    year: 2018,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2018 • Escrevente Técnico Judiciário (Interior)',
    topic: 'excel',
    subtopic: 'Funções SE, MAIOR e MENOR com Operador Diferente (<>)',
    enunciado:
      'Considere a seguinte tabela, editada no MS-Excel 2016 (versão em português e em sua configuração padrão).\n\nSuponha, ainda, que a fórmula a seguir tenha sido digitada na célula D6:\n=SE(MENOR(A1:C4;5)<>MAIOR(A1:C4;6);MENOR(A2:B3;2);MAIOR(A1:B4;3))\n\nO resultado produzido em D6 é:',
    visual: {
      type: 'excel',
      caption: 'Planilha oficial da prova TJ-SP 2018 (Interior)',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [2, 3, 4] },
        { rowNumber: 2, cells: [1, 2, 8] },
        { rowNumber: 3, cells: [5, 5, 6] },
        { rowNumber: 4, cells: [10, 11, 12] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: '12',
        comment:
          'INCORRETA. 12 é o maior valor absoluto da tabela (C4), mas não corresponde a nenhum dos ramos da fórmula.',
      },
      {
        letter: 'B',
        text: '3',
        comment:
          'INCORRETA. 3 seria o resultado de MENOR(A2:B3;2) se o candidato esquecesse o segundo número 2 ou lesse o intervalo errado.',
      },
      {
        letter: 'C',
        text: '2',
        comment:
          'CORRETA. Passo 1 — Ordenando todos os 12 valores de A1:C4 em ordem crescente: 1, 2, 2, 3, 4, 5, 5, 6, 8, 10, 11, 12.\n• MENOR(A1:C4;5) = 5º menor = 4.\n• MAIOR(A1:C4;6) = contando do maior para o menor (12, 11, 10, 8, 6, 5) → 6º maior = 5.\nPasso 2 — Teste lógico: 4 <> 5 (4 é diferente de 5?) → VERDADEIRO!\nPasso 3 — Ramo VERDADEIRO: MENOR(A2:B3;2). O subintervalo A2:B3 contém {1, 2, 5, 5}. O 2º menor valor é exatamente 2.',
      },
      {
        letter: 'D',
        text: '1',
        comment:
          'INCORRETA. 1 é o 1º menor valor do intervalo A2:B3, enquanto a fórmula solicita o 2º menor (MENOR(A2:B3;2)).',
      },
      {
        letter: 'E',
        text: '11',
        comment:
          'INCORRETA. 11 é o maior valor de A1:B4 (B4), e o 3º maior de A1:B4 seria 5 (ramo FALSO, que nem sequer foi executado).',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Operador "<>" no Excel significa DIFERENTE DE (≠). E sempre anote a lista ordenada inteira com repetições antes de achar o k-ésimo MAIOR ou MENOR!',
  },
  {
    id: 50,
    code: 'VUNESP-2017-TJSP-ESC-CAP-01',
    year: 2017,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2017 • Escrevente Técnico Judiciário (Capital)',
    topic: 'windows',
    subtopic: 'Regras de Nomenclatura de Arquivos e Pastas no Windows',
    enunciado:
      'No sistema operacional Windows 10, em sua configuração padrão, os nomes de arquivos ou pastas seguem algumas regras, sobre as quais é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'o tamanho máximo de caracteres que pode ser utilizado no Windows 10 inclui o nome do arquivo e do seu caminho.',
        comment:
          'CORRETA. Na configuração padrão do Windows (limite tradicional MAX_PATH de 260 caracteres — 255/256 efetivos mais letra da unidade e caractere nulo), o comprimento máximo computa o CAMINHO completo das pastas (ex.: C:\\Pasta1\\Subpasta\\...) SOMADO ao nome do arquivo e sua extensão.',
      },
      {
        letter: 'B',
        text: 'o nome do arquivo no Windows 10 não pode ter caracteres como \\ / : * ? " < > |, mas a sua extensão pode incluí-los.',
        comment:
          'INCORRETA. Os 9 caracteres proibidos (\\ / : * ? " < > |) são vedados em TODA a denominação do arquivo, inclusive na extensão.',
      },
      {
        letter: 'C',
        text: 'os nomes dos arquivos no Windows 10 podem ter até 128 caracteres.',
        comment:
          'INCORRETA. O limite clássico padrão é de até 255/260 caracteres (considerando o caminho), e não 128.',
      },
      {
        letter: 'D',
        text: 'caracteres como \\ / : * ? " < > | podem ser utilizados nos nomes no Windows 10.',
        comment:
          'INCORRETA. Esses são exatamente os 9 caracteres PROIBIDOS em nomes de arquivos e pastas no Windows.',
      },
      {
        letter: 'E',
        text: 'o nome do arquivo no Windows 10 não pode ter caracteres como \\ / : * ? " < > |, mas o nome do seu caminho pode incluí-los.',
        comment:
          'INCORRETA. Pastas que compõem o caminho seguem a mesma proibição quanto a * ? " < > | (as barras \\ e os dois-pontos : servem exclusivamente como separadores sintáticos de diretório/unidade, jamais como caracteres livres dentro do nome de uma pasta).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Os 9 caracteres PROIBIDOS no Windows (\\ / : * ? " < > |): lembre da frase "Barras (\\ /), Dois pontos (:), Estrela (*), Pergunta (?), Aspas ("), Setinhas (< >) e Barra em pé (|)". E o limite padrão (~260 chars) inclui TODO o caminho!',
  },
];
