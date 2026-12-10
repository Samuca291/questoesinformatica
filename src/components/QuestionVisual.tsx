import React from 'react';
import {
  Cloud,
  CheckCircle2,
  Folder,
  FileText,
  Paperclip,
  Lock,
  Globe,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Clipboard,
  ArrowDownRight,
} from 'lucide-react';
import { QuestionVisual as QuestionVisualType } from '../types';

interface Props {
  visual: QuestionVisualType;
}

export const QuestionVisual: React.FC<Props> = ({ visual }) => {
  if (visual.type === 'excel') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#107C41] text-white text-xs font-medium">
          <span className="flex items-center gap-2">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-white/20 font-bold text-[10px]">
              X
            </span>
            {visual.caption || 'Planilha Microsoft Excel 365'}
          </span>
          {visual.highlightCell && (
            <span className="font-mono-code bg-white/20 px-2 py-0.5 rounded text-[11px]">
              Célula ativa: {visual.highlightCell}
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm font-mono-code">
            <thead>
              <tr className="bg-slate-100 text-slate-600 text-xs">
                <th className="w-10 border-b border-r border-slate-200 py-1.5 text-center font-semibold bg-slate-200/70">
                  ◢
                </th>
                {visual.columns.map((col, idx) => (
                  <th
                    key={idx}
                    className="border-b border-r last:border-r-0 border-slate-200 px-3 py-1.5 text-center font-semibold"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row) => (
                <tr key={row.rowNumber} className="hover:bg-emerald-50/30">
                  <td className="border-b border-r border-slate-200 bg-slate-100 py-1.5 text-center text-xs font-semibold text-slate-500">
                    {row.rowNumber}
                  </td>
                  {row.cells.map((cell, cIdx) => {
                    const colLetter = visual.columns[cIdx]?.charAt(0) || '';
                    const cellCoord = `${colLetter}${row.rowNumber}`;
                    const isHighlighted = visual.highlightCell === cellCoord;
                    const isFormula = typeof cell === 'string' && cell.startsWith('=');
                    return (
                      <td
                        key={cIdx}
                        className={`border-b border-r last:border-r-0 border-slate-200 px-3 py-1.5 text-center transition-colors ${
                          isHighlighted
                            ? 'bg-emerald-50 ring-2 ring-inset ring-[#107C41] font-semibold text-[#107C41]'
                            : isFormula
                              ? 'text-blue-700 font-medium bg-blue-50/40'
                              : 'text-slate-800'
                        }`}
                      >
                        {cell === '' ? '\u00A0' : cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'onedrive-status') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="flex items-center gap-2 px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-700">
          <Folder className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span>{visual.caption || 'Explorador de Arquivos — OneDrive'}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs text-slate-500 bg-slate-50/70">
                <th className="py-2 px-4 font-medium">Nome</th>
                <th className="py-2 px-4 font-medium text-center">Status (OneDrive)</th>
                <th className="py-2 px-4 font-medium text-right">Tamanho</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visual.files.map((file, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-medium text-slate-800 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="font-mono-code text-xs sm:text-sm">{file.name}</span>
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="flex items-center justify-center gap-2">
                      {file.status === 'cloud' && (
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-50"
                          title="Nuvem azul vazada"
                        >
                          <Cloud className="w-4 h-4 text-sky-500 stroke-[2.2]" />
                        </span>
                      )}
                      {file.status === 'local-check' && (
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white"
                          title="Círculo branco com contorno e check verde"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[2.2]" />
                        </span>
                      )}
                      {file.status === 'always-keep' && (
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white"
                          title="Círculo verde preenchido com check branco"
                        >
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                      )}
                      <span className="text-xs text-slate-500 hidden sm:inline">
                        ({file.status === 'cloud' ? 'nuvem azul' : file.status === 'local-check' ? 'círculo branco c/ check verde' : 'círculo verde preenchido'})
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-right text-xs text-slate-500 font-mono-code">
                    {file.size}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'word-shapes') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-3.5 py-2 bg-[#1B365D] text-white text-xs font-medium">
          {visual.caption || 'Formas sobrepostas no MS-Word 365'}
        </div>
        <div className="p-5 flex flex-col items-center justify-center bg-slate-50/60">
          <svg viewBox="0 0 460 170" className="w-full max-w-md h-auto">
            {/* 1º Retângulo (fundo) */}
            <rect
              x="25"
              y="32"
              width="120"
              height="92"
              rx="4"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="2.5"
            />
            <text x="68" y="82" textAnchor="middle" className="text-[12px] font-semibold fill-blue-900">
              1º Retângulo
            </text>

            {/* 2º Elipse */}
            <ellipse
              cx="175"
              cy="82"
              rx="66"
              ry="48"
              fill="#FEF3C7"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            <text x="172" y="86" textAnchor="middle" className="text-[12px] font-semibold fill-amber-900">
              2º Elipse
            </text>

            {/* 3º Triângulo */}
            <polygon
              points="265,24 335,134 195,134"
              fill="#D1FAE5"
              stroke="#047857"
              strokeWidth="2.5"
            />
            <text x="262" y="108" textAnchor="middle" className="text-[12px] font-semibold fill-emerald-900">
              3º Triângulo
            </text>

            {/* 4º Losango (topo) */}
            <polygon
              points="360,24 432,82 360,140 288,82"
              fill="#EDE9FE"
              stroke="#6D28D9"
              strokeWidth="2.5"
            />
            <text x="360" y="86" textAnchor="middle" className="text-[12px] font-semibold fill-violet-900">
              4º Losango
            </text>
          </svg>
          <p className="text-xs text-slate-500 mt-1 text-center">
            Ordem de empilhamento (do fundo para a frente): Retângulo → Elipse → Triângulo → Losango
          </p>
        </div>
      </div>
    );
  }

  if (visual.type === 'word-marks') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#1B365D] text-white text-xs font-medium">
          <span>{visual.caption || 'MS-Word 365 — Mostrar Tudo (¶) Ativado'}</span>
          <span className="inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded font-bold">
            ¶ Ativo
          </span>
        </div>
        <div className="p-4 sm:p-5 bg-white font-mono-code text-sm sm:text-base space-y-2 border-t border-slate-100">
          {visual.lines.map((line) => (
            <div key={line.num} className="flex items-baseline gap-4">
              <span className="w-6 text-right text-xs text-slate-400 select-none font-sans">
                {line.num}
              </span>
              <span className="text-slate-800 tracking-wide">
                {line.content.split('').map((ch, i) => {
                  const isMark = ch === '→' || ch === '·' || ch === '¶';
                  return (
                    <span
                      key={i}
                      className={isMark ? 'text-blue-600 font-bold' : ''}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'email-header') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-700 flex items-center justify-between">
          <span>{visual.caption || 'Cabeçalho da Mensagem de Correio Eletrônico'}</span>
          {visual.attachment && (
            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full text-[11px] font-medium">
              <Paperclip className="w-3 h-3" />
              {visual.attachment}
            </span>
          )}
        </div>
        <div className="p-3.5 space-y-1.5 text-sm">
          {visual.from && (
            <div className="flex gap-2">
              <span className="w-16 shrink-0 font-semibold text-slate-500 text-xs uppercase tracking-wide pt-0.5">
                De:
              </span>
              <span className="font-mono-code text-slate-900 font-medium">{visual.from}</span>
            </div>
          )}
          {visual.to && (
            <div className="flex gap-2">
              <span className="w-16 shrink-0 font-semibold text-slate-500 text-xs uppercase tracking-wide pt-0.5">
                Para:
              </span>
              <span className="font-mono-code text-slate-800">{visual.to}</span>
            </div>
          )}
          {visual.cc && (
            <div className="flex gap-2">
              <span className="w-16 shrink-0 font-semibold text-blue-700 text-xs uppercase tracking-wide pt-0.5">
                Cc:
              </span>
              <span className="font-mono-code text-blue-900">{visual.cc}</span>
            </div>
          )}
          {visual.cco && (
            <div className="flex gap-2">
              <span className="w-16 shrink-0 font-semibold text-rose-700 text-xs uppercase tracking-wide pt-0.5">
                Cco:
              </span>
              <span className="font-mono-code text-rose-900 bg-rose-50 px-1.5 rounded">
                {visual.cco}
              </span>
            </div>
          )}
          {visual.subject && (
            <div className="flex gap-2 pt-1 border-t border-slate-100 mt-1">
              <span className="w-16 shrink-0 font-semibold text-slate-500 text-xs uppercase tracking-wide pt-0.5">
                Assunto:
              </span>
              <span className="text-slate-900 font-medium">{visual.subject}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (visual.type === 'folder-tree') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="flex items-center gap-2 px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-700">
          <Folder className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span>{visual.caption || 'Explorador de Arquivos'}</span>
        </div>
        <div className="p-3.5 font-mono-code text-xs sm:text-sm space-y-1">
          <div className="flex items-center gap-2 font-semibold text-slate-800 pb-1">
            <Folder className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span>{visual.root}</span>
          </div>
          {visual.items.map((item, idx) => (
            <div
              key={idx}
              style={{ paddingLeft: `${item.depth * 18}px` }}
              className={`flex items-center gap-2 py-1 px-2 rounded-md ${
                item.selected
                  ? 'bg-blue-50 text-blue-900 border border-blue-200 font-semibold'
                  : 'text-slate-700'
              }`}
            >
              <span className="text-slate-300 select-none">└─</span>
              {item.kind === 'folder' ? (
                <Folder className="w-4 h-4 text-amber-500 fill-amber-300 shrink-0" />
              ) : (
                <FileText className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'windows-toolbar') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-700">
          {visual.caption}
        </div>
        <div className="p-4 flex items-center justify-center bg-slate-50/70">
          {visual.highlight === 'up-arrow' && (
            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-2 shadow-xs w-full max-w-md">
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <ArrowRight className="w-4 h-4 text-slate-300" />
              <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-blue-100 ring-2 ring-blue-600 text-blue-700">
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </span>
              <div className="flex-1 ml-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 font-medium">
                Este Computador &nbsp;›&nbsp; Downloads
              </div>
            </div>
          )}
          {visual.highlight === 'task-view' && (
            <div className="flex items-center gap-3 bg-slate-900 text-white rounded-lg px-4 py-2.5 shadow-sm">
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4 opacity-80">
                <span className="bg-sky-400 rounded-[1px]" />
                <span className="bg-sky-400 rounded-[1px]" />
                <span className="bg-sky-400 rounded-[1px]" />
                <span className="bg-sky-400 rounded-[1px]" />
              </div>
              <div className="bg-white/10 text-slate-300 text-xs px-3 py-1 rounded">
                Digite aqui para pesquisar
              </div>
              <div
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-blue-600 ring-2 ring-amber-400"
                title="Visão de Tarefas"
              >
                <div className="relative w-5 h-3.5">
                  <div className="absolute left-0 top-0.5 w-3.5 h-2.5 border border-white rounded-[1px] bg-slate-900" />
                  <div className="absolute right-0 top-0 w-3.5 h-2.5 border border-white rounded-[1px] bg-blue-500" />
                </div>
                <span className="text-[11px] font-semibold">Visão de Tarefas</span>
              </div>
            </div>
          )}
          {visual.highlight === 'clipboard-arrow' && (
            <div className="border border-slate-300 rounded-lg bg-white p-3 w-64 shadow-xs">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <div className="flex flex-col items-center px-2 py-1 bg-slate-50 rounded border border-slate-200">
                  <Clipboard className="w-5 h-5 text-amber-600" />
                  <span className="text-[10px] font-medium text-slate-700 mt-0.5">Colar</span>
                </div>
                <div className="text-[11px] text-slate-600 space-y-1">
                  <div>Recortar</div>
                  <div>Copiar</div>
                  <div>Pincel de Formatação</div>
                </div>
              </div>
              <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span className="mx-auto">Área de Transferência</span>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-blue-100 ring-2 ring-blue-600 text-blue-700">
                  <ArrowDownRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (visual.type === 'url-box') {
    const isHttps = visual.url.startsWith('https://');
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="px-3.5 py-1.5 bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
          {visual.caption || 'Barra de Endereços (URL)'}
        </div>
        <div className="p-3 bg-white">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 font-mono-code text-xs sm:text-sm text-slate-900 overflow-x-auto">
            {isHttps ? (
              <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
            )}
            <span className="whitespace-nowrap">{visual.url}</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
