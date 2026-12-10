import { Question } from '../types';

export const questionsEscrevente3: Question[] = [
  {
    id: 51,
    code: 'VUNESP-2023-TJMSP-ESC-01',
    year: 2023,
    orgao: 'TJM-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJM-SP 2023 • Escrevente Técnico Judiciário',
    topic: 'onedrive',
    subtopic: 'Armazenamento em Nuvem do Microsoft 365',
    enunciado:
      'O armazenamento em nuvem é um modelo de computação que possibilita ao usuário armazenar e compartilhar dados e arquivos na internet por meio de um provedor de serviços em nuvem, que pode ser acessado por meio da internet pública ou de uma conexão de rede privada dedicada. O serviço de armazenamento em nuvem disponibilizado com o pacote Microsoft 365 é o',
    options: [
      {
        letter: 'A',
        text: 'NetFlow.',
        comment:
          'INCORRETA. NetFlow é um protocolo de rede desenvolvido pela Cisco para monitoramento e análise de tráfego IP, não um serviço de armazenamento em nuvem.',
      },
      {
        letter: 'B',
        text: 'PowerPoint.',
        comment:
          'INCORRETA. Microsoft PowerPoint é o aplicativo de criação de apresentações de slides do pacote Microsoft 365.',
      },
      {
        letter: 'C',
        text: 'OpenShift.',
        comment:
          'INCORRETA. OpenShift é uma plataforma de orquestração de contêineres (baseada em Kubernetes) desenvolvida pela Red Hat.',
      },
      {
        letter: 'D',
        text: 'OneDrive.',
        comment:
          'CORRETA. O Microsoft OneDrive é o serviço oficial de armazenamento, sincronização e compartilhamento de arquivos em nuvem integrado ao Windows 10/11 e ao pacote Microsoft 365.',
      },
      {
        letter: 'E',
        text: 'Google Drive.',
        comment:
          'INCORRETA. Google Drive é o serviço de armazenamento em nuvem do Google (Google Workspace), concorrente do pacote Microsoft 365.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Não confunda serviços da Microsoft na VUNESP: OneDrive = armazenamento pessoal/arquivos em nuvem (Microsoft 365); SharePoint = colaboração/intranet e repositórios de equipes; Azure = plataforma geral de computação em nuvem (IaaS/PaaS).',
  },
  {
    id: 52,
    code: 'VUNESP-2021-TJSP-ESC-06',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'excel',
    subtopic: 'Inserção de Múltiplas Colunas na Planilha',
    enunciado:
      'Em uma planilha do MS-Excel 2016, em português e na sua configuração padrão, as colunas C e D foram selecionadas. Em seguida, na guia Página Inicial, grupo Células, clicou-se sobre o botão Inserir, selecionando-se no menu que aparece a opção Inserir Colunas na Planilha.\n\nAssinale a alternativa que apresenta a ação decorrente da operação realizada.',
    options: [
      {
        letter: 'A',
        text: 'Duas colunas novas foram criadas entre as colunas B e C originais. As colunas C e D originais passaram a ser as colunas E e F, respectivamente.',
        comment:
          'CORRETA. No MS-Excel, ao selecionar N colunas (aqui 2 colunas: C e D) e clicar em "Inserir Colunas na Planilha", o Excel insere exatamente N novas colunas vazias À ESQUERDA da seleção (entre B e C). Consequentemente, as antigas colunas C e D são deslocadas duas posições para a direita, tornando-se E e F.',
      },
      {
        letter: 'B',
        text: 'A coluna B foi eliminada, sendo criada no seu lugar uma nova coluna vazia.',
        comment:
          'INCORRETA. O comando Inserir nunca elimina colunas existentes; ele apenas desloca as colunas selecionadas e as seguintes para a direita.',
      },
      {
        letter: 'C',
        text: 'A coluna C foi eliminada, sendo criada no seu lugar uma nova coluna vazia.',
        comment:
          'INCORRETA. Nenhuma coluna é apagada ou sobrescrita pelo comando Inserir Colunas.',
      },
      {
        letter: 'D',
        text: 'As colunas C e D foram eliminadas, sendo criadas nos seus lugares duas novas colunas vazias.',
        comment:
          'INCORRETA. Os dados das antigas colunas C e D são preservados integralmente e movidos para E e F.',
      },
      {
        letter: 'E',
        text: 'Uma coluna nova foi criada entre as colunas B e C originais. As colunas C e D originais passaram a ser as colunas D e E, respectivamente.',
        comment:
          'INCORRETA. Pegadinha frequente: quando você seleciona DUAS colunas (C e D) antes de clicar em Inserir, são inseridas DUAS novas colunas (e não apenas uma).',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Regra do Excel ao inserir linhas/colunas: selecione N colunas → insere N colunas À ESQUERDA. Selecione N linhas → insere N linhas ACIMA!',
  },
  {
    id: 53,
    code: 'VUNESP-2021-TJSP-ESC-07',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'internet',
    subtopic: 'Estrutura Básica de uma URL',
    enunciado:
      'Ao navegar pela internet, deve-se conhecer a URL de um site. Considerando-se que a URL é composta por três partes principais: caminho, protocolo e domínio, a estrutura adotada para a URL é:',
    options: [
      {
        letter: 'A',
        text: 'domínio://protocolo/caminho',
        comment:
          'INCORRETA. O protocolo (esquema, como https ou http) vem sempre no início, antes de "://", e não após o domínio.',
      },
      {
        letter: 'B',
        text: 'protocolo://domínio/caminho',
        comment:
          'CORRETA. A sintaxe hierárquica padrão da URL é exatamente protocolo://domínio/caminho (exemplo: https://www.tjsp.jus.br/Concursos/Escrevente).',
      },
      {
        letter: 'C',
        text: 'domínio://caminho/protocolo',
        comment:
          'INCORRETA. Inverte totalmente a sintaxe definida pelas RFCs da Internet.',
      },
      {
        letter: 'D',
        text: 'protocolo://caminho/domínio',
        comment:
          'INCORRETA. Imediatamente após "://" deve constar o domínio (servidor), e somente depois da barra "/" vem o caminho dos diretórios/arquivo.',
      },
      {
        letter: 'E',
        text: 'caminho://protocolo/domínio',
        comment:
          'INCORRETA. O caminho jamais precede "://"; esse espaço pertence exclusivamente ao esquema/protocolo.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Fórmula de URL essencial: protocolo://domínio/caminho (ex.: https://www.tjsp.jus.br/Noticias).',
  },
  {
    id: 54,
    code: 'VUNESP-2021-TJSP-ESC-08',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'internet',
    subtopic: 'Navegação Anônima / InPrivate nos Navegadores',
    enunciado:
      'Os navegadores para Internet possibilitam que se faça a navegação no modo anônimo (ou InPrivate). Tal modo possui algumas características peculiares, sendo correto que, nesse modo de navegação,',
    options: [
      {
        letter: 'A',
        text: 'informações inseridas em formulários são salvas.',
        comment:
          'INCORRETA. No modo anônimo, dados inseridos em formulários e cookies da sessão são descartados assim que todas as janelas anônimas são fechadas.',
      },
      {
        letter: 'B',
        text: 'o tempo de permanência em cada página é limitado.',
        comment:
          'INCORRETA. Não há qualquer limite de tempo de permanência nas páginas acessadas em modo anônimo.',
      },
      {
        letter: 'C',
        text: 'o número de páginas que podem ser visitadas é restrito pelo navegador.',
        comment:
          'INCORRETA. O usuário pode abrir quantas guias e visitar quantas páginas desejar.',
      },
      {
        letter: 'D',
        text: 'o histórico de navegação não é salvo.',
        comment:
          'CORRETA. Ao fechar todas as janelas anônimas, o navegador NÃO salva no computador o histórico de navegação, cookies, dados de sites nem informações digitadas em formulários. (Atenção: FAVORITOS criados e ARQUIVOS BAIXADOS/downloads CONTINUAM salvos no computador, e o provedor/empregador/sites ainda conseguem ver seu tráfego!).',
      },
      {
        letter: 'E',
        text: 'permissões concedidas a sites são salvas.',
        comment:
          'INCORRETA. Permissões temporárias concedidas a sites durante a sessão anônima são descartadas ao encerrar o modo anônimo.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Modo Anônimo (Chrome: Ctrl+Shift+N | Edge: Ctrl+Shift+N | Firefox: Ctrl+Shift+P): NÃO salva histórico, cookies nem formulários. MAS SALVA downloads e favoritos — e NÃO torna você invisível para o provedor de internet ou sites!',
  },
  {
    id: 55,
    code: 'VUNESP-2021-TJSP-ESC-09',
    year: 2021,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2021 • Escrevente Técnico Judiciário',
    topic: 'teams',
    subtopic: 'Conceito de Equipes e Canais no Microsoft Teams',
    enunciado:
      'Considerando o software Microsoft Teams, é correto afirmar que',
    options: [
      {
        letter: 'A',
        text: 'todas as equipes criadas no Teams devem ser públicas.',
        comment:
          'INCORRETA. As equipes podem ser Privadas (somente proprietários concedem acesso), Públicas (qualquer pessoa da organização pode ingressar) ou Em toda a organização.',
      },
      {
        letter: 'B',
        text: 'um canal de uma equipe deve incluir todos os membros dessa equipe.',
        comment:
          'INCORRETA. Isso vale apenas para canais padrão; os canais PRIVADOS incluem somente um subconjunto restrito dos membros da equipe.',
      },
      {
        letter: 'C',
        text: 'cada usuário do Teams não pode pertencer a mais de uma equipe.',
        comment:
          'INCORRETA. Um mesmo usuário pode criar e participar simultaneamente de centenas de equipes (até 1.000 equipes por usuário).',
      },
      {
        letter: 'D',
        text: 'cada equipe comporta um máximo de cinco canais.',
        comment:
          'INCORRETA. Cada equipe comporta até 200 canais padrão (além de até 30 canais privados e canais compartilhados).',
      },
      {
        letter: 'E',
        text: 'uma equipe representa um grupo de pessoas que podem compartilhar, por exemplo, conversas.',
        comment:
          'CORRETA. No Microsoft Teams, uma Equipe (Team) é um agrupamento de pessoas reunidas em torno de um setor, projeto ou finalidade para colaborar e compartilhar conversas, reuniões, arquivos e aplicativos por meio de canais.',
      },
    ],
    correctAnswer: 'E',
    summaryTip:
      'Na prova da VUNESP, lembre-se da hierarquia do Teams: Organização → Equipes (públicas ou privadas; usuário pode estar em várias) → Canais (até 200 padrão / 30 privados).',
  },
  {
    id: 56,
    code: 'VUNESP-2018-TJSP-ESC-INT-02',
    year: 2018,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2018 • Escrevente Técnico Judiciário (Interior)',
    topic: 'windows',
    subtopic: 'Barra de Tarefas — Botão Visão de Tarefas',
    enunciado:
      'Um usuário de um computador com o sistema operacional Windows 10 clicou no botão "Visão de Tarefas" presente na Barra de Tarefas (representado pelos retângulos sobrepostos de alternância de janelas/desktops).\n\nEsse botão permite que',
    visual: {
      type: 'windows-toolbar',
      caption: 'Destaque na Barra de Tarefas do Windows 10/11 — Botão Visão de Tarefas (atalho Win + Tab)',
      highlight: 'task-view',
    },
    options: [
      {
        letter: 'A',
        text: 'a tela seja estendida em um segundo monitor de vídeo conectado no computador.',
        comment:
          'INCORRETA. O menu de projeção/estender tela em segundo monitor é acionado pelo atalho Windows + P.',
      },
      {
        letter: 'B',
        text: 'a tela do computador seja reproduzida em um projetor.',
        comment:
          'INCORRETA. Também corresponde ao comando Projetar (Windows + P), e não à Visão de Tarefas.',
      },
      {
        letter: 'C',
        text: 'todas as janelas abertas sejam fechadas.',
        comment:
          'INCORRETA. O botão não fecha janelas automaticamente (minimizar tudo para mostrar a Área de Trabalho é Win + D ou o canto extremo direito da Barra de Tarefas).',
      },
      {
        letter: 'D',
        text: 'múltiplas áreas de trabalho possam ser criadas ou gerenciadas.',
        comment:
          'CORRETA. O botão "Visão de Tarefas" (atalho Windows + Tab) exibe todas as janelas abertas em miniaturas e permite criar, renomear, alternar e gerenciar múltiplas Áreas de Trabalho virtuais (Desktop 1, Desktop 2 etc.).',
      },
      {
        letter: 'E',
        text: 'a lupa do Windows seja ativada para ampliar as informações exibidas na tela.',
        comment:
          'INCORRETA. A Lupa de acessibilidade do Windows é ativada pelo atalho Windows + sinal de mais (+).',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'Atalhos gêmeos do Windows 10/11 que caem muito na VUNESP: Win + Tab = Visão de Tarefas (áreas de trabalho virtuais) | Win + Ctrl + D = Criar nova área de trabalho virtual | Win + P = Projetar | Win + D = Mostrar Área de Trabalho.',
  },
  {
    id: 57,
    code: 'VUNESP-2018-TJSP-ESC-INT-03',
    year: 2018,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2018 • Escrevente Técnico Judiciário (Interior)',
    topic: 'windows',
    subtopic: 'Explorador de Arquivos — Seta "Acima" na Barra de Endereço',
    enunciado:
      'No Explorador de Arquivos do Windows 10, o usuário está dentro da pasta "Este Computador > Downloads". Antes da Barra de Endereço existem três setas: Seta para a esquerda (←), Seta para a direita (→) e Seta para cima (↑).\n\nA seta para cima (↑) presente antes da Barra de Endereço destina-se a',
    visual: {
      type: 'windows-toolbar',
      caption: 'Barra de navegação do Explorador de Arquivos em Este Computador > Downloads',
      highlight: 'up-arrow',
    },
    options: [
      {
        letter: 'A',
        text: 'levar à tela seguinte.',
        comment:
          'INCORRETA. Avançar para a tela seguinte no histórico de navegação é função da seta para a direita (→), atalho Alt + Seta Direita.',
      },
      {
        letter: 'B',
        text: 'levar ao nível acima do atual, ou seja, Este Computador.',
        comment:
          'CORRETA. A seta para cima (↑ — atalho Alt + Seta para Cima) sobe um nível na hierarquia de pastas (diretório pai). Como o caminho atual é "Este Computador > Downloads", clicar nela leva diretamente a "Este Computador".',
      },
      {
        letter: 'C',
        text: 'desfazer a última ação realizada.',
        comment:
          'INCORRETA. Desfazer a última ação é feito com Ctrl + Z (ou no ícone Desfazer da Barra de Ferramentas de Acesso Rápido).',
      },
      {
        letter: 'D',
        text: 'levar à tela anterior.',
        comment:
          'INCORRETA. Voltar à pasta visitada anteriormente é função da seta para a esquerda (←), atalho Alt + Seta Esquerda.',
      },
      {
        letter: 'E',
        text: 'levar ao nível abaixo do atual Downloads, se existir.',
        comment:
          'INCORRETA. A seta aponta para CIMA justamente por subir para a pasta pai (nível superior), nunca descer para subpastas.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'Setas do Explorador de Arquivos: ← Voltar (Alt+←) | → Avançar (Alt+→) | ↑ Subir um nível na árvore de pastas (Alt+↑).',
  },
  {
    id: 58,
    code: 'VUNESP-2018-TJSP-ESC-INT-04',
    year: 2018,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2018 • Escrevente Técnico Judiciário (Interior)',
    topic: 'word',
    subtopic: 'Caixa de Texto — Formatar Forma (Cor da Linha/Borda)',
    enunciado:
      'Uma caixa de texto foi inserida em um documento que estava sendo editado no MS-Word 2016 (versão em português e em sua configuração padrão), por meio da guia Inserir, grupo Texto, botão Caixa de Texto. Caso se deseje alterar a cor da linha dessa caixa de texto, basta ajustar esse parâmetro após se',
    options: [
      {
        letter: 'A',
        text: 'selecionar a caixa de texto e pressionar a tecla de atalho Ctrl+T, que esse parâmetro será apresentado em um quadro.',
        comment:
          'INCORRETA. No MS-Word em português, Ctrl+T é o atalho para SELECIONAR TUDO no documento (ou dentro da caixa de texto), não para abrir formatação de linha.',
      },
      {
        letter: 'B',
        text: 'dar um duplo click com o botão esquerdo do mouse, em sua configuração padrão, sobre a borda dessa caixa, que esse parâmetro será apresentado em um quadro.',
        comment:
          'INCORRETA. O duplo clique sobre a borda ativa a guia contextual Formatar na faixa de opções, mas não abre automaticamente a caixa/painel de cor de linha no formato descrito.',
      },
      {
        letter: 'C',
        text: 'dar um click com o botão direito do mouse, em sua configuração padrão, dentro dessa caixa de texto e selecionar a opção "Formatar Borda...".',
        comment:
          'INCORRETA. Clicar com o botão direito DENTRO da caixa de texto abre o menu de contexto do TEXTO (Fonte, Parágrafo etc.), e não existe opção "Formatar Borda...".',
      },
      {
        letter: 'D',
        text: 'dar um click com o botão direito do mouse, em sua configuração padrão, sobre a borda dessa caixa de texto e selecionar a opção "Formatar Forma...".',
        comment:
          'CORRETA. Ao clicar com o botão direito exatamente SOBRE A BORDA da caixa de texto, abre-se o menu de contexto do objeto gráfico, contendo a opção "Formatar Forma..." — que abre o painel lateral com os grupos Preenchimento e Linha (onde se ajusta a cor, largura e estilo da borda).',
      },
      {
        letter: 'E',
        text: 'dar um duplo click com o botão esquerdo do mouse, em sua configuração padrão, dentro dessa caixa, que esse parâmetro será apresentado em um quadro.',
        comment:
          'INCORRETA. Duplo clique dentro de uma caixa de texto apenas seleciona a palavra clicada.',
      },
    ],
    correctAnswer: 'D',
    summaryTip:
      'No MS-Word, uma Caixa de Texto é tratada como uma FORMA. Clicar com botão direito na BORDA → "Formatar Forma..." abre Preenchimento e Linha!',
  },
  {
    id: 59,
    code: 'VUNESP-2017-TJSP-ESC-CAP-02',
    year: 2017,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2017 • Escrevente Técnico Judiciário (Capital)',
    topic: 'word',
    subtopic: 'Área de Transferência do Microsoft Office',
    enunciado:
      'A Área de Transferência do MS-Office 2016 permite que dados sejam transferidos entre os diversos aplicativos. Suponha que um usuário tenha aberto um arquivo do MS-Excel 2016 e outro do MS-Word 2016 e que, no Excel, algumas células tenham sido copiadas com o comando Ctrl + C.\n\nNo MS-Word 2016, na guia Página Inicial, caso a pequena seta no canto inferior direito do grupo "Área de Transferência" seja clicada,',
    visual: {
      type: 'windows-toolbar',
      caption: 'Guia Página Inicial → Grupo Área de Transferência (iniciador de caixa de diálogo ↘)',
      highlight: 'clipboard-arrow',
    },
    options: [
      {
        letter: 'A',
        text: 'todo o conteúdo da Área de Transferência será copiado para a posição após o cursor no texto.',
        comment:
          'INCORRETA. Para colar tudo de uma vez, é necessário abrir o painel lateral primeiro e então clicar no botão "Colar Tudo".',
      },
      {
        letter: 'B',
        text: 'uma janela lateral será aberta, exibindo todos os elementos colocados na Área de Transferência, além de botões diversos.',
        comment:
          'CORRETA. Clicar no iniciador de caixa de diálogo (setinha diagonal ↘) no canto inferior direito do grupo "Área de Transferência" abre o painel lateral "Área de Transferência" do Office, listando até 24 itens copiados (de Word, Excel, PowerPoint etc.) junto aos botões "Colar Tudo", "Limpar Tudo" e "Opções".',
      },
      {
        letter: 'C',
        text: 'o último elemento copiado para a Área de Transferência será colado na posição do cursor na forma "Manter Formatação Original".',
        comment:
          'INCORRETA. Quem cola diretamente o último item é o botão "Colar" (ou Ctrl + V), e não a setinha do canto do grupo.',
      },
      {
        letter: 'D',
        text: 'o último elemento copiado para a Área de Transferência será colado na posição do cursor na forma "Colar Especial".',
        comment:
          'INCORRETA. "Colar Especial" é acessado pela seta abaixo do botão Colar ou pelo atalho Ctrl + Alt + V.',
      },
      {
        letter: 'E',
        text: 'a Área de Transferência será limpa.',
        comment:
          'INCORRETA. Limpar a Área de Transferência exige clicar no botão "Limpar Tudo" dentro do painel lateral depois de abri-lo.',
      },
    ],
    correctAnswer: 'B',
    summaryTip:
      'A setinha diagonal (↘) no canto inferior direito do grupo "Área de Transferência" no Word/Excel abre o painel lateral da Área de Transferência do Office (até 24 itens + botões Colar Tudo e Limpar Tudo).',
  },
  {
    id: 60,
    code: 'VUNESP-2014-TJSP-ESC-01',
    year: 2014,
    orgao: 'TJ-SP',
    cargo: 'Escrevente Técnico Judiciário',
    cargoGroup: 'escrevente',
    provaLabel: 'TJ-SP 2014 • Escrevente Técnico Judiciário',
    topic: 'email',
    subtopic: 'Envio de Anexos e Independência da Cópia Local',
    enunciado:
      'Durante o preparo de uma mensagem de correio eletrônico, um usuário preencheu o campo Para com um e-mail válido e existente, anexou um documento do Microsoft Word existente em seu computador e clicou em Enviar. A mensagem foi transferida com sucesso. Porém, algum tempo depois, o usuário remetente apagou esse arquivo Word de seu computador.\n\nAo realizar essa ação,',
    options: [
      {
        letter: 'A',
        text: 'não aconteceu nada nas caixas postais do remetente e do destinatário.',
        comment:
          'CORRETA. Quando um arquivo é anexado e o e-mail é enviado com sucesso, uma CÓPIA independente do arquivo é codificada e transmitida junto com a mensagem (ficando tanto na pasta Itens Enviados do remetente quanto na Caixa de Entrada do destinatário). Apagar o arquivo original do disco local depois do envio não afeta em nada o e-mail enviado nem o recebido!',
      },
      {
        letter: 'B',
        text: 'não aconteceu nada na mensagem do destinatário, mas a mensagem do próprio remetente, que estava na Caixa de Saída, foi apagada, de forma automática.',
        comment:
          'INCORRETA. Primeiro, se a mensagem já foi transferida com sucesso, ela está em "Itens Enviados" (não na Caixa de Saída); segundo, excluir o arquivo do computador não apaga nenhuma mensagem.',
      },
      {
        letter: 'C',
        text: 'a mensagem, previamente transmitida, foi mantida na caixa postal do destinatário, porém sem o documento Word, que foi apagado de forma automática.',
        comment:
          'INCORRETA. O anexo tradicional é uma cópia embutida na mensagem (não um vínculo/link ao HD local), portanto permanece intacto na caixa postal do destinatário.',
      },
      {
        letter: 'D',
        text: 'não aconteceu nada na mensagem do destinatário e do remetente, mas o documento Word que estava anexado dentro da mensagem do próprio remetente foi apagado, de forma automática.',
        comment:
          'INCORRETA. A cópia salva em "Itens Enviados" do remetente também permanece íntegra com seu anexo intacto.',
      },
      {
        letter: 'E',
        text: 'a mensagem, previamente transmitida, também foi apagada da caixa postal do destinatário, de forma automática.',
        comment:
          'INCORRETA. O remetente não possui controle para apagar uma mensagem já entregue ao destinatário apenas deletando um arquivo em seu próprio PC.',
      },
    ],
    correctAnswer: 'A',
    summaryTip:
      'Diferença importante na VUNESP: Anexo tradicional de e-mail = CÓPIA independente (apagar no PC não afeta quem recebeu). Compartilhamento por LINK do OneDrive = referência à nuvem (se apagar/revogar na nuvem, o link deixa de funcionar!).',
  },
];
