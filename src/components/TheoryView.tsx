import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Target,
  FileCheck2,
} from 'lucide-react';
import { Question, TopicId, UserAnswerRecord } from '../types';
import { THEORY_MODULES } from '../data/theoryData';
import { TOPICS_META } from '../data/questions';
import { TheoryInteractiveLab } from './TheoryInteractiveLab';

interface Props {
  activeTopic: TopicId;
  onSelectTopic: (topic: TopicId) => void;
  onPracticeTopic: (topic: TopicId) => void;
  allQuestions: Question[];
  answers: Record<number, UserAnswerRecord>;
}

export const TheoryView: React.FC<Props> = ({
  activeTopic,
  onSelectTopic,
  onPracticeTopic,
  allQuestions,
  answers,
}) => {
  const currentModule =
    THEORY_MODULES.find((m) => m.id === activeTopic) || THEORY_MODULES[0];

  const moduleQuestions = allQuestions.filter((q) => q.topic === currentModule.id);
  const moduleAnswered = moduleQuestions.filter((q) => answers[q.id]);
  const moduleCorrect = moduleAnswered.filter((q) => answers[q.id]?.isCorrect);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar: Syllabus Chapters */}
      <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="px-4 py-3.5 bg-[#1B365D] text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
              Edital TJ-SP Escrevente
            </p>
            <h2 className="text-sm font-bold mt-0.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              7 Módulos Teóricos
            </h2>
          </div>

          <nav className="p-2 space-y-1">
            {THEORY_MODULES.map((mod, index) => {
              const isSelected = mod.id === currentModule.id;
              const qCount = allQuestions.filter((q) => q.topic === mod.id).length;
              const doneCount = allQuestions.filter(
                (q) => q.topic === mod.id && answers[q.id]
              ).length;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectTopic(mod.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-[#1B365D] font-bold border border-blue-200'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent font-medium'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs truncate">
                      <span className="text-slate-400 mr-1.5 font-mono-code">
                        0{index + 1}.
                      </span>
                      {TOPICS_META[mod.id].shortLabel}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                      {doneCount}/{qCount} questões feitas
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold shrink-0 ${
                      isSelected
                        ? 'bg-[#1B365D] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {qCount}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Practice Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-bold text-slate-900">
            Seu desempenho em {TOPICS_META[currentModule.id].shortLabel}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {moduleAnswered.length === 0
              ? `Você ainda não respondeu questões deste módulo (${moduleQuestions.length} disponíveis).`
              : `${moduleCorrect.length} acertos em ${moduleAnswered.length} respondidas (${Math.round((moduleCorrect.length / moduleAnswered.length) * 100)}%).`}
          </p>
          <button
            type="button"
            onClick={() => onPracticeTopic(currentModule.id)}
            className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B365D] hover:bg-[#132847] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Praticar {moduleQuestions.length} questões
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:col-span-9 space-y-6">
        {/* Hero Header Card with Custom Illustration */}
        <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="grid md:grid-cols-12 gap-0">
            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold border ${TOPICS_META[currentModule.id].badgeClass}`}
                  >
                    Conteúdo Teórico Ilustrado
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                    <Target className="w-3 h-3" />
                    {currentModule.editalWeight}
                  </span>
                </div>

                <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  {currentModule.title}
                </h1>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {currentModule.subtitle}
                </p>

                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/90">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#1B365D]" />
                    Texto Oficial do Edital TJ-SP (Escrevente)
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{currentModule.editalText}"
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onPracticeTopic(currentModule.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#132847] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Resolver {moduleQuestions.length} questões de {TOPICS_META[currentModule.id].shortLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 bg-slate-50 border-t md:border-t-0 md:border-l border-slate-200 p-4 flex flex-col items-center justify-center">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xs">
                <img
                  src={currentModule.imagePath}
                  alt={currentModule.imageCaption}
                  className="w-full h-56 sm:h-64 md:h-56 object-cover"
                />
              </div>
              <p className="text-[11px] text-slate-500 text-center mt-2.5 px-2 leading-snug">
                {currentModule.imageCaption}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Visual Simulator for this Module */}
        <TheoryInteractiveLab topic={currentModule.id} />

        {/* Detailed Theory Sections */}
        <div className="space-y-5">
          {currentModule.sections.map((sec) => (
            <section
              key={sec.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
                {sec.badge && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                    {sec.badge}
                  </span>
                )}
              </div>

              {/* Paragraphs */}
              <div className="space-y-3 text-sm sm:text-[14.5px] leading-relaxed text-slate-700">
                {sec.content.map((p, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>

              {/* Bullet Points */}
              {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                <div className="grid gap-2.5 pt-1">
                  {sec.bulletPoints.map((bp, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1B365D] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm leading-relaxed text-slate-700">
                        <strong className="text-slate-900">{bp.label}: </strong>
                        {bp.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Comparison / Shortcut Table */}
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 mt-2">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-slate-100/90 text-slate-700 border-b border-slate-200">
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="py-2.5 px-3.5 font-bold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-blue-50/30">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 align-top leading-relaxed ${
                                cIdx === 0
                                  ? 'font-semibold text-slate-900 font-mono-code text-[12px] bg-slate-50/50'
                                  : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Practical Step-by-Step Example */}
              {sec.practicalExample && (
                <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs sm:text-sm">
                    <Lightbulb className="w-4 h-4 text-emerald-600 shrink-0" />
                    Exemplo Prático: {sec.practicalExample.title}
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {sec.practicalExample.steps.map((st, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-emerald-200/70 text-xs sm:text-sm font-semibold text-emerald-900">
                    Conclusão: {sec.practicalExample.result}
                  </div>
                </div>
              )}

              {/* VUNESP Trap Box */}
              {sec.vunespTrap && (
                <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-amber-950">
                      {sec.vunespTrap.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-amber-900/90 leading-relaxed whitespace-pre-line">
                      {sec.vunespTrap.text}
                    </p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Bottom Module Navigation */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div>
            <p className="text-sm font-bold text-slate-900">
              Pronto para testar {TOPICS_META[currentModule.id].label} na prática?
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Todas as questões deste assunto possuem comentário individual para as 5 alternativas (A–E).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPracticeTopic(currentModule.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#132847] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Ir para as {moduleQuestions.length} questões
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
