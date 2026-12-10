import { TheoryModule } from '../types';

export const THEORY_MODULES: TheoryModule[] = [
  {
    id: 'windows',
    title: 'MS-Windows 10 e 11',
    subtitle: 'Explorador de Arquivos, Pastas, Atalhos, Área de Transferência e Operações com Mouse',
    editalWeight: '2 a 3 questões por prova (≈ 20% de Informática)',
    editalText:
      'MS-Windows 10 ou superior: conceito de pastas, diretórios, arquivos e atalhos, área de trabalho, área de transferência, manipulação de arquivos e pastas, uso dos menus, programas e aplicativos, interação com o conjunto de aplicativos do Microsoft-365.',
    imagePath: './images/teoria/windows.png',
    imageCaption: 'Infográfico: Área de Trabalho, Hierarquia do Explorador de Arquivos, Área de Transferência e Teclas de Atalho do Windows 10/11.',
    accentColor: 'sky',
    sections: [
      {
        id: 'win-regras-nomes',
        title: '1. Regras de Nomes de Arquivos, Pastas e Pesquisa com Curingas',
        badge: 'Altíssima incidência',
        content: [
          'No Windows 10 e 11, arquivos e pastas são organizados em uma estrutura hierárquica (árvore de diretórios) a partir da raiz de cada unidade (como C:\\). O sistema NÃO diferencia maiúsculas de minúsculas nos nomes (ou seja, "Edital.pdf" e "edital.pdf" não podem coexistir na mesma pasta), embora preserve a grafia digitada.',
          'O limite clássico de comprimento (MAX_PATH) na configuração padrão do Windows é de aproximadamente 260 caracteres — e atenção: esse limite INCLUI todo o caminho de pastas (ex.: C:\\TJSP\\Cartorio\\...) somado ao nome do arquivo e sua extensão.',
        ],
        bulletPoints: [
          {
            label: 'Os 9 caracteres PROIBIDOS',
            detail: '\\  /  :  *  ?  "  <  >  | — nenhum deles pode constar no nome nem na extensão de um arquivo ou pasta. Já hífen (-), sublinhado (_), ponto (.), parênteses () e espaços SÃO permitidos.',
          },
          {
            label: 'Curingas na pesquisa do Explorador',
            detail: 'Asterisco (*) substitui zero ou mais caracteres; interrogação (?) substitui exatamente 1 caractere. Atenção ao padrão da prova TJ-SP 2025: o sublinhado (_) separa palavras na busca! Logo, pesquisar "ind*" encontra "indicativo_correto.txt" E "busca_indicios.txt", mas NÃO encontra "normas_sindicato.txt".',
          },
          {
            label: 'Atributos de Pasta (Botão direito → Propriedades → aba Geral)',
            detail: 'Existem exatamente 2 caixas diretas na seção Atributos: "Somente leitura (só se aplica a arquivos da pasta)" e "Oculto". Compactação e criptografia ficam dentro do botão "Avançados...".',
          },
        ],
        vunespTrap: {
          title: 'Pegadinha VUNESP — Atalhos (.lnk) e Exclusão',
          text: 'Apagar um ATALHO nunca apaga o arquivo original. E apagar o ARQUIVO ORIGINAL (mandando para a Lixeira) NÃO apaga o atalho automaticamente — o atalho continua existindo, porém quebrado até que o arquivo seja restaurado no local original!',
        },
      },
      {
        id: 'win-arrastar-selecionar',
        title: '2. Operações com Mouse: Arrastar, Selecionar (Ctrl vs Shift) e Exclusão',
        badge: 'Cobrado em 2023 e 2024',
        content: [
          'A VUNESP adora descrever situações práticas no Explorador de Arquivos envolvendo cliques com o botão principal (esquerdo) combinados com CTRL, SHIFT ou ALT, além do comportamento de arrastar entre pastas.',
        ],
        table: {
          headers: ['Ação no Explorador de Arquivos', 'Comportamento Padrão no Windows 10/11', 'Exemplo Prático'],
          rows: [
            ['Arrastar na MESMA unidade (C: → C:)', 'MOVE o arquivo/pasta (tira da origem)', 'Arrastar de C:\\TEMP para C:\\Docs'],
            ['Arrastar para unidade DIFERENTE (C: → Pen Drive E:)', 'COPIA o arquivo/pasta (mantém na origem)', 'Arrastar Pasta A de C: para Pen Drive'],
            ['CTRL + Arrastar (qualquer unidade)', 'SEMPRE COPIA (sinal "+" no cursor)', 'Força cópia dentro do mesmo disco C:'],
            ['SHIFT + Arrastar (qualquer unidade)', 'SEMPRE MOVE (força mover)', 'Move do HD C: para o Pen Drive'],
            ['ALT + Arrastar (qualquer unidade)', 'SEMPRE CRIA ATALHO (setinha no cursor)', 'Cria atalho na Área de Trabalho'],
            ['DELETE (disco local C:)', 'Envia para a Lixeira (desfazível com Ctrl+Z)', 'Pode ser restaurado posteriormente'],
            ['SHIFT + DELETE (ou Delete em Pen Drive)', 'Exclusão PERMANENTE (pula a Lixeira!)', 'NÃO pode ser desfeito com Ctrl+Z'],
          ],
        },
        practicalExample: {
          title: 'Seleção combinada CTRL + depois SHIFT (Câmara Bady Bassitt / Padrão TJ-SP)',
          steps: [
            'Pasta contém: Pasta1, Pasta2, Arq1, Arq2, Arq3, Arq4, Arq5, Arq6.',
            'Com CTRL pressionado, clica em Pasta1, Arq1 e Arq2 → seleciona esses 3 itens alternados (âncora = último clique: Arq2).',
            'SOLTA CTRL, segura apenas SHIFT e clica em Arq6.',
          ],
          result:
            'Ficam selecionados APENAS Arq2, Arq3, Arq4, Arq5 e Arq6! O SHIFT sozinho desmarca Pasta1 e Arq1 e cria um bloco contínuo a partir da última âncora (Arq2) até Arq6.',
        },
      },
      {
        id: 'win-clipboard-atalhos',
        title: '3. Área de Transferência e Teclas de Atalho Essenciais do Windows',
        content: [
          'A Área de Transferência do Windows 10 e 11 evoluiu: além de guardar o último item copiado (Ctrl+C) ou recortado (Ctrl+X), ela possui um Histórico ativável em Configurações → Sistema → Área de Transferência.',
          'Com o histórico ativado (atalho Windows + V), o Windows armazena até 25 itens recentes (textos, HTML e imagens até 4 MB), permite FIXAR itens frequentes (impedindo que sumam ao reiniciar) e sincronizar entre dispositivos via conta Microsoft.',
        ],
        table: {
          headers: ['Atalho de Teclado', 'Função no Windows 10 / 11', 'Cuidado / Pegadinha VUNESP'],
          rows: [
            ['Win + E', 'Abre o Explorador de Arquivos', 'Não confundir com Win + R (Executar)'],
            ['Win + V', 'Abre o Histórico da Área de Transferência', 'NÃO é Win + H (Win + H é Ditado por Voz!)'],
            ['Win + D', 'Mostra/oculta a Área de Trabalho (minimiza tudo)', 'Diferente de Win + M (só minimiza)'],
            ['Win + L', 'Bloqueia a tela / computador (Lock)', 'Muito útil ao levantar da mesa do cartório'],
            ['Win + Tab', 'Abre a Visão de Tarefas (Áreas de Trabalho virtuais)', 'Permite criar/gerenciar desktops virtuais'],
            ['Win + P', 'Abre opções de Projetar (Duplicar / Estender tela)', 'Não confundir com Visão de Tarefas'],
            ['Win + Shift + S', 'Ferramenta de Captura de Tela (recorte)', 'Salva o recorte na Área de Transferência'],
            ['F2 (no Explorador)', 'Renomeia o arquivo ou pasta selecionado', 'No Excel, F2 edita a célula selecionada'],
            ['Alt + Seta p/ Cima (↑)', 'Sobe um nível na hierarquia de pastas', 'Igual à setinha ↑ antes da barra de endereço'],
            ['Ctrl + Z (no Explorador)', 'Desfaz última ação (renomear, mover, excluir p/ Lixeira)', 'Não desfaz Shift + Delete!'],
          ],
        },
      },
    ],
  },
  {
    id: 'word',
    title: 'MS-Word 365 (ref. 2016)',
    subtitle: 'Formatação, Parágrafos, Marcas Ocultas, Listas, Tabelas, Quebras, Revisão e Impressão',
    editalWeight: '2 a 3 questões por prova (≈ 20% de Informática)',
    editalText:
      'MS-Word 2016 ou superior (Microsoft 365): estrutura básica dos documentos, edição e formatação de textos, cabeçalhos, parágrafos, fontes, colunas, marcadores simbólicos e numéricos, tabelas, impressão, controle de quebras e numeração de páginas, legendas, índices, inserção de objetos, campos predefinidos, caixas de texto.',
    imagePath: './images/teoria/word.png',
    imageCaption: 'Infográfico: Estrutura de página do MS-Word 365 — Cabeçalho, Formatação de Fonte, Listas, Quebras e Controle de Alterações.',
    accentColor: 'blue',
    sections: [
      {
        id: 'word-formatacao',
        title: '1. Formatação de Fonte, Comportamento de Interruptores e Seleção',
        badge: 'Caiu em 2023, 2024 e 2025',
        content: [
          'Os botões Negrito (Ctrl+N), Itálico (Ctrl+I) e Sublinhado (Ctrl+S), localizados em Página Inicial → grupo Fonte, funcionam como interruptores (liga/desliga) cumulativos e são herdados ao pressionar Enter.',
          'A VUNESP testa com frequência o comportamento com SELEÇÃO MISTA: se você selecionar 5 palavras onde 4 estão sublinhadas e 1 não está, o botão Sublinhado aparece DESMARCADO — logo, pressioná-lo UMA vez aplica sublinhado em TODAS as 5 palavras (para tirar de todas seriam necessários dois cliques!).',
        ],
        table: {
          headers: ['Efeito / Ação no Word', 'Onde fica / Atalho (PT-BR)', 'Resultado Visual'],
          rows: [
            ['Sobrescrito (x²)', 'Página Inicial → Fonte | Ctrl + Shift + +', 'Letras pequenas ACIMA da linha (ex.: 10², 1º)'],
            ['Subscrito (x₂)', 'Página Inicial → Fonte | Ctrl + =', 'Letras pequenas ABAIXO da linha (ex.: H₂O)'],
            ['Tachado (abc)', 'Página Inicial → Fonte', 'Linha horizontal cortando o MEIO do texto'],
            ['Versalete', 'Caixa de diálogo Fonte (Ctrl + D)', 'Minúsculas exibidas como MAIÚSCULAS menores'],
            ['Pincel de Formatação', 'Página Inicial → Área de Transferência', 'Copia só a formatação (2 cliques = aplica várias vezes)'],
            ['Mostrar Tudo (¶)', 'Página Inicial → Parágrafo | Ctrl + *', 'Mostra · (espaço), → (TAB), ¶ (Enter), ↵ (Shift+Enter)'],
          ],
        },
        vunespTrap: {
          title: 'Pegadinha Clássica — Espaço (·) vs Tabulação (→)',
          text: 'Quando o botão Mostrar Tudo (¶) está ativo, a seta para a direita (→) NÃO é espaço em branco — ela representa a tecla TAB! Cada espaço digitado com a barra de espaço aparece como um pontinho central (·).',
        },
      },
      {
        id: 'word-guias-recursos',
        title: '2. Mapa das Guias da Faixa de Opções (Onde a VUNESP Esconde Cada Comando)',
        badge: 'Mapa Mental de Prova',
        content: [
          'Metade das questões teóricas de Word da VUNESP pergunta em qual GUIA e GRUPO está um determinado botão. Memorize este mapa definitivo do Microsoft Word 365:',
        ],
        table: {
          headers: ['Guia do MS-Word', 'Grupos Principais', 'Comandos Mais Cobrados pela VUNESP'],
          rows: [
            ['Página Inicial', 'Área de Transferência, Fonte, Parágrafo, Estilos, Editando', 'Colar, Pincel, N/I/S, Sobrescrito, Tachado, Alinhamentos, Marcadores/Numeração, Mostrar Tudo (¶), Localizar (Ctrl+L), Substituir (Ctrl+U)'],
            ['Inserir', 'Páginas, Tabelas, Ilustrações, Cabeçalho e Rodapé, Texto', 'Quebra de Página (Ctrl+Enter), Tabela, Formas, SmartArt, Cabeçalho, Rodapé, Número de Página, Caixa de Texto'],
            ['Design', 'Formatação do Documento, Plano de Fundo da Página', 'Temas, Marca d’água, Cor da Página, Bordas da Página'],
            ['Layout', 'Configurar Página, Parágrafo, Organizar', 'Margens, Orientação (Retrato/Paisagem), Tamanho, Colunas, Quebras (Página e Seção), Hifenização, Avançar/Recuar objetos'],
            ['Referências', 'Sumário, Notas de Rodapé, Legendas, Índice', 'Sumário (automático via Estilos), Inserir Legenda, Índice de Ilustrações, Marcar Entrada + Inserir Índice (remissivo)'],
            ['Revisão', 'Revisão de Texto, Comentários, Controle, Alterações, Proteger', 'Ortografia e Gramática (F7), Contar Palavras, Novo Comentário, Controlar Alterações (Ctrl+Shift+E), Aceitar/Rejeitar'],
            ['Exibir', 'Modos de Exibição, Mostrar, Zoom, Janela', 'Modo de Leitura, Layout de Impressão (padrão), Layout da Web, Régua, Linhas de Grade, Painel de Navegação, Dividir janela'],
          ],
        },
      },
      {
        id: 'word-objetos-impressao',
        title: '3. SmartArt, Objetos Sobrepostos, Listas Numeradas e Impressão',
        content: [
          '• SmartArt (Inserir → Ilustrações → SmartArt): memorize as 8 categorias oficiais pelo mnemônico LI-PRO-CI-HI-RE-MA-PI-IM → Lista, Processo, Ciclo, Hierarquia, Relação, Matriz, Pirâmide e Imagem.',
          '• Empilhamento de Formas: cada nova forma inserida sobrepõe a anterior. O botão "Avançar" sobe APENAS 1 camada (enquanto "Trazer para a Frente" joga para o topo absoluto). O botão "Recuar" desce 1 camada ("Enviar para Trás" vai para o fundo absoluto).',
          '• Listas Numeradas: para iniciar uma lista existente em outro número (ex.: mudar de 1–5 para começar em 20), clique com o BOTÃO DIREITO (secundário) sobre o número 1 → "Definir Valor de Numeração...".',
          '• Tabelas: "Dividir células" (Layout da Tabela) divide SOMENTE a célula onde o cursor está (aumentando o total de células da tabela sem alterar as outras linhas!).',
          '• Arquivo → Imprimir → Impressão Personalizada: permite digitar no campo "Páginas:" páginas avulsas separadas por vírgula e intervalos com hífen (ex.: 1, 4, 8-12).',
        ],
      },
    ],
  },
  {
    id: 'excel',
    title: 'MS-Excel 365 (ref. 2016)',
    subtitle: 'Referências ($), Fórmulas Essenciais (SE, PROCV, CONT.SE, MAIOR/MENOR, Datas), CSV e Impressão',
    editalWeight: '2 a 3 questões por prova (≈ 20% — maior diferencial de nota!)',
    editalText:
      'MS-Excel 2016 ou superior (Microsoft 365): estrutura básica das planilhas, conceitos de células, linhas, colunas, pastas e gráficos, elaboração de tabelas e gráficos, uso de fórmulas, funções e macros, impressão, inserção de objetos, campos predefinidos, controle de quebras e numeração de páginas, obtenção de dados externos, classificação de dados.',
    imagePath: './images/teoria/excel.png',
    imageCaption: 'Infográfico: Grade de células, Barra de Fórmulas, Referências Absolutas, Funções Lógicas e Gráficos no MS-Excel 365.',
    accentColor: 'emerald',
    sections: [
      {
        id: 'excel-referencias',
        title: '1. Operadores, Intervalos (: vs ;) e Referências Relativas/Absolutas ($)',
        badge: 'Base de todas as questões',
        content: [
          'Toda fórmula no Excel começa com "=" (ou +, -). No Excel em português do Brasil, dois símbolos causam 80% das pegadinhas:',
        ],
        bulletPoints: [
          {
            label: 'Dois pontos (:) = ATÉ (intervalo contínuo)',
            detail: '=SOMA(A1:A5) soma A1, A2, A3, A4 e A5. Já "B:B" representa a coluna B INTEIRA.',
          },
          {
            label: 'Ponto e vírgula (;) = E (separa argumentos)',
            detail: '=SOMA(A1;A5) soma APENAS A1 e A5! Também separa os argumentos de todas as funções em português.',
          },
          {
            label: 'Cifrão ($) = TRAVA ao copiar/arrastar (atalho F4)',
            detail: 'A1 (relativa: muda coluna e linha) | $A$1 (absoluta: nunca muda!) | A$1 (mista: trava só a linha 1) | $A1 (mista: trava só a coluna A).',
          },
          {
            label: 'Operadores de comparação',
            detail: '= (igual), <> (DIFERENTE!), > (maior), >= (maior ou igual), < (menor), <= (menor ou igual). E "&" concatena textos (=B2&"-"&C2).',
          },
        ],
      },
      {
        id: 'excel-funcoes',
        title: '2. As 12 Funções Favoritas da VUNESP no TJ-SP',
        badge: 'Top 12 — Memorize!',
        content: [
          'Analisando todas as provas do TJ-SP (2017 a 2025), praticamente 100% das questões de fórmulas usam combinações destas 12 funções:',
        ],
        table: {
          headers: ['Função e Sintaxe', 'O que faz exatamente', 'Exemplo e Cuidado VUNESP'],
          rows: [
            ['=SOMA(intervalo)', 'Soma números do intervalo', '=SOMA(A1:B5) — expandir coluna no meio atualiza o intervalo!'],
            ['=MÉDIA(intervalo)', 'Média aritmética (soma ÷ qtd números)', 'Ignora células vazias e textos; mas ZEROS entram na conta!'],
            ['=MAIOR(matriz; k)', 'Retorna o k-ésimo maior valor', 'Repetições CONTAM! Em {9, 9, 7}, o 2º maior é 9 (não 7).'],
            ['=MENOR(matriz; k)', 'Retorna o k-ésimo menor valor', 'Igual: repetições CONTAM! (=MÍNIMO equivale a MENOR(...;1)).'],
            ['=SE(teste; se_V; se_F)', 'Decisão lógica condicional', 'Combine com E() (todos V) e OU() (pelo menos 1 V).'],
            ['=CONT.NÚM(intervalo)', 'Conta células com NÚMEROS', 'Inclui negativos, zero, datas e fórmulas com resultado numérico.'],
            ['=CONT.VALORES(intervalo)', 'Conta células NÃO VAZIAS', 'Conta números + textos + fórmulas (tudo que não está vazio).'],
            ['=CONT.SE(interv; "crit")', 'Conta células que atendem 1 critério', 'Critérios com operador vão entre aspas: =CONT.SE(A1:A9;">=5").'],
            ['=CONT.SES(i1;c1;i2;c2)', 'Conta com 2 ou mais critérios (E)', 'Ex.: =CONT.SES(C2:C31;"A";B2:B31;">=160").'],
            ['=SOMASE(interv;"crit";[soma])', 'Soma células que atendem critério', 'Se omitir o 3º argumento, soma o próprio 1º intervalo!'],
            ['=PROCV(val; tab; col; [0])', 'Procura na 1ª COLUNA e retorna "col"', 'Sempre trave a tabela com "$" ao arrastar! Ex.: A$2:B$4.'],
            ['=DIA(data) / =DIATRABALHOTOTAL', 'DIA extrai dia (1–31); DIATRABALHOTOTAL conta dias úteis', 'Feriado que cai em sábado/domingo NÃO é descontado 2 vezes!'],
          ],
        },
        vunespTrap: {
          title: 'Pegadinha Mortal — Arquivo .CSV vs .XLSX e Área de Impressão',
          text: '1) Salvar um arquivo mantendo formato .CSV salva APENAS a planilha ativa em texto puro — descarta outras planilhas, formatações, gráficos e Tabelas Dinâmicas!\n2) Guia Layout da Página → botão Área de Impressão tem APENAS 2 opções: "Definir área de impressão" e "Limpar área de impressão".\n3) Guia DADOS contém "Obter Dados Externos" (SQL Server, Web, CSV) e "Classificar e Filtrar".',
        },
      },
    ],
  },
  {
    id: 'email',
    title: 'Correio Eletrônico (Outlook & Gmail)',
    subtitle: 'Campos Para, Cc e Cco, Responder a Todos vs Encaminhar, Anexos e Pastas Padrão',
    editalWeight: '1 a 2 questões por prova (≈ 14% — questão garantida!)',
    editalText:
      'Correio Eletrônico: uso de correio eletrônico, preparo e envio de mensagens, anexação de arquivos (referência: Microsoft Outlook e Webmail como Gmail).',
    imagePath: './images/teoria/email.png',
    imageCaption: 'Infográfico: Fluxo de envio de e-mail — Visibilidade dos destinatários em Para, Cc e Cco (Cópia Oculta) e entrega de anexos.',
    accentColor: 'amber',
    sections: [
      {
        id: 'email-campos',
        title: '1. A Lógica Completa de Para, Cc e Cco (E a Contagem de Respostas)',
        badge: 'Cai em TODA prova da VUNESP',
        content: [
          'As questões de e-mail da VUNESP quase sempre montam um cenário de envio envolvendo Para, Cc (Com Cópia / Carbon Copy) e Cco (Com Cópia Oculta / Blind Carbon Copy — Bcc em inglês). Domine estas 5 leis invioláveis:',
        ],
        bulletPoints: [
          {
            label: 'Lei 1 — Campo "Para" pode ficar vazio',
            detail: 'É perfeitamente possível enviar um e-mail deixando "Para:" em branco, desde que exista ao menos um destinatário em "Cc:" ou "Cco:".',
          },
          {
            label: 'Lei 2 — Todos recebem a mensagem E os anexos',
            detail: 'Quem está em Para, Cc ou Cco recebe igualmente o corpo da mensagem e TODOS os arquivos anexados. O campo Cco não oculta anexos — oculta apenas endereços!',
          },
          {
            label: 'Lei 3 — Quem vê quem?',
            detail: 'Todos (Para, Cc e Cco) veem o Remetente (De), Para e Cc. Porém NINGUÉM (nem Para, nem Cc, nem outros Cco entre si!) vê quem está em Cco.',
          },
          {
            label: 'Lei 4 — Quem recebe quando alguém clica em "Responder a Todos"?',
            detail: 'Recebem todos os que o respondente CONSEGUE VER (exceto ele mesmo): o Remetente original + demais de Para + todos de Cc. Quem estava em Cco NÃO recebe a resposta dos outros! Porém, se o PRÓPRIO destinatário em Cco clicar em "Responder a Todos", a resposta dele VAI para o Remetente + Para + Cc (revelando sua presença!).',
          },
          {
            label: 'Lei 5 — Anexo é cópia independente',
            detail: 'Após o envio com sucesso, apagar o arquivo do seu computador NÃO afeta o anexo na sua pasta Itens Enviados nem na Caixa de Entrada do destinatário.',
          },
        ],
      },
      {
        id: 'email-acoes-pastas',
        title: '2. Responder vs Encaminhar, Prefixos de Assunto e Pastas do Outlook',
        content: [
          'A VUNESP testa detalhes operacionais tanto do cliente instalado (Microsoft Outlook 365) quanto de webmails (Gmail). Compare cuidadosamente as ações:',
        ],
        table: {
          headers: ['Ação', 'Destinatários preenchidos', 'Mantém anexos originais?', 'Prefixo no Assunto'],
          rows: [
            ['Responder', 'Apenas o Remetente original', 'NÃO (por padrão)', 'RE: ou RES:'],
            ['Responder a Todos', 'Remetente + Para + Cc (menos Cco e você)', 'NÃO (por padrão)', 'RE: ou RES:'],
            ['Encaminhar', 'Nenhum (você digita os novos destinatários)', 'SIM! (mantém os anexos)', 'ENC: ou FWD:'],
          ],
        },
        practicalExample: {
          title: 'Ciclo de Vida das Pastas no Microsoft Outlook (Caiu em Oficial 2023 e UNIFESP 2024)',
          steps: [
            '1. Começou a digitar e fechou antes de clicar em Enviar → fica em RASCUNHOS.',
            '2. Clicou em Enviar, mas o PC está sem internet / enviando → fica temporariamente na CAIXA DE SAÍDA.',
            '3. Mensagem enviada com sucesso → move-se automaticamente para ITENS ENVIADOS.',
            '4. Destinatário recebe a mensagem → chega na CAIXA DE ENTRADA (ou Lixo Eletrônico se for spam).',
            '5. Destinatário apaga a mensagem → move-se para ITENS EXCLUÍDOS (no Gmail: Lixeira).',
          ],
          result:
            'No Gmail, também lembre: (a) "Aviso de anexo criptografado" significa que o antivírus do Gmail não consegue ler o conteúdo, mas o usuário PODE baixar normalmente via web; (b) Botão Mais (⋮) → "Criar evento" cria compromisso no Google Agenda.',
        },
      },
    ],
  },
  {
    id: 'internet',
    title: 'Internet, URLs, Buscas & Navegadores',
    subtitle: 'Anatomia de URL, Operadores Avançados do Google, Modo Anônimo e Atalhos do Chrome/Edge',
    editalWeight: '2 questões por prova (≈ 14% de Informática)',
    editalText:
      'Internet: navegação internet, conceitos de URL, links, sites, busca e impressão de páginas.',
    imagePath: './images/teoria/internet.png',
    imageCaption: 'Infográfico: Navegação segura (HTTPS/Cadeado), Anatomia de URL, Operadores de Busca no Google e Modo Anônimo.',
    accentColor: 'cyan',
    sections: [
      {
        id: 'net-url',
        title: '1. Anatomia Completa de uma URL (Uniform Resource Locator)',
        badge: 'Cobrado em 2021, 2023 e 2024',
        content: [
          'A URL é o endereço padronizado que localiza um recurso na Internet. A VUNESP cobra cada pedacinho de uma URL completa, usando exemplos como: https://www.site.com:8080/pasta/arquivo.html?id=123&utm_source=google#section1',
        ],
        table: {
          headers: ['Parte da URL', 'Exemplo', 'Significado Oficial (RFC / VUNESP)'],
          rows: [
            ['Esquema / Protocolo', 'https:// (ou http, ftp, mailto)', 'Primeiro bloco antes de ":". Define o protocolo. HTTPS (cadeado) = conexão criptografada/segura (porta padrão 443; HTTP = 80).'],
            ['Domínio / Host', 'www.site.com', 'Endereço da máquina/servidor que disponibiliza o recurso (NÃO confundir com caminho!).'],
            ['Porta (opcional)', ':8080', 'Número da porta lógica no servidor após ":". Omitida quando padrão (80 HTTP / 443 HTTPS).'],
            ['Caminho (Path)', '/pasta/arquivo.html', 'Diretórios e nome do arquivo/recurso dentro do servidor.'],
            ['Query String (opcional)', '?id=123&utm_source=google', 'Parâmetros de consulta em ASCII após "?", separados por "&". Parâmetros "utm_" são de rastreamento (removíveis!).'],
            ['Fragmento (opcional)', '#section1', 'Âncora após "#" que rola diretamente até uma seção específica dentro da página HTML.'],
          ],
        },
      },
      {
        id: 'net-google',
        title: '2. Operadores de Refinamento de Busca no Google',
        badge: 'Caiu em 2023 e 2025!',
        content: [
          'A VUNESP exige o uso exato dos operadores do buscador Google (atenção especial à prova TJ-SP 2025 que cobrou allintext:):',
        ],
        table: {
          headers: ['Operador / Sintaxe', 'Exemplo', 'O que retorna no Google'],
          rows: [
            ['"frase exata"', '"escrevente técnico judiciário"', 'Páginas com as palavras exatamente nessa ordem contígua'],
            ['-palavra (hífen colado)', 'velocidade jaguar -carro', 'Exclui resultados que contenham a palavra "carro"'],
            ['* (asterisco curinga)', 'maior * do Brasil', 'Substitui palavras desconhecidas ou variáveis na frase'],
            ['site:dominio', 'edital site:tjsp.jus.br', 'Busca SOMENTE dentro do domínio especificado'],
            ['filetype:extensao', 'normas corregedoria filetype:pdf', 'Retorna apenas arquivos daquele formato (ex.: PDF)'],
            ['related:dominio', 'related:tjsp.jus.br', 'Encontra sites similares/relacionados ao domínio'],
            ['intext:termo', 'intext:segurança dados', 'Exige apenas "segurança" no corpo (texto) da página'],
            ['allintext:t1 t2 t3', 'allintext:segurança dados privacidade', 'Exige TODOS os termos simultaneamente no CORPO da página!'],
            ['intitle: / allintitle:', 'allintitle:concurso tjsp', 'Exige o termo (ou todos os termos) no TÍTULO da página'],
            ['OR (em MAIÚSCULAS)', 'escrevente OR oficial', 'Retorna páginas com um termo, outro ou ambos'],
          ],
        },
      },
      {
        id: 'net-chrome-atalhos',
        title: '3. Navegação Anônima e Atalhos "Falsos Amigos" do Chrome/Edge',
        content: [
          'No modo Anônimo (Chrome: Ctrl+Shift+N | Edge: Ctrl+Shift+N | Firefox: Ctrl+Shift+P), o navegador NÃO salva no PC o histórico, cookies, cache nem dados de formulários. MAS ATENÇÃO: (1) arquivos baixados (Downloads) e Favoritos adicionados CONTINUAM salvos no computador; (2) o modo anônimo NÃO oculta sua navegação do provedor de internet, do administrador da rede ou dos sites visitados!',
        ],
        table: {
          headers: ['Atalho no Chrome / Edge', 'Ação no Navegador', 'Pegadinha comparando com MS-Word PT-BR'],
          rows: [
            ['Ctrl + F', 'Localizar palavra na página', 'No Word PT-BR localizar é Ctrl + L!'],
            ['Ctrl + L (ou Alt + D / F6)', 'Seleciona a Barra de Endereços', 'No Word PT-BR é Localizar!'],
            ['Ctrl + H', 'Abre o Histórico de navegação', 'No Word PT-BR Substituir é Ctrl + U (e Ctrl+H em inglês)!'],
            ['Ctrl + D', 'Adiciona página aos Favoritos', 'No Word PT-BR abre a janela Fonte!'],
            ['Ctrl + J', 'Abre a lista de Downloads', 'No Word PT-BR Justifica o parágrafo!'],
            ['Ctrl + T / Ctrl + W', 'Nova aba / Fecha a aba atual', 'Ctrl + Shift + T REABRE a última aba fechada!'],
            ['Ctrl + Clique em link', 'Abre o link em NOVA ABA (mantém aba atual)', 'Mantém botão Voltar da aba original inativo (Oficial 2023!)'],
            ['Ctrl + P / F5 / Ctrl+F5', 'Imprimir / Atualizar / Atualizar ignorando cache', 'Ctrl + Shift + N abre janela Anônima (Chrome/Edge)'],
          ],
        },
      },
    ],
  },
  {
    id: 'teams',
    title: 'Microsoft Teams',
    subtitle: 'Equipes, Canais (Padrão, Privado e Compartilhado), Reuniões, Chat (@menções) e Coautoria',
    editalWeight: '1 a 3 questões por prova (presente em TODAS desde 2021!)',
    editalText:
      'MS-Teams: chats, chamadas de áudio e vídeo, criação de grupos, trabalho em equipe: Word, Excel, PowerPoint, SharePoint e OneNote, agendamento de reuniões e gravação.',
    imagePath: './images/teoria/teams.png',
    imageCaption: 'Infográfico: Estrutura de Equipes e Canais, Barra de Reunião (Exibição/Compartilhar), @Menções e Agendamento no MS-Teams.',
    accentColor: 'indigo',
    sections: [
      {
        id: 'teams-canais',
        title: '1. Equipes, Papéis e os 3 Tipos de Canais (Tema nº 1 da VUNESP!)',
        badge: 'Cobrado em 2021, 2023 e 2024',
        content: [
          'Uma Equipe no Microsoft Teams reúne pessoas para colaborar em conversas, reuniões e arquivos. Ao criar uma equipe, nasce automaticamente o canal "Geral" com duas guias padrão: POSTAGENS e ARQUIVOS (o antigo Wiki foi descontinuado).',
          'Os participantes de uma equipe assumem 3 papéis: Proprietário (interno, gerencia a equipe), Membro (interno comum) e Convidado (exclusivo para pessoas EXTERNAS à organização, com permissões limitadas).',
        ],
        table: {
          headers: ['Tipo de Canal', 'Quem pode acessar?', 'Pode ter Moderação?', 'Pode ser convertido depois?'],
          rows: [
            ['Padrão', 'TODOS os membros da equipe (aberto)', 'SIM! (exceto canal Geral)', 'NÃO pode virar Privado!'],
            ['Privado (🔒)', 'Apenas um SUBCONJUNTO convidado da equipe', 'NÃO (gerido por proprietários)', 'NÃO pode virar Padrão!'],
            ['Compartilhado', 'Pessoas DENTRO e FORA da equipe ou organização', 'NÃO', 'NÃO pode ser convertido!'],
          ],
        },
        vunespTrap: {
          title: 'Pegadinha Literal — Conversão e Limites de Canais',
          text: '1) Um canal Padrão NÃO pode ser convertido em Privado, e um canal Privado NÃO pode ser convertido em Padrão!\n2) Cada equipe comporta até 200 canais padrão e 30 canais privados (NUNCA "máximo de 5 canais").\n3) Arquivos de um Canal ficam armazenados no SharePoint da equipe; arquivos enviados em um Chat ficam no OneDrive de quem enviou.',
        },
      },
      {
        id: 'teams-reunioes-chat',
        title: '2. Reuniões, Planos, Barra de Ferramentas, Configurações e @Menções',
        content: [
          'Domine os detalhes exatos das telas do Microsoft Teams que a VUNESP vem cobrando nas provas de 2023, 2024 e 2025:',
        ],
        bulletPoints: [
          {
            label: 'Citar/Notificar alguém no Chat (TJ-SP 2025)',
            detail: 'Digite @nome (ex.: @fulano) para mencionar um usuário e disparar notificação automática no feed de Atividades. Também funcionam @canal e @equipe.',
          },
          {
            label: 'Versão Gratuita do MS-Teams (TJ-SP 2023)',
            detail: 'Suporta até 100 participantes por reunião em grupo, duração máxima de 60 minutos, chat ilimitado e 5 GB de armazenamento em nuvem. (Nos planos pagos/Microsoft 365: até 300 participantes e reuniões de até 30 horas).',
          },
          {
            label: 'Agendamento Recorrente no Calendário (TJ-SP 2023)',
            detail: 'Opções predeterminadas: "Não se repete", "Todos os dias da semana (Seg a Sex)", "Diariamente", "Semanalmente", "Mensalmente", "Anualmente" e "Personalizar". (NÃO existem "De hora em hora", "Bimestralmente" nem "Trimestralmente" como opções prontas!).',
          },
          {
            label: 'Barra de Ferramentas da Reunião (TJ-SP 2023 e 2024)',
            detail: 'Ícone "Compartilhar" (seta para cima em retângulo) compartilha tela/janela/PowerPoint; ícone "Exibição" oferece modos como Galeria, Galeria grande, Modo Conferência, Orador e Tela cheia.',
          },
          {
            label: 'Configurações → Aparência e acessibilidade (TJ-SP 2024)',
            detail: 'Temas: "Seguir tema do sistema operacional", "Claro", "Escuro" e "Alto contraste". Densidade do chat: "Confortável" ou "Compacta".',
          },
        ],
      },
    ],
  },
  {
    id: 'onedrive',
    title: 'Microsoft OneDrive (Nuvem)',
    subtitle: 'Arquivos sob Demanda (Ícones de Status), Cofre Pessoal, Backup e Compartilhamento',
    editalWeight: '1 a 2 questões por prova (presente em TODAS desde 2023!)',
    editalText:
      'OneDrive: armazenamento em nuvem, sincronização de arquivos e pastas (Arquivos sob Demanda), Cofre Pessoal, configurações de backup e compartilhamento.',
    imagePath: './images/teoria/onedrive.png',
    imageCaption: 'Infográfico: Sincronização multiplataforma do OneDrive, Status de Arquivos sob Demanda e segurança do Cofre Pessoal.',
    accentColor: 'violet',
    sections: [
      {
        id: 'od-status',
        title: '1. Os 3 Ícones de Status do OneDrive (Arquivos sob Demanda)',
        badge: 'Tema nº 1 de OneDrive!',
        content: [
          'Quando o OneDrive está integrado ao Explorador de Arquivos do Windows 10/11 com o recurso "Arquivos sob Demanda" ativado, a coluna "Status" exibe ícones que indicam onde o arquivo realmente está armazenado. Essa tabela já resolveu questões de Escrevente 2023, Oficial 2023 e Escrevente 2025!',
        ],
        table: {
          headers: ['Ícone na Coluna Status', 'Nome do Status', 'Consome espaço no disco local?', 'Precisa baixar ao dar duplo clique?', 'Pode perder cópia local por falta de espaço?'],
          rows: [
            ['☁️ Nuvem azul vazada', 'Disponível somente online', 'NÃO (0 bytes no disco)', 'SIM (exige internet)', 'Já está somente na nuvem'],
            ['⚪✓ Círculo branco com check verde', 'Disponível neste dispositivo', 'SIM (baixado no disco)', 'NÃO (abre offline)', 'SIM! O Windows pode liberar espaço automaticamente (TJ-SP 2025!)'],
            ['🟢✓ Círculo verde sólido com check branco', 'Sempre disponível neste dispositivo', 'SIM (fixado no disco)', 'NÃO (abre sempre offline)', 'NÃO! Permanece sempre baixado no dispositivo'],
          ],
        },
      },
      {
        id: 'od-cofre-config',
        title: '2. Cofre Pessoal, Configurações Avançadas e Pastas Compartilhadas',
        badge: 'Cobrado 4x em 2024!',
        content: [
          'Em 2024, a VUNESP explorou em profundidade os recursos avançados do Microsoft OneDrive:',
        ],
        bulletPoints: [
          {
            label: 'Cofre Pessoal (Personal Vault)',
            detail: 'Pasta especial dentro do OneDrive com CAMADA EXTRA DE PROTEÇÃO (exige 2ª verificação: PIN, biometria, SMS, e-mail ou Authenticator). Aceita qualquer tipo de arquivo; funciona no Windows, Web, Android e iOS.',
          },
          {
            label: 'Restrições do Cofre Pessoal',
            detail: '(1) No plano GRATUITO permite no máximo 3 ARQUIVOS (assinantes Microsoft 365: ilimitado dentro da cota); (2) Bloqueia-se AUTOMATICAMENTE após inatividade (padrão 20 min no PC/web); (3) NÃO permite compartilhamento direto de arquivos enquanto estiverem dentro do Cofre!',
          },
          {
            label: 'Sincronizar e fazer backup → Configurações avançadas',
            detail: 'Permite limitar especificamente as taxas de DOWNLOAD e CARREGAMENTO (upload) para não saturar a banda da internet.',
          },
          {
            label: 'Exclusão de Pasta Compartilhada (Oficial 2024)',
            detail: 'Se o proprietário excluir uma pasta que havia compartilhado com você, aparece a notificação "[Pasta] foi removido do seu OneDrive". Você NÃO consegue recuperá-la na sua Lixeira — apenas o PROPRIETÁRIO que compartilhou pode restaurá-la na Lixeira do OneDrive dele!',
          },
        ],
        vunespTrap: {
          title: 'Dica de Ouro — Acesso Multiplataforma',
          text: 'O OneDrive pode ser acessado por navegador web (Chrome, Edge, Firefox), aplicativo desktop (Windows/macOS) e aplicativos móveis (smartphones e tablets), em qualquer conexão de internet (Wi-Fi, cabo, 4G, 5G).',
        },
      },
    ],
  },
];
