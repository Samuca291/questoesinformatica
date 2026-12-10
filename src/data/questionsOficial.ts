import { Question } from '../types';

export const questionsOficial: Question[] = [
  {
    id: 61,
    code: 'VUNESP-2024-TJSP-OFJ-01',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'word',
    subtopic: 'Guia Revisão — Controle de Alterações',
    enunciado:
      'Usando o Microsoft Word 365, em sua configuração padrão, um usuário está revisando uma certidão de intimação e precisa garantir que todas as alterações feitas por diferentes colaboradores sejam identificadas para serem aprovadas ou recusadas antes da versão final.\n\nAssinale a alternativa com a ferramenta no Microsoft Word que deve ser usada.',
    options: [
      {
        letter: 'A',
        text: 'Executar o comando CTRL+Z para isolar as alterações feitas no documento.',
        comment:
          'INCORRETA. Ctrl+Z apenas desfaz a última ação executada pelo próprio usuário, não registrando nem gerenciando alterações de colaboradores.',
      },
      {
        letter: 'B',
        text: 'Ativar a função Proteger, através do ícone Proteger, guia Revisão.',
        comment:
          'INCORRETA. O botão "Proteger" (Restringir Edição) serve para limitar o que pode ser editado ou formatado, mas por si só não ativa o fluxo de aprovação/rejeição de revisões de cada colaborador.',
      },
      {
        letter: 'C',
        text: 'Ativar a Acessibilidade do documento, através do ícone Verificar Acessibilidade, opção Foco, do menu Acessibilidade, guia Revisão.',
        comment:
          'INCORRETA. O Verificador de Acessibilidade analisa se o documento é legível por pessoas com deficiência (como texto alternativo em imagens e contraste), sem relação com controle de edições.',
      },
      {
        letter: 'D',
        text: 'Ativar o Modo de Leitura para revisar o documento sem fazer alterações.',
        comment:
          'INCORRETA. O Modo de Leitura (guia Exibir) apenas otimiza a tela para leitura sem distrações, não rastreando alterações feitas por colaboradores.',
      },
      {
        letter: 'E',
        text: 'Utilizar o Controle de Alterações, através do ícone Controlar Alterações, opção Para Todas as Pessoas, a partir da guia Revisão, para registrar todas as modificações feitas no documento e poder, posteriormente, aprová-las ou rejeitá-las.',
        comment:
          'CORRETA. Na guia Revisão → grupo Controle → Controlar Alterações (atalho Ctrl + Shift + E), a opção "Para Todas as Pessoas" registra todas as inserções, exclusões e formatações feitas por qualquer colaborador, diferenciando-as por cores/autores e permitindo depois usar os botões Aceitar ou Rejeitar.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'No MS-Word 365: Guia Revisão → Controlar Alterações ("Para Todas as Pessoas" ou "Apenas Minhas"). Atalho: Ctrl + Shift + E. Depois usa-se Aceitar ou Rejeitar no grupo Alterações.',
  },
  {
    id: 62,
    code: 'VUNESP-2024-TJSP-OFJ-02',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Extensão CSV vs XLSX e Tabelas Dinâmicas',
    enunciado:
      'Um usuário abriu um arquivo com extensão CSV (separado por vírgulas) no Microsoft Excel 365, em sua configuração padrão, que contém apenas uma planilha, a Planilha1, com uma tabela de dados.\n\nEm seguida, esse usuário criou uma tabela dinâmica a partir desses dados em uma nova planilha, chamada Planilha2, dentro do mesmo arquivo CSV aberto previamente. Finalmente, o usuário ativou a Planilha1, gravou o arquivo mantendo seu formato com extensão CSV e o fechou.\n\nAssinale a alternativa que descreve de forma correta o que ocorre quando o usuário abre novamente esse mesmo arquivo CSV.',
    options: [
      {
        letter: 'A',
        text: 'A planilha Planilha2 com a tabela dinâmica existe, mas a planilha Planilha1 com os dados originais não existe mais.',
        comment:
          'INCORRETA. Como o usuário ativou a Planilha1 antes de salvar em formato CSV, apenas os dados textuais da Planilha1 foram gravados (e a Planilha2 com a tabela dinâmica foi descartada).',
      },
      {
        letter: 'B',
        text: 'A planilha Planilha2 com a tabela dinâmica não existe. Existe apenas a planilha Planilha1 com os dados originais, que podem ser alterados.',
        comment:
          'CORRETA. Arquivos com extensão .CSV (Comma-Separated Values) são arquivos de TEXTO SIMPLES que suportam APENAS UMA ÚNICA PLANILHA (a planilha ativa no momento do salvamento) e NÃO suportam recursos avançados do Excel como múltiplas abas, fórmulas salvas, gráficos, formatações ou Tabelas Dinâmicas. Como o usuário ativou a Planilha1 ao salvar como CSV, apenas os dados da Planilha1 foram preservados (e continuam editáveis), enquanto a Planilha2 e sua tabela dinâmica deixaram de existir.',
      },
      {
        letter: 'C',
        text: 'Ambas as planilhas, Planilha1 e Planilha2, existem respectivamente com os dados originais e com a tabela dinâmica, mas a planilha com os dados originais está bloqueada para alterações.',
        comment:
          'INCORRETA. O formato .CSV não suporta múltiplas planilhas nem estruturas de tabela dinâmica (para preservar ambas, seria obrigatório salvar como .XLSX).',
      },
      {
        letter: 'D',
        text: 'A planilha Planilha2 com a tabela dinâmica e, também, a planilha Planilha1 com os dados originais não existem mais.',
        comment:
          'INCORRETA. A Planilha1 estava ativa no momento da gravação, logo seus valores brutos foram salvos normalmente no arquivo CSV.',
      },
      {
        letter: 'E',
        text: 'Apenas a planilha Planilha1 com os dados originais existe, e a tabela dinâmica foi movida para essa mesma planilha, continuando a existir.',
        comment:
          'INCORRETA. O Excel não move tabelas dinâmicas para outra aba ao salvar em CSV — e mesmo que estivesse na Planilha1, uma tabela dinâmica não sobrevive como objeto dinâmico no formato texto puro .CSV.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Regra de ouro sobre .CSV no Excel: arquivo CSV = texto puro, APENAS 1 planilha (a ativa), SEM múltiplas abas, SEM formatação visual, SEM gráficos e SEM Tabelas Dinâmicas! Para manter tudo isso, salve como .XLSX.',
  },
  {
    id: 63,
    code: 'VUNESP-2024-TJSP-OFJ-03',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'excel',
    subtopic: 'Funções de Data — DIA.DA.SEMANA e DIATRABALHOTOTAL',
    enunciado:
      'Um oficial de justiça precisa calcular a quantidade de dias úteis entre duas datas, para fins de prazos legais. Para isso, criou a seguinte planilha no Microsoft Excel 365, em sua configuração padrão, onde a célula A1 contém a função =DIA.DA.SEMANA(B1), a célula A2 contém =DIA.DA.SEMANA(B2), e assim sucessivamente até a linha 7 (lembrando que, na configuração padrão, 1 = domingo, 2 = segunda-feira, ..., 7 = sábado).\n\nAo inserir a função =DIATRABALHOTOTAL(B1;B7;B5:B6) na célula A9, o resultado será:',
    visual: {
      type: 'excel',
      caption: 'Planilha de prazos legais — MS-Excel 365 (B5:B6 informados como feriados)',
      columns: ['A (=DIA.DA.SEMANA)', 'B (Data)'],
      rows: [
        { rowNumber: 1, cells: [2, '09/12/2024'] },
        { rowNumber: 2, cells: [3, '10/12/2024'] },
        { rowNumber: 3, cells: [4, '11/12/2024'] },
        { rowNumber: 4, cells: [5, '12/12/2024'] },
        { rowNumber: 5, cells: [6, '13/12/2024'] },
        { rowNumber: 6, cells: [7, '14/12/2024'] },
        { rowNumber: 7, cells: [1, '15/12/2024'] },
        { rowNumber: 8, cells: ['', ''] },
        { rowNumber: 9, cells: ['=DIATRABALHOTOTAL(B1;B7;B5:B6)', ''] },
      ],
      highlightCell: 'A9',
    },
    options: [
      {
        letter: 'A',
        text: '2.',
        comment:
          'INCORRETA. 2 é apenas o número do dia da semana da segunda-feira em A1, ou a quantidade de feriados listados em B5:B6.',
      },
      {
        letter: 'B',
        text: '6.',
        comment:
          'INCORRETA. Desconsiderou tanto o fim de semana (sábado e domingo) quanto o feriado de sexta-feira.',
      },
      {
        letter: 'C',
        text: '5.',
        comment:
          'INCORRETA. 5 seria o número de dias úteis entre segunda (09/12) e domingo (15/12) SE não houvesse o 3º argumento de feriados (B5:B6). Como B5 (13/12, sexta-feira) foi passado como feriado, precisa descontar 1 dia útil!',
      },
      {
        letter: 'D',
        text: '4.',
        comment:
          'CORRETA. A sintaxe é =DIATRABALHOTOTAL(data_inicial; data_final; [feriados]). Ela conta todos os dias úteis (segunda a sexta) entre B1 (09/12, seg) e B7 (15/12, dom), excluindo sábados, domingos e eventuais feriados listados no 3º argumento (B5:B6).\n• Dias de seg a sex no período: 09/12 (2), 10/12 (3), 11/12 (4), 12/12 (5), 13/12 (6) = 5 dias.\n• Feriados em B5:B6: 13/12 (sexta-feira → desconta 1 dia útil!) e 14/12 (sábado → já não era contado como dia útil, logo não desconta novamente!).\n• Resultado final: 5 - 1 = 4 dias úteis.',
      },
      {
        letter: 'E',
        text: '3.',
        comment:
          'INCORRETA. Pegadinha clássica! O aluno subtraiu 2 feriados de 5 (5 - 2 = 3) sem perceber que B6 (14/12, dia da semana = 7) já é SÁBADO e, portanto, já havia sido excluído automaticamente pela função!',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Na função =DIATRABALHOTOTAL(início; fim; feriados): sábados e domingos já são excluídos por padrão! Se um feriado cair no sábado ou domingo, ele NÃO é descontado duas vezes. E lembre: =DIA.DA.SEMANA() no padrão retorna 1=Dom, 2=Seg ... 7=Sáb.',
  },
  {
    id: 64,
    code: 'VUNESP-2024-TJSP-OFJ-04',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'email',
    subtopic: 'Entrega de Anexos para Para, Cc e Cco no Outlook 365',
    enunciado:
      'Tem-se a seguinte mensagem de correio eletrônico, enviada e recebida com sucesso, em que todos os usuários utilizam o Microsoft Outlook 365, em sua configuração original.\n\nConsiderando que Roberto sabe que a mensagem foi enviada para Paulo, Dante e Julio, e que Paulo, Dante e Julio não sabem que Roberto recebeu a mensagem, assinale a alternativa que indica quais usuários receberam o anexo enviado por Karina.',
    visual: {
      type: 'email-header',
      caption: 'E-mail enviado por Karina — Microsoft Outlook 365',
      from: 'Karina',
      to: 'Paulo, Dante',
      cc: 'Julio',
      cco: 'Roberto',
      attachment: 'Documento.txt',
    },
    options: [
      {
        letter: 'A',
        text: 'Paulo, Dante e Julio, apenas.',
        comment:
          'INCORRETA. Exclui erroneamente Roberto. Mesmo estando no campo Cco (Cópia Oculta), Roberto recebe a cópia integral da mensagem incluindo o arquivo anexado Documento.txt.',
      },
      {
        letter: 'B',
        text: 'Paulo e Dante, apenas.',
        comment:
          'INCORRETA. Exclui erroneamente Julio (Cc) e Roberto (Cco). Todos os destinatários recebem o anexo.',
      },
      {
        letter: 'C',
        text: 'Roberto, apenas.',
        comment:
          'INCORRETA. O campo Cco não retém o anexo com exclusividade.',
      },
      {
        letter: 'D',
        text: 'Nenhum dos usuários.',
        comment:
          'INCORRETA. Arquivos .txt são anexos totalmente válidos e entregues normalmente pelo Outlook 365.',
      },
      {
        letter: 'E',
        text: 'Paulo, Dante, Julio e Roberto.',
        comment:
          'CORRETA. Os campos Para, Cc e Cco definem apenas a visibilidade dos endereços de destinatários entre si — jamais restringem a entrega do conteúdo ou dos anexos. Portanto, TODOS os 4 destinatários (Paulo, Dante, Julio e Roberto) receberam a mensagem e o anexo Documento.txt.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Na VUNESP, a regra de entrega de anexos é absoluta: TODO destinatário listado em Para, Cc ou Cco recebe igualmente o corpo da mensagem E todos os arquivos anexados.',
  },
  {
    id: 65,
    code: 'VUNESP-2024-TJSP-OFJ-05',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'internet',
    subtopic: 'Parâmetros de Consulta (Query String) e Rastreamento UTM em URLs',
    enunciado:
      'Um oficial de justiça acessou com sucesso a URL http://www.exemplo.com.br?produto=1234&utm_source=google e deseja compartilhá-la com um colega, mas deseja remover características de rastreamento.\n\nAssinale a alternativa com a versão da URL que deve ser compartilhada, de forma a abrir a mesma página que o oficial de justiça havia acessado, mas sem informações de rastreamento, considerando que o banco de dados do site exemplo.com.br não foi alterado e está acessível.',
    visual: {
      type: 'url-box',
      caption: 'URL original com parâmetro de produto e parâmetro de rastreamento UTM',
      url: 'http://www.exemplo.com.br?produto=1234&utm_source=google',
    },
    options: [
      {
        letter: 'A',
        text: 'http://www.exemplo.com.br?produto=1234',
        comment:
          'CORRETA. Após o sinal "?", os parâmetros de consulta (query string) são separados pelo caractere "&". Aqui há dois parâmetros: "produto=1234" (essencial para identificar qual produto/página exibir!) e "utm_source=google" (parâmetro UTM — Urchin Tracking Module — utilizado apenas para rastreamento de origem de tráfego/marketing). Removendo "&utm_source=google", mantém-se a mesma página exata sem o rastreamento.',
      },
      {
        letter: 'B',
        text: 'http://www.exemplo.com.br?utm_source=google',
        comment:
          'INCORRETA. Fez exatamente o oposto: apagou o identificador da página (produto=1234) e manteve justamente o parâmetro de rastreamento (utm_source=google)!',
      },
      {
        letter: 'C',
        text: 'http://www.exemplo.com.br',
        comment:
          'INCORRETA. Ao remover também "?produto=1234", o link abrirá apenas a página inicial do site, e não a página específica do produto 1234.',
      },
      {
        letter: 'D',
        text: 'http://www.exemplo.com.br?',
        comment:
          'INCORRETA. Deixa a interrogação vazia e remove o parâmetro produto=1234, perdendo o destino da página.',
      },
      {
        letter: 'E',
        text: 'http://www.exemplo.com.br?produto=1234&utm_source=google',
        comment:
          'INCORRETA. Mantém intacto o parâmetro de rastreamento "&utm_source=google", descumprindo o objetivo do enunciado.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Na Query String de uma URL (após "?"), parâmetros são separados por "&". Parâmetros iniciados por "utm_" (utm_source, utm_medium, utm_campaign) são rastreadores de marketing e podem ser removidos sem alterar o conteúdo da página!',
  },
  {
    id: 66,
    code: 'VUNESP-2024-TJSP-OFJ-06',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'teams',
    subtopic: 'Tipos de Canais e Conversão entre Canais no MS-Teams',
    enunciado:
      'A respeito do Microsoft Teams, em sua configuração padrão, um canal __________ serve para colaborar com pessoas dentro e fora de uma equipe ou organização. Canais privados são para discussões que não devem ser abertas a todos os membros da equipe, portanto, um usuário deve ser convidado a ingressar em um para vê-lo dentro de uma equipe. Um canal padrão __________ ser convertido em um canal privado. Um canal privado __________ ser convertido em um canal padrão.\n\nAssinale a alternativa que preenche, correta e respectivamente, as lacunas do texto.',
    options: [
      {
        letter: 'A',
        text: 'padrão … não pode … não pode',
        comment:
          'INCORRETA. A 1ª lacuna está errada: o canal "padrão" é aberto a todos os membros da própria equipe, mas quem permite colaborar diretamente com pessoas DENTRO E FORA da equipe ou organização (sem precisar adicioná-las à equipe inteira) é o canal COMPARTILHADO.',
      },
      {
        letter: 'B',
        text: 'padrão … pode … não pode',
        comment:
          'INCORRETA. Erra a 1ª lacuna (é compartilhado) e a 2ª lacuna (um canal padrão NÃO pode ser convertido em privado após criado).',
      },
      {
        letter: 'C',
        text: 'compartilhado … não pode … não pode',
        comment:
          'CORRETA. Texto literal da documentação oficial da Microsoft! (1) Canal COMPARTILHADO: permite colaborar com pessoas dentro e fora da equipe ou organização; (2) Um canal padrão NÃO PODE ser convertido em canal privado; (3) Um canal privado NÃO PODE ser convertido em canal padrão (o tipo de privacidade de um canal é definitivo na criação).',
      },
      {
        letter: 'D',
        text: 'compartilhado … pode … pode',
        comment:
          'INCORRETA. O Microsoft Teams não permite converter o tipo de um canal depois de criado (nem padrão→privado, nem privado→padrão).',
      },
      {
        letter: 'E',
        text: 'compartilhado … não pode … pode',
        comment:
          'INCORRETA. A 3ª lacuna está incorreta: um canal privado também NÃO pode ser convertido em canal padrão.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Regra definitiva do MS-Teams: O tipo de canal (Padrão, Privado ou Compartilhado) é escolhido na criação e NÃO PODE ser convertido depois! Canal Compartilhado = dentro e fora da equipe/organização.',
  },
  {
    id: 67,
    code: 'VUNESP-2024-TJSP-OFJ-07',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'onedrive',
    subtopic: 'Exclusão e Recuperação de Pastas Compartilhadas no OneDrive',
    enunciado:
      'Um oficial de justiça recebeu em seu computador uma notificação dizendo "[Nome da pasta] foi removido do seu OneDrive", onde [Nome da pasta] contém o nome de uma pasta. Isso significa que uma pasta compartilhada por um funcionário administrativo com o oficial de justiça foi excluída.\n\nSobre essa situação no Microsoft OneDrive, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O oficial de justiça não pode recuperar uma pasta compartilhada com ele. A recuperação pode ser feita pelo funcionário administrativo que compartilhou a pasta.',
        comment:
          'CORRETA. No Microsoft OneDrive, quando o proprietário exclui (ou remove o compartilhamento de) uma pasta compartilhada, a pasta vai para a Lixeira do OneDrive do PROPRIETÁRIO (o funcionário administrativo). O destinatário (oficial de justiça) não consegue recuperá-la em sua própria Lixeira; somente o proprietário que a compartilhou pode restaurá-la.',
      },
      {
        letter: 'B',
        text: 'A pasta poderá ser recuperada pelo oficial de justiça na Lixeira do OneDrive, a qualquer momento.',
        comment:
          'INCORRETA. Pastas compartilhadas excluídas pelo proprietário não ficam disponíveis na Lixeira do destinatário, e mesmo itens na Lixeira do OneDrive possuem prazo de retenção (30 dias em contas pessoais / 93 dias em contas corporativas), não "a qualquer momento".',
      },
      {
        letter: 'C',
        text: 'Pastas apagadas do OneDrive não podem ser recuperadas. Apenas é permitido recuperar arquivos.',
        comment:
          'INCORRETA. O proprietário da conta pode recuperar tanto arquivos quanto pastas inteiras a partir da Lixeira do OneDrive.',
      },
      {
        letter: 'D',
        text: 'A pasta poderá ser recuperada pelo oficial de justiça na Lixeira do Windows do computador desse mesmo usuário por, no máximo, 30 dias.',
        comment:
          'INCORRETA. A exclusão ocorreu no OneDrive do proprietário que compartilhava a pasta; ela não fica restaurável na Lixeira do Windows do oficial de justiça.',
      },
      {
        letter: 'E',
        text: 'A pasta poderá ser recuperada diretamente pelo oficial de justiça, clicando no link original de compartilhamento, mesmo que tenha sido excluída pelo funcionário administrativo.',
        comment:
          'INCORRETA. Uma vez excluída pelo proprietário, o link original de compartilhamento deixa de apontar para um recurso ativo até que o proprietário restaure a pasta.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'No OneDrive, o controle de restauração de pastas compartilhadas excluídas pertence ao PROPRIETÁRIO da pasta (quem compartilhou), nunca ao usuário convidado!',
  },
  {
    id: 68,
    code: 'VUNESP-2023-TJSP-OFJ-01',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'windows',
    subtopic: 'Arrastar e Soltar Pastas entre Unidades Diferentes (HD → Pen Drive)',
    enunciado:
      'Tem-se a seguinte estrutura de subpastas dentro da pasta C:\\TEMP, no Microsoft Windows 10, exibida no Explorador de Arquivos, ambos em sua configuração original: dentro de C:\\TEMP há a "Pasta A", e dentro de "Pasta A" está a subpasta "Pasta B".\n\nUm usuário conectou no computador um Pen Drive vazio (unidade E:). Em seguida, usando o Explorador de Arquivos, clicou com o botão principal do mouse sobre a Pasta A e a arrastou para a unidade do Pen Drive, em sua raiz. Depois, clicou com o botão principal do mouse sobre a Pasta B (ainda em C:\\TEMP\\Pasta A) e também a arrastou para a unidade do Pen Drive, igualmente em sua raiz.\n\nConsiderando que ambas as operações foram executadas com sucesso, assinale a alternativa com a estrutura de pastas resultante no Pen Drive.',
    visual: {
      type: 'folder-tree',
      caption: 'Estrutura original em C:\\TEMP antes das operações de arrastar',
      root: 'C:\\TEMP',
      items: [
        { name: 'Pasta A', kind: 'folder', depth: 1 },
        { name: 'Pasta B', kind: 'folder', depth: 2 },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Na raiz do Pen Drive: apenas Pasta A (vazia, sem Pasta B dentro), e Pasta B na raiz.',
        comment:
          'INCORRETA. Arrastar entre unidades DIFERENTES (C: → Pen Drive) faz CÓPIA (não move!). Na 1ª operação, copiou Pasta A inteira (levando Pasta B dentro dela); na 2ª operação, copiou também Pasta B para a raiz do Pen Drive, sem remover a Pasta B que já havia sido copiada dentro da Pasta A do Pen Drive.',
      },
      {
        letter: 'B',
        text: 'Na raiz do Pen Drive: Pasta A (contendo internamente a subpasta Pasta B) e, também na raiz do Pen Drive, outra cópia da Pasta B.',
        comment:
          'CORRETA. Regra fundamental do Windows ao arrastar com o botão esquerdo: mesma unidade = MOVER; unidades DIFERENTES (C: para Pen Drive) = COPIAR! Passo 1: arrastar Pasta A de C:\\TEMP para E:\\ copia Pasta A com todo o seu conteúdo (logo cria E:\\Pasta A\\Pasta B), mantendo C:\\TEMP intacta. Passo 2: arrastar Pasta B de C:\\TEMP\\Pasta A para E:\\ copia Pasta B diretamente para a raiz (criando E:\\Pasta B). Resultado no Pen Drive: E:\\Pasta A (com Pasta B dentro) E E:\\Pasta B na raiz!',
      },
      {
        letter: 'C',
        text: 'Na raiz do Pen Drive: apenas Pasta A (contendo Pasta B), pois o Windows impede duas pastas com o nome "Pasta B" na mesma unidade.',
        comment:
          'INCORRETA. O Windows impede duas pastas com o mesmo nome dentro do MESMO diretório, mas E:\\Pasta B e E:\\Pasta A\\Pasta B estão em caminhos diferentes — totalmente permitido!',
      },
      {
        letter: 'D',
        text: 'Na raiz do Pen Drive: apenas Pasta B, pois a segunda operação sobrescreveu a Pasta A.',
        comment:
          'INCORRETA. Como têm nomes diferentes (Pasta A e Pasta B), uma nunca sobrescreve a outra.',
      },
      {
        letter: 'E',
        text: 'A segunda operação não pôde ser concluída porque a Pasta A e a Pasta B foram movidas (removidas de C:\\TEMP) na primeira operação.',
        comment:
          'INCORRETA. Arrastar para unidade diferente (Pen Drive) COPIA os arquivos, não os remove de C:\\TEMP (só moveria se fosse na mesma unidade C: ou segurando a tecla SHIFT).',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Arrastar com botão esquerdo no Windows: MESMA unidade (C: → C:) = MOVE | Unidades DIFERENTES (C: → Pen Drive) = COPIA! Para forçar: CTRL + arrastar = sempre COPIA; SHIFT + arrastar = sempre MOVE; ALT + arrastar = cria ATALHO.',
  },
  {
    id: 69,
    code: 'VUNESP-2023-TJSP-OFJ-02',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'word',
    subtopic: 'Alternância de Formatação de Fonte (Negrito, Sublinhado, Itálico)',
    enunciado:
      'Usando o Microsoft Word 365, em sua configuração padrão, tem-se um documento com uma palavra digitada, com uma certa formatação aplicada. Ao final dessa palavra, o usuário clicou uma vez em cada um dos ícones Negrito, Sublinhado e Itálico, pressionou espaço e digitou "São Paulo", que ficou formatada APENAS como itálico.\n\nAssinale a alternativa que indica corretamente a formatação da primeira palavra.',
    options: [
      {
        letter: 'A',
        text: 'Negrito, sublinhado e itálico.',
        comment:
          'INCORRETA. Se a primeira palavra estivesse em itálico, clicar no ícone Itálico teria DESATIVADO o itálico, e "São Paulo" ficaria sem formatação nenhuma.',
      },
      {
        letter: 'B',
        text: 'Itálico, apenas.',
        comment:
          'INCORRETA. Se a primeira palavra fosse apenas itálico, clicar em Negrito, Sublinhado e Itálico ativaria negrito e sublinhado e desativaria itálico — "São Paulo" ficaria negrito e sublinhado.',
      },
      {
        letter: 'C',
        text: 'Negrito e sublinhado, apenas.',
        comment:
          'CORRETA. Os botões Negrito, Sublinhado e Itálico funcionam como interruptores (liga/desliga). Ao posicionar o cursor ao final da 1ª palavra, ele herda a formatação dela. Depois de clicar 1 vez em cada um dos 3 botões, o resultado final para "São Paulo" foi: Negrito = OFF, Sublinhado = OFF, Itálico = ON. Invertendo cada interruptor, concluímos que o estado anterior (da 1ª palavra) era: Negrito = ON, Sublinhado = ON, Itálico = OFF → "Negrito e sublinhado, apenas"!',
      },
      {
        letter: 'D',
        text: 'Sem formatação.',
        comment:
          'INCORRETA. Se a primeira palavra não tivesse formatação, clicar nos 3 botões deixaria "São Paulo" com os 3 efeitos ativos (negrito, sublinhado e itálico).',
      },
      {
        letter: 'E',
        text: 'Negrito, apenas.',
        comment:
          'INCORRETA. Nesse caso, clicar nos 3 botões desativaria negrito e ativaria sublinhado e itálico — "São Paulo" ficaria sublinhado e itálico.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'Questão de engenharia reversa típica da VUNESP! Botões N, I e S são interruptores binários (ON ↔ OFF). Se clicar nos três deixou só Itálico ligado, então antes estavam ligados exatamente os outros dois (Negrito e Sublinhado)!',
  },
  {
    id: 70,
    code: 'VUNESP-2023-TJSP-OFJ-03',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'email',
    subtopic: 'Pastas Padrão do Microsoft Outlook 365',
    enunciado:
      'Ana redigiu uma mensagem de correio eletrônico para Paulo, usando o Microsoft Outlook 365, em sua configuração original. Ao terminar, Ana gravou a mensagem e em seguida a enviou. Paulo, ao receber a mensagem, também usando o Microsoft Outlook 365, em sua configuração original, a leu e a apagou.\n\nAssinale a alternativa que indica a última pasta em que a mensagem foi gravada no Outlook de Ana, e depois a última pasta em que a mensagem foi gravada no Outlook de Paulo, considerando que todas as operações foram executadas com sucesso.',
    options: [
      {
        letter: 'A',
        text: 'Ana: Itens Enviados. / Paulo: Itens Recebidos.',
        comment:
          'INCORRETA. Em Paulo, primeiro não existe pasta padrão "Itens Recebidos" (chama-se Caixa de Entrada) e, além disso, Paulo apagou a mensagem após lê-la, movendo-a para Itens Excluídos.',
      },
      {
        letter: 'B',
        text: 'Ana: Itens Enviados. / Paulo: Caixa de Saída.',
        comment:
          'INCORRETA. Caixa de Saída armazena mensagens do próprio usuário que ainda estão aguardando transmissão para o servidor, não mensagens recebidas e apagadas.',
      },
      {
        letter: 'C',
        text: 'Ana: Caixa de Saída. / Paulo: Caixa de Entrada.',
        comment:
          'INCORRETA. Como a mensagem foi enviada com sucesso por Ana, ela saiu da Caixa de Saída e foi gravada em "Itens Enviados". E como Paulo a apagou, saiu da Caixa de Entrada para "Itens Excluídos".',
      },
      {
        letter: 'D',
        text: 'Ana: Itens Enviados. / Paulo: Itens Excluídos.',
        comment:
          'CORRETA. Fluxo completo no Microsoft Outlook 365:\n• Ana: ao gravar vai para Rascunhos → ao clicar Enviar passa rapidamente pela Caixa de Saída → transmitida com sucesso, fica gravada em ITENS ENVIADOS.\n• Paulo: ao receber entra na Caixa de Entrada → ao apagar vai para ITENS EXCLUÍDOS.',
      },
      {
        letter: 'E',
        text: 'Ana: Caixa de Saída. / Paulo: Itens Excluídos.',
        comment:
          'INCORRETA. Em Ana, a mensagem só permanece na Caixa de Saída enquanto NÃO foi enviada (ex.: sem internet). Enviada com sucesso, sua última pasta é "Itens Enviados".',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Pastas do Outlook (nomenclatura exata!): Rascunhos (não finalizada) → Caixa de Saída (aguardando envio) → Itens Enviados (enviada com sucesso) | Caixa de Entrada (recebidas) → Itens Excluídos (apagadas) | Lixo Eletrônico (spam).',
  },
  {
    id: 71,
    code: 'VUNESP-2023-TJSP-OFJ-04',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'internet',
    subtopic: 'Google Chrome — Abrir Link em Nova Aba (Ctrl + Clique)',
    enunciado:
      'Tem-se o navegador Google Chrome 115, em sua configuração padrão, com a página principal do site do Tribunal de Justiça de São Paulo aberta em uma aba. O botão Voltar está inativo, indicando que este é o primeiro site aberto nesta aba.\n\nNo site, existe um link para a página Institucional, onde um usuário clicou com o botão principal do mouse para abrir esta página em uma nova aba, mantendo, assim, o botão Voltar inativo na aba com a página principal do site do Tribunal de Justiça de São Paulo.\n\nO botão Voltar continua inativo porque',
    options: [
      {
        letter: 'A',
        text: 'o site do Tribunal de Justiça de São Paulo é um site seguro.',
        comment:
          'INCORRETA. O uso de HTTPS (site seguro) não interfere no comportamento do botão Voltar do histórico da aba.',
      },
      {
        letter: 'B',
        text: 'o site está gravado nos favoritos.',
        comment:
          'INCORRETA. Estar nos favoritos não impede a navegação nem altera o estado do botão Voltar.',
      },
      {
        letter: 'C',
        text: 'o usuário está em modo de navegação anônima.',
        comment:
          'INCORRETA. Mesmo no modo anônimo, o botão Voltar funciona normalmente dentro da sessão ativa da aba se você abrir links na mesma aba.',
      },
      {
        letter: 'D',
        text: 'o site não está gravado nos favoritos.',
        comment:
          'INCORRETA. Não há qualquer relação entre favoritos e ativação do botão Voltar.',
      },
      {
        letter: 'E',
        text: 'o usuário clicou no link junto com o botão CTRL pressionado.',
        comment:
          'CORRETA. No Google Chrome (e no Edge/Firefox), segurar a tecla CTRL e clicar com o botão principal (esquerdo) sobre um hiperlink abre o destino em uma NOVA ABA (em segundo plano), sem sair da página atual na aba original. Como a aba original não navegou para nenhuma outra página, seu histórico continua tendo só 1 página e o botão Voltar permanece inativo!',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Atalhos de clique em links no Google Chrome/Edge: Ctrl + Clique esquerdo (ou clique com botão do meio/rodinha) = abre link em NOVA ABA! Shift + Clique esquerdo = abre link em NOVA JANELA!',
  },
  {
    id: 72,
    code: 'VUNESP-2023-TJSP-OFJ-05',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'onedrive',
    subtopic: 'Arquivos sob Demanda — Quais Arquivos NÃO Exigem Download',
    enunciado:
      'Tem-se os arquivos e seus status do Microsoft OneDrive, exibidos no Explorador de Arquivos do Microsoft Windows 10, todos em sua configuração original, conforme tabela visual abaixo.\n\nAssinale a alternativa com o(s) item(ns) em que o Windows NÃO precisará fazer o download quando o usuário der um duplo clique com o botão principal do mouse.',
    visual: {
      type: 'onedrive-status',
      caption: 'Explorador de Arquivos do Windows 10 — Status do OneDrive',
      files: [
        { name: 'Controle.xlsx', size: '134 KB', status: 'cloud', statusLabel: 'Nuvem azul (Apenas online)' },
        { name: 'Foto.jpg', size: '2,4 MB', status: 'local-check', statusLabel: 'Círculo branco c/ check verde' },
        { name: 'Projetos.zip', size: '18,2 MB', status: 'always-keep', statusLabel: 'Círculo verde sólido c/ check branco' },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Controle.xlsx, apenas.',
        comment:
          'INCORRETA. Controle.xlsx tem o ícone de NUVEM AZUL (somente online), logo é exatamente o ÚNICO arquivo que PRECISARÁ de download ao receber duplo clique!',
      },
      {
        letter: 'B',
        text: 'Projetos.zip, apenas.',
        comment:
          'INCORRETA. Projetos.zip não precisa de download (sempre manter no dispositivo), mas Foto.jpg também já está disponível localmente e não precisará de download.',
      },
      {
        letter: 'C',
        text: 'Foto.jpg, apenas.',
        comment:
          'INCORRETA. Esqueceu Projetos.zip, que está marcado como "Sempre disponível neste dispositivo" e, portanto, já baixado no computador.',
      },
      {
        letter: 'D',
        text: 'Foto.jpg e Projetos.zip, apenas.',
        comment:
          'CORRETA. Tanto o ícone de círculo branco com check verde ("Disponível neste dispositivo" — Foto.jpg) quanto o ícone de círculo verde sólido com check branco ("Sempre disponível neste dispositivo" — Projetos.zip) indicam que os arquivos JÁ possuem cópia local no disco e abrem imediatamente SEM precisar de download. Apenas Controle.xlsx (nuvem azul) exigirá download ao dar duplo clique.',
      },
      {
        letter: 'E',
        text: 'Foto.jpg, Projetos.zip e Controle.xlsx, apenas.',
        comment:
          'INCORRETA. Controle.xlsx está somente na nuvem (ícone de nuvem azul), exigindo conexão e download para abrir.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Repare como a VUNESP cobrou o MESMO conceito em Escrevente 2023 e Oficial de Justiça 2023 sob ângulos complementares: Nuvem Azul = não ocupa disco E exige download. Os dois ícones com Check Verde = ocupam disco E NÃO exigem download!',
  },
  {
    id: 73,
    code: 'VUNESP-2024-TJSP-OFJ-08',
    year: 2024,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2024 • Oficial de Justiça (Capital / 1ª RAJ)',
    topic: 'windows',
    subtopic: 'Explorador de Arquivos do Windows 11 — Exclusão e Lixeira',
    enunciado:
      'Um oficial de justiça, utilizando o Explorador de Arquivos do Microsoft Windows 11 em sua configuração padrão, selecionou o arquivo "Mandado_042.pdf" localizado na pasta C:\\Documentos (disco rígido local) e pressionou simultaneamente as teclas SHIFT + DELETE, confirmando a ação na janela exibida.\n\nSobre o resultado dessa operação, é correto afirmar que o arquivo',
    options: [
      {
        letter: 'A',
        text: 'foi movido para a Lixeira do Windows 11, podendo ser restaurado com Ctrl + Z.',
        comment:
          'INCORRETA. Quem envia para a Lixeira é apenas a tecla DELETE sozinha. Com SHIFT + DELETE, o arquivo ignora a Lixeira.',
      },
      {
        letter: 'B',
        text: 'foi excluído permanentemente, sem passar pela Lixeira do Windows 11.',
        comment:
          'CORRETA. A combinação SHIFT + DELETE no Windows 10/11 realiza a exclusão permanente (definitiva) do arquivo ou pasta, ignorando a Lixeira do sistema operacional (por isso o Windows exibe uma caixa de confirmação perguntando se tem certeza de que deseja excluir permanentemente o arquivo).',
      },
      {
        letter: 'C',
        text: 'foi renomeado com a extensão .bak e ocultado na pasta C:\\Documentos.',
        comment:
          'INCORRETA. O Windows não cria cópia .bak nem oculta o arquivo ao usar SHIFT + DELETE.',
      },
      {
        letter: 'D',
        text: 'foi movido automaticamente para a pasta Lixeira do Microsoft OneDrive.',
        comment:
          'INCORRETA. O arquivo está em uma pasta local (C:\\Documentos) fora da sincronização do OneDrive, e SHIFT + DELETE realiza exclusão permanente no disco local.',
      },
      {
        letter: 'E',
        text: 'não pode ser excluído por esse atalho, pois arquivos com extensão .pdf exigem exclusão exclusiva pelo menu Arquivo.',
        comment:
          'INCORRETA. Qualquer tipo de arquivo não bloqueado por outro processo pode ser excluído normalmente pelo atalho SHIFT + DELETE.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Exclusão no Windows: DELETE = vai para a Lixeira (em disco local) | SHIFT + DELETE = exclusão permanente (não vai para a Lixeira!) | Apagar arquivo de Pen Drive = exclusão permanente direta (não vai para a Lixeira!).',
  },
  {
    id: 74,
    code: 'VUNESP-2023-TJSP-OFJ-06',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'excel',
    subtopic: 'Referência Absoluta ($) e Cópia de Fórmulas no Excel',
    enunciado:
      'Em uma planilha do MS-Excel 365, em sua configuração padrão, a célula C1 contém a fórmula =$A$1*$B$1. Em seguida, o usuário selecionou a célula C1, pressionou CTRL+C, selecionou o intervalo C2:C4 e pressionou CTRL+V. Finalmente, inseriu na célula C5 a fórmula =SOMA(C1:C4).\n\nConsiderando os valores exibidos na planilha abaixo, assinale a alternativa com o resultado apresentado na célula C5.',
    visual: {
      type: 'excel',
      caption: 'Planilha MS-Excel 365 — Referências Absolutas ($)',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: [7, 2, '=$A$1*$B$1'] },
        { rowNumber: 2, cells: [5, 4, ''] },
        { rowNumber: 3, cells: [3, 6, ''] },
        { rowNumber: 4, cells: [9, 1, ''] },
        { rowNumber: 5, cells: ['', '', '=SOMA(C1:C4)'] },
      ],
      highlightCell: 'C5',
    },
    options: [
      {
        letter: 'A',
        text: '14',
        comment:
          'INCORRETA. 14 é apenas o resultado individual de C1 (7 × 2 = 14), esquecendo que a fórmula foi colada em C2, C3 e C4 e depois somada em C5.',
      },
      {
        letter: 'B',
        text: '34',
        comment:
          'INCORRETA. Seria a soma apenas das linhas 1 e 2 caso não houvesse cifrão (14 + 20 = 34).',
      },
      {
        letter: 'C',
        text: '56',
        comment:
          'CORRETA. Como a fórmula =$A$1*$B$1 usa referências ABSOLUTAS ($ antes da coluna E antes da linha), ao copiar de C1 e colar em C2:C4 ela NÃO se altera: C1, C2, C3 e C4 passam todas a conter =$A$1*$B$1 = 7 × 2 = 14. Portanto, C5 = SOMA(C1:C4) = 14 + 14 + 14 + 14 = 56.',
      },
      {
        letter: 'D',
        text: '61',
        comment:
          'INCORRETA. 61 seria o resultado se NÃO existissem os símbolos "$" na fórmula (C1=14, C2=20, C3=18, C4=9 → 14+20+18+9 = 61). O cifrão travou ambas as células!',
      },
      {
        letter: 'E',
        text: '147',
        comment:
          'INCORRETA. Valor distrator sem correspondência com os cálculos da planilha.',
      },
    ],
    correctAnswer: 'C',
    summaryTip:
      'O símbolo "$" (cifrão) no Excel funciona como um CADEADO: $A$1 trava coluna A e linha 1 (referência absoluta); A$1 trava só a linha 1; $A1 trava só a coluna A (referências mistas). Pressione F4 na barra de fórmulas para alternar os cifrões!',
  },
  {
    id: 75,
    code: 'VUNESP-2023-TJSP-OFJ-07',
    year: 2023,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2023 • Oficial de Justiça (10 RAJs)',
    topic: 'word',
    subtopic: 'Quebra de Página e Atalho de Teclado no MS-Word',
    enunciado:
      'Durante a elaboração de uma certidão extensa no Microsoft Word 365, em português e em sua configuração padrão, um oficial de justiça deseja forçar o início imediato de uma nova página exatamente a partir da posição atual do cursor, inserindo uma quebra de página manual sem pressionar a tecla Enter repetidas vezes.\n\nO atalho de teclado que executa diretamente essa ação no MS-Word é:',
    options: [
      {
        letter: 'A',
        text: 'Shift + Enter',
        comment:
          'INCORRETA. Shift + Enter insere uma quebra de LINHA manual (mantendo o texto dentro do mesmo parágrafo), e não uma quebra de página.',
      },
      {
        letter: 'B',
        text: 'Ctrl + Enter',
        comment:
          'CORRETA. No Microsoft Word, o atalho Ctrl + Enter insere imediatamente uma Quebra de Página na posição do cursor (o mesmo efeito de acessar Inserir → Páginas → Quebra de Página ou Layout → Quebras → Página).',
      },
      {
        letter: 'C',
        text: 'Alt + Enter',
        comment:
          'INCORRETA. Alt + Enter é usado no MS-Excel para quebrar linha dentro da mesma célula; no Word, não insere quebra de página.',
      },
      {
        letter: 'D',
        text: 'Ctrl + Shift + Enter',
        comment:
          'INCORRETA. No MS-Word, Ctrl + Shift + Enter insere uma quebra de COLUNA (ou divide uma tabela), e não uma quebra de página.',
      },
      {
        letter: 'E',
        text: 'Ctrl + Q',
        comment:
          'INCORRETA. No MS-Word em português, Ctrl + Q alinha o parágrafo à ESQUERDA.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Trio de quebras no Word que a VUNESP adora: Enter = novo parágrafo | Shift + Enter = quebra de LINHA | Ctrl + Enter = quebra de PÁGINA | Ctrl + Shift + Enter = quebra de COLUNA.',
  },
  {
    id: 76,
    code: 'VUNESP-2009-TJSP-OFJ-01',
    year: 2009,
    orgao: 'TJ-SP',
    cargo: 'Oficial de Justiça',
    cargoGroup: 'oficial',
    provaLabel: 'TJ-SP 2009 • Oficial de Justiça',
    topic: 'word',
    subtopic: 'Seleção de Palavras, Linhas e Parágrafos com o Mouse',
    enunciado:
      'Em um documento do Microsoft Word, em sua configuração padrão, ao posicionar o ponteiro do mouse diretamente sobre uma palavra no meio de um parágrafo e executar um triplo clique rápido com o botão principal (esquerdo) do mouse, será selecionado(a)',
    options: [
      {
        letter: 'A',
        text: 'apenas a palavra clicada.',
        comment:
          'INCORRETA. Selecionar apenas a palavra clicada ocorre com DUPLO clique (2 cliques) sobre a palavra.',
      },
      {
        letter: 'B',
        text: 'apenas a frase (período) terminada em ponto final.',
        comment:
          'INCORRETA. Selecionar uma frase inteira no MS-Word é feito segurando a tecla CTRL e dando UM clique sobre qualquer palavra da frase.',
      },
      {
        letter: 'C',
        text: 'todo o documento.',
        comment:
          'INCORRETA. Para selecionar todo o documento com o mouse, dá-se triplo clique na MARGEM ESQUERDA (barra de seleção), ou usa-se o atalho Ctrl + T no Word em português.',
      },
      {
        letter: 'D',
        text: 'todo o parágrafo onde está a palavra clicada.',
        comment:
          'CORRETA. Cliques sobre o texto no MS-Word: 1 clique = posiciona cursor; 2 cliques = seleciona a PALAVRA; 3 cliques = seleciona todo o PARÁGRAFO; Ctrl + 1 clique = seleciona a FRASE.',
      },
      {
        letter: 'E',
        text: 'apenas a linha onde está a palavra clicada.',
        comment:
          'INCORRETA. Selecionar apenas uma linha é feito dando UM clique na margem esquerda (barra de seleção) ao lado da linha desejada.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Cliques no MS-Word — Sobre o texto: 2x = Palavra | 3x = Parágrafo | Ctrl+1x = Frase. Na margem esquerda: 1x = Linha | 2x = Parágrafo | 3x = Documento inteiro!',
  },
];
