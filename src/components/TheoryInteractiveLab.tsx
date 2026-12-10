import React, { useState } from 'react';
import {
  Cloud,
  CheckCircle2,
  Lock,
  Users,
  Globe,
  Mail,
  Paperclip,
  Folder,
  FileText,
  Layers,
  FlaskConical,
} from 'lucide-react';
import { TopicId } from '../types';

interface Props {
  topic: TopicId;
}

export const TheoryInteractiveLab: React.FC<Props> = ({ topic }) => {
  // 1. Windows Lab state
  const [winQuery, setWinQuery] = useState<'ind*' | '*ind*' | 'processo*' | 'normas?sindicato*'>('ind*');

  // 2. Word Lab state
  const [showMarks, setShowMarks] = useState(true);
  const [shapeOrder, setShapeOrder] = useState(['Retângulo', 'Elipse', 'Triângulo', 'Losango']);
  const [selectedShape, setSelectedShape] = useState('Retângulo');

  // 3. Excel Lab state
  const [excelFormulaKey, setExcelFormulaKey] = useState<'maior' | 'menor' | 'contse' | 'somase' | 'se'>('maior');

  // 4. Email Lab state
  const [emailActor, setEmailActor] = useState<'joao' | 'adalberto' | 'joaquim'>('joao');
  const [emailAction, setEmailAction] = useState<'reply' | 'replyAll' | 'forward'>('replyAll');

  // 5. Internet URL Lab state
  const [urlPart, setUrlPart] = useState<'scheme' | 'domain' | 'port' | 'path' | 'query' | 'utm' | 'fragment'>('scheme');

  // 6. Teams Lab state
  const [channelType, setChannelType] = useState<'padrao' | 'privado' | 'compartilhado'>('padrao');

  // 7. OneDrive Lab state
  const [odStatus, setOdStatus] = useState<'cloud' | 'local' | 'always'>('cloud');

  const moveShapeForward = () => {
    const idx = shapeOrder.indexOf(selectedShape);
    if (idx >= 0 && idx < shapeOrder.length - 1) {
      const next = [...shapeOrder];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      setShapeOrder(next);
    }
  };

  const moveShapeBackward = () => {
    const idx = shapeOrder.indexOf(selectedShape);
    if (idx > 0) {
      const next = [...shapeOrder];
      [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
      setShapeOrder(next);
    }
  };

  return (
    <div className="rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/50 via-white to-slate-50/70 p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-8 h-8 rounded-lg bg-[#1B365D] text-white flex items-center justify-center shrink-0">
          <FlaskConical className="w-4 h-4" />
        </span>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
            Laboratório Visual Interativo • Pratique na Hora
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-900">
            {topic === 'windows' && 'Simulador de Pesquisa com Curingas do Explorador (Windows 11)'}
            {topic === 'word' && 'Simulador de Marcas Ocultas (¶) & Empilhamento de Formas (Avançar/Recuar)'}
            {topic === 'excel' && 'Simulador Passo a Passo das Fórmulas Favoritas da VUNESP'}
            {topic === 'email' && 'Simulador de E-mail: Para, Cc, Cco, Responder a Todos & Encaminhar'}
            {topic === 'internet' && 'Raio-X Interativo de URL (Clique em cada parte do endereço)'}
            {topic === 'teams' && 'Comparador Interativo dos 3 Tipos de Canais do Microsoft Teams'}
            {topic === 'onedrive' && 'Inspetor Visual dos 3 Ícones de Status do OneDrive'}
          </h4>
        </div>
      </div>

      {/* WINDOWS LAB */}
      {topic === 'windows' && (() => {
        const files = [
          'normas_sindicato.txt',
          'busca_indicios.txt',
          'indicativo_correto.txt',
          'Introducao.txt',
          'processo_inicial.txt',
        ];
        const matches = (name: string) => {
          const lower = name.toLowerCase();
          if (winQuery === 'ind*') {
            return lower.split(/[_.]/).some((tok) => tok.startsWith('ind'));
          }
          if (winQuery === '*ind*') {
            return lower.includes('ind');
          }
          if (winQuery === 'processo*') {
            return lower.startsWith('processo');
          }
          return lower.startsWith('normas') && lower.includes('sindicato');
        };
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { k: 'ind*', label: 'Pesquisar: ind* (TJ-SP 2025!)' },
                  { k: '*ind*', label: 'Pesquisar: *ind*' },
                  { k: 'processo*', label: 'Pesquisar: processo*' },
                  { k: 'normas?sindicato*', label: 'Pesquisar: normas?sindicato*' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.k}
                  type="button"
                  onClick={() => setWinQuery(btn.k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold border transition-colors cursor-pointer ${
                    winQuery === btn.k
                      ? 'bg-[#1B365D] text-white border-[#1B365D]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="text-xs text-slate-500 font-medium flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="flex items-center gap-1.5">
                  <Folder className="w-4 h-4 text-amber-500 fill-amber-400" />
                  C:\Processos (5 arquivos)
                </span>
                <span className="font-mono-code text-blue-700 font-semibold">
                  Filtro: {winQuery}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {files.map((f) => {
                  const ok = matches(f);
                  return (
                    <div
                      key={f}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-mono-code ${
                        ok
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        {f}
                      </span>
                      <span className="text-[10px] font-sans uppercase">
                        {ok ? 'Retornado ✓' : 'Ignorado'}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-600 pt-1">
                {winQuery === 'ind*' &&
                  'Explicação (TJ-SP 2025): "_" divide palavras na indexação do Windows! Por isso "ind*" encontra "indicativo_correto.txt" e "busca_indicios.txt", mas NÃO encontra "normas_sindicato.txt" (pois "ind" está no meio de "sindicato").'}
                {winQuery === '*ind*' &&
                  'Com asterisco dos dois lados (*ind*), encontra qualquer ocorrência de "ind" em qualquer parte do nome — inclusive no meio de "sindicato"!'}
                {winQuery === 'processo*' &&
                  'Encontra apenas "processo_inicial.txt", que inicia exatamente com "processo".'}
                {winQuery === 'normas?sindicato*' &&
                  'A interrogação (?) substitui exatamente 1 caractere (neste caso, o sublinhado "_"), retornando "normas_sindicato.txt".'}
              </p>
            </div>
          </div>
        );
      })()}

      {/* WORD LAB */}
      {topic === 'word' && (
        <div className="grid md:grid-cols-2 gap-4">
          {/* Sub-lab 1: Mostrar Tudo */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-700">1. Botão Mostrar Tudo (¶)</span>
                <button
                  type="button"
                  onClick={() => setShowMarks(!showMarks)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                    showMarks
                      ? 'bg-[#1B365D] text-white border-[#1B365D]'
                      : 'bg-slate-100 text-slate-700 border-slate-300'
                  }`}
                >
                  ¶ {showMarks ? 'Ativado' : 'Desativado'}
                </button>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 font-mono-code text-xs sm:text-sm space-y-2">
                <div>
                  TJSP
                  {showMarks ? <span className="text-blue-600 font-bold">·····</span> : <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>}
                  Escrevente
                  {showMarks && <span className="text-blue-600 font-bold">¶</span>}
                </div>
                <div>
                  TJSP
                  {showMarks ? <span className="text-blue-600 font-bold"> → → </span> : <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>}
                  Escrevente
                  {showMarks && <span className="text-blue-600 font-bold">↵</span>}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Repare: <strong className="text-blue-700">·</strong> = 1 Espaço (5 espaços na 1ª linha) |{' '}
              <strong className="text-blue-700">→</strong> = 1 TAB (2 tabulações na 2ª linha, NÃO são espaços!) |{' '}
              <strong className="text-blue-700">¶</strong> = Enter |{' '}
              <strong className="text-blue-700">↵</strong> = Shift+Enter.
            </p>
          </div>

          {/* Sub-lab 2: Empilhamento de Formas */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-700" />
                  2. Ordem das Formas (TJ-SP 2024)
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={moveShapeBackward}
                    className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer"
                  >
                    ← Recuar
                  </button>
                  <button
                    type="button"
                    onClick={moveShapeForward}
                    className="px-2 py-1 rounded bg-blue-600 hover:bg-blue-700 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    Avançar →
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mb-2.5">
                Clique em uma forma para selecionar e teste <strong>Avançar</strong> (sobe 1 camada):
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {shapeOrder.map((sh, idx) => (
                  <button
                    key={sh}
                    type="button"
                    onClick={() => setSelectedShape(sh)}
                    className={`px-2.5 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                      selectedShape === sh
                        ? 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-200'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-[10px] text-slate-400 mr-1">{idx + 1}º</span>
                    {sh}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-3">
              <strong>Fundo → Topo:</strong> {shapeOrder.join(' → ')}. Selecionando{' '}
              <strong>{selectedShape}</strong> e clicando em <em>Avançar</em>, ele troca de lugar apenas com o vizinho imediatamente à frente!
            </p>
          </div>
        </div>
      )}

      {/* EXCEL LAB */}
      {topic === 'excel' && (() => {
        const grid = [
          [8, 7, 11],
          [6, 10, 9],
          [12, 11, 8],
        ];
        const formulas = {
          maior: {
            expr: '=MAIOR(A1:C3; 2)',
            result: '11',
            highlight: ['C1', 'B3'],
            steps:
              'Ordenando A1:C3 decrescente: 12 (1º), 11 (2º), 11 (3º), 10 (4º), 9, 8, 8, 7, 6. O 2º maior é 11 (e o 3º maior TAMBÉM é 11 porque repetições contam posição!).',
          },
          menor: {
            expr: '=MENOR(A1:C3; 4)',
            result: '8',
            highlight: ['A1', 'C3'],
            steps:
              'Ordenando A1:C3 crescente: 6 (1º), 7 (2º), 8 (3º), 8 (4º), 9 (5º), 10, 11, 11, 12. O 4º menor é 8!',
          },
          contse: {
            expr: '=CONT.SE(A1:C3; ">=10")',
            result: '4',
            highlight: ['C1', 'B2', 'A3', 'B3'],
            steps:
              'Conta quantas células em A1:C3 são maiores ou iguais a 10: C1(11), B2(10), A3(12) e B3(11) → total = 4 células.',
          },
          somase: {
            expr: '=SOMASE(A1:C3; ">10")',
            result: '34',
            highlight: ['C1', 'A3', 'B3'],
            steps:
              'Soma apenas os valores estritamente maiores que 10 (10 NÃO entra!): 11 + 12 + 11 = 34.',
          },
          se: {
            expr: '=SE(E(A1>B1; C1>A3); "SIM"; "NÃO")',
            result: '"NÃO"',
            highlight: ['A1', 'B1', 'C1', 'A3'],
            steps:
              'A1>B1 (8>7) é VERDADEIRO; mas C1>A3 (11>12) é FALSO. Na função E(), um único FALSO torna tudo FALSO → retorna "NÃO".',
          },
        };
        const current = formulas[excelFormulaKey];
        const cols = ['A', 'B', 'C'];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(formulas) as Array<keyof typeof formulas>).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setExcelFormulaKey(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold border transition-colors cursor-pointer ${
                    excelFormulaKey === k
                      ? 'bg-[#107C41] text-white border-[#107C41]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  {formulas[k].expr}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4 items-center">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full border-collapse text-sm font-mono-code">
                  <thead>
                    <tr className="bg-slate-100 text-xs text-slate-600">
                      <th className="w-9 border-b border-r border-slate-200 py-1.5">◢</th>
                      {cols.map((c) => (
                        <th key={c} className="border-b border-r last:border-r-0 border-slate-200 py-1.5">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {grid.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="border-b border-r border-slate-200 bg-slate-100 text-center text-xs text-slate-500 py-2">
                          {rIdx + 1}
                        </td>
                        {row.map((val, cIdx) => {
                          const coord = `${cols[cIdx]}${rIdx + 1}`;
                          const hi = current.highlight.includes(coord);
                          return (
                            <td
                              key={coord}
                              className={`border-b border-r last:border-r-0 border-slate-200 text-center py-2 transition-colors ${
                                hi
                                  ? 'bg-emerald-100 text-emerald-900 font-bold ring-2 ring-inset ring-emerald-500'
                                  : 'text-slate-700'
                              }`}
                            >
                              {val}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white rounded-xl border border-emerald-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Resultado na Célula
                  </span>
                  <span className="font-mono-code text-lg font-extrabold text-[#107C41] bg-emerald-50 px-3 py-0.5 rounded-lg border border-emerald-200">
                    {current.result}
                  </span>
                </div>
                <p className="font-mono-code text-xs text-blue-800 bg-blue-50/70 px-2.5 py-1.5 rounded-lg">
                  {current.expr}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">{current.steps}</p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* EMAIL LAB */}
      {topic === 'email' && (() => {
        const getOutcome = () => {
          if (emailAction === 'forward') {
            return {
              recipients: 'Quem você digitar manualmente (campos vêm vazios)',
              subject: 'ENC: Edital TJ-SP (ou FWD: Edital TJ-SP)',
              attachmentKept: true,
              note: 'Encaminhar MANTÉM o anexo Edital.pdf automaticamente e limpa os destinatários para você escolher para quem enviar.',
            };
          }
          if (emailAction === 'reply') {
            return {
              recipients: 'Maria (apenas a remetente original)',
              subject: 'RE: Edital TJ-SP (ou RES: Edital TJ-SP)',
              attachmentKept: false,
              note: 'Responder envia SOMENTE para a remetente (Maria) e NÃO mantém o anexo Edital.pdf por padrão.',
            };
          }
          // replyAll
          if (emailActor === 'joaquim') {
            return {
              recipients: 'Maria (De), João (Para) e Adalberto (Cc)',
              subject: 'RE: Edital TJ-SP',
              attachmentKept: false,
              note: 'ATENÇÃO! Joaquim estava em Cco, mas ELE consegue ver Maria, João e Adalberto. Ao clicar em Responder a Todos, a resposta dele vai para os 3 (revelando que ele havia recebido o e-mail!) e SEM o anexo original.',
            };
          }
          if (emailActor === 'joao') {
            return {
              recipients: 'Maria (De) e Adalberto (Cc) — Joaquim (Cco) NÃO recebe!',
              subject: 'RE: Edital TJ-SP',
              attachmentKept: false,
              note: 'João não sabe que Joaquim estava em Cco! Logo, Responder a Todos envia apenas para Maria e Adalberto, sem o anexo Edital.pdf.',
            };
          }
          return {
            recipients: 'Maria (De) e João (Para) — Joaquim (Cco) NÃO recebe!',
            subject: 'RE: Edital TJ-SP',
            attachmentKept: false,
            note: 'Adalberto (Cc) vê Maria e João, mas NÃO vê Joaquim (Cco). Logo, Responder a Todos envia para Maria e João, sem o anexo Edital.pdf.',
          };
        };
        const out = getOutcome();
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 text-xs font-mono-code grid sm:grid-cols-2 gap-1.5">
              <div><strong className="text-slate-500">De:</strong> Maria</div>
              <div><strong className="text-slate-500">Para:</strong> João</div>
              <div><strong className="text-blue-700">Cc:</strong> Adalberto</div>
              <div><strong className="text-rose-700">Cco:</strong> Joaquim (oculto!)</div>
              <div className="sm:col-span-2 pt-1 border-t border-slate-100 flex items-center gap-2">
                <strong className="text-slate-500">Assunto:</strong> Edital TJ-SP
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold">
                  <Paperclip className="w-3 h-3" /> Edital.pdf
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                  1. Quem abriu o e-mail?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'joao', label: 'João (Para)' },
                      { id: 'adalberto', label: 'Adalberto (Cc)' },
                      { id: 'joaquim', label: 'Joaquim (Cco)' },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setEmailActor(p.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        emailActor === p.id
                          ? 'bg-[#1B365D] text-white border-[#1B365D]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                  2. Em qual botão clicou?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'reply', label: 'Responder' },
                      { id: 'replyAll', label: 'Responder a Todos' },
                      { id: 'forward', label: 'Encaminhar' },
                    ] as const
                  ).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setEmailAction(a.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        emailAction === a.id
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-900 font-bold">
                <Mail className="w-4 h-4 text-amber-600" />
                Resultado da ação selecionada:
              </div>
              <p><strong>Quem recebe:</strong> {out.recipients}</p>
              <p><strong>Novo Assunto:</strong> <span className="font-mono-code">{out.subject}</span></p>
              <p>
                <strong>Mantém anexo Edital.pdf?</strong>{' '}
                <span className={`font-bold px-2 py-0.5 rounded ${out.attachmentKept ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {out.attachmentKept ? 'SIM (Encaminhar mantém!)' : 'NÃO (Responder não reenvia anexos!)'}
                </span>
              </p>
              <p className="text-slate-600 pt-1 border-t border-slate-100">{out.note}</p>
            </div>
          </div>
        );
      })()}

      {/* INTERNET URL LAB */}
      {topic === 'internet' && (() => {
        const parts: Record<
          typeof urlPart,
          { text: string; title: string; desc: string; color: string }
        > = {
          scheme: {
            text: 'https://',
            title: 'Esquema / Protocolo',
            desc: 'Primeiro grupo de caracteres antes de ":". O "https" indica comunicação criptografada/segura (ícone de cadeado no navegador, porta padrão 443; http usa porta 80). Outros válidos: ftp, mailto, telnet.',
            color: 'bg-emerald-100 text-emerald-900 border-emerald-400',
          },
          domain: {
            text: 'www.tjsp.jus.br',
            title: 'Domínio / Host (Servidor)',
            desc: 'Identifica a máquina/servidor que disponibiliza o site na Internet. Pegadinha VUNESP: NÃO confunda Domínio (servidor) com Caminho (pastas/arquivo)!',
            color: 'bg-blue-100 text-blue-900 border-blue-400',
          },
          port: {
            text: ':443',
            title: 'Porta Lógica (Opcional)',
            desc: 'Número após ":" que indica em qual porta de rede do servidor o navegador se conecta (80 padrão HTTP, 443 padrão HTTPS, 8080 muito usada em testes/servidores alternativos).',
            color: 'bg-purple-100 text-purple-900 border-purple-400',
          },
          path: {
            text: '/concursos/edital.html',
            title: 'Caminho (Path)',
            desc: 'Indica o diretório (pasta) e o nome do arquivo/recurso solicitado dentro do servidor.',
            color: 'bg-amber-100 text-amber-900 border-amber-400',
          },
          query: {
            text: '?cargo=escrevente',
            title: 'Query String (Parâmetro de Consulta)',
            desc: 'Iniciada pelo ponto de interrogação "?" com dados em formato ASCII. Passa parâmetros dinâmicos ao servidor (ex.: id=123, produto=1234).',
            color: 'bg-cyan-100 text-cyan-900 border-cyan-400',
          },
          utm: {
            text: '&utm_source=google',
            title: 'Parâmetro de Rastreamento (UTM)',
            desc: 'Separado por "&", parâmetros "utm_" servem apenas para rastrear a origem do clique. Podem ser apagados sem impedir a abertura da mesma página (TJ-SP Oficial 2024!).',
            color: 'bg-rose-100 text-rose-900 border-rose-400',
          },
          fragment: {
            text: '#anexo1',
            title: 'Fragmento (Âncora)',
            desc: 'Parte opcional após "#" que aponta para uma seção interna específica da página HTML (rola direto para aquele tópico).',
            color: 'bg-indigo-100 text-indigo-900 border-indigo-400',
          },
        };
        const active = parts[urlPart];
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center gap-1 font-mono-code text-xs sm:text-sm">
              <Lock className="w-4 h-4 text-emerald-600 mr-1 shrink-0" />
              {(Object.keys(parts) as Array<keyof typeof parts>).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setUrlPart(key)}
                  className={`px-1.5 py-1 rounded-md border transition-all cursor-pointer ${
                    urlPart === key
                      ? `${parts[key].color} font-bold ring-2 ring-slate-300`
                      : 'border-transparent hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {parts[key].text}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-md border mb-2 ${active.color}`}>
                {active.title}: {active.text}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{active.desc}</p>
            </div>
          </div>
        );
      })()}

      {/* TEAMS LAB */}
      {topic === 'teams' && (() => {
        const channels = {
          padrao: {
            icon: Users,
            title: 'Canal Padrão',
            access: 'Aberto a TODOS os membros da equipe automaticamente.',
            moderation: 'SIM! É o único tipo de canal que suporta o recurso "Moderação de canal" (exceto o canal Geral).',
            convert: 'NÃO pode ser convertido em canal privado nem compartilhado depois de criado.',
            storage: 'Os arquivos ficam salvos na biblioteca do SharePoint da equipe.',
          },
          privado: {
            icon: Lock,
            title: 'Canal Privado (Ícone de Cadeado 🔒)',
            access: 'Restrito apenas a um SUBCONJUNTO convidado de membros da própria equipe.',
            moderation: 'NÃO possui o recurso tradicional de Moderação de canal.',
            convert: 'NÃO pode ser convertido em canal padrão depois de criado.',
            storage: 'Cria um site SharePoint próprio e separado para garantir sigilo dos arquivos.',
          },
          compartilhado: {
            icon: Globe,
            title: 'Canal Compartilhado',
            access: 'Permite colaborar com pessoas DENTRO E FORA da equipe ou até de outra organização, sem precisar adicioná-las à equipe inteira.',
            moderation: 'NÃO possui o recurso tradicional de Moderação de canal.',
            convert: 'NÃO pode ser convertido em canal padrão nem privado.',
            storage: 'Possui site SharePoint dedicado aos participantes compartilhados.',
          },
        };
        const cur = channels[channelType];
        const Icon = cur.icon;
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'padrao', label: 'Canal Padrão' },
                  { id: 'privado', label: 'Canal Privado 🔒' },
                  { id: 'compartilhado', label: 'Canal Compartilhado' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChannelType(c.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    channelType === c.id
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-xl border border-indigo-200 p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-indigo-900 text-sm">
                <Icon className="w-4 h-4 text-indigo-600" />
                {cur.title}
              </div>
              <p><strong>Quem acessa:</strong> {cur.access}</p>
              <p><strong>Recurso Moderação (TJ-SP 2024):</strong> {cur.moderation}</p>
              <p><strong>Conversão (Oficial 2024):</strong> {cur.convert}</p>
              <p className="text-slate-600"><strong>Armazenamento:</strong> {cur.storage}</p>
            </div>
          </div>
        );
      })()}

      {/* ONEDRIVE LAB */}
      {topic === 'onedrive' && (() => {
        const states = {
          cloud: {
            label: 'Nuvem Azul Vazada — Somente Online',
            disk: 'NÃO consome espaço no disco local (0 bytes no HD/SSD).',
            download: 'SIM — o Windows precisará baixar o arquivo da internet ao dar duplo clique.',
            autoRemove: 'Já está somente na nuvem (não há cópia local).',
            offline: 'NÃO pode ser aberto sem internet.',
          },
          local: {
            label: 'Círculo Branco com Check Verde — Disponível Localmente',
            disk: 'SIM — consome espaço no disco local (baixado temporariamente após uso).',
            download: 'NÃO precisa fazer download ao dar duplo clique (já está no PC!).',
            autoRemove:
              'SIM! Por falta de espaço no dispositivo (Windows 11), pode voltar a ser "Somente online" automaticamente, sem ação direta do usuário (TJ-SP 2025!).',
            offline: 'SIM — abre offline enquanto permanecer baixado.',
          },
          always: {
            label: 'Círculo Verde Sólido com Check Branco — Sempre Manter Neste Dispositivo',
            disk: 'SIM — consome espaço permanente no disco local.',
            download: 'NÃO precisa fazer download ao dar duplo clique.',
            autoRemove: 'NÃO — permanece fixado no disco mesmo com pouco espaço.',
            offline: 'SIM — garantido para acesso offline a qualquer hora.',
          },
        };
        const cur = states[odStatus];
        return (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setOdStatus('cloud')}
                className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                  odStatus === 'cloud'
                    ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Cloud className="w-6 h-6 text-sky-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Nuvem Azul</div>
                  <div className="text-[11px] text-slate-500">Somente online</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOdStatus('local')}
                className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                  odStatus === 'local'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Check Verde (Fundo Branco)</div>
                  <div className="text-[11px] text-slate-500">Disponível localmente</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOdStatus('always')}
                className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                  odStatus === 'always'
                    ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-900">Círculo Verde Sólido</div>
                  <div className="text-[11px] text-slate-500">Sempre manter no PC</div>
                </div>
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 text-xs sm:text-sm">
              <div className="font-bold text-slate-900">{cur.label}</div>
              <p><strong>Consome espaço no disco local?</strong> {cur.disk}</p>
              <p><strong>Precisa de download ao dar duplo clique?</strong> {cur.download}</p>
              <p><strong>Pode perder cópia local automaticamente?</strong> {cur.autoRemove}</p>
              <p><strong>Funciona offline?</strong> {cur.offline}</p>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
