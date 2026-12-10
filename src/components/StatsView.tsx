import React from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  Bookmark,
  ArrowRight,
  RotateCcw,
  Target,
  BookOpen,
  PlayCircle,
} from 'lucide-react';
import { CargoGroup, Question, TopicId, UserAnswerRecord } from '../types';
import { CARGO_GROUP_META, TOPICS_LIST } from '../data/questions';

interface Props {
  allQuestions: Question[];
  answers: Record<number, UserAnswerRecord>;
  favorites: Set<number>;
  onJumpToQuestion: (id: number) => void;
  onPracticeTopic: (topic: TopicId) => void;
  onPracticeCargo: (cargo: CargoGroup) => void;
  onReviewWrong: () => void;
  onStartSimulado: () => void;
  onOpenTheory: (topic: TopicId) => void;
  onClearAllProgress: () => void;
}

export const StatsView: React.FC<Props> = ({
  allQuestions,
  answers,
  favorites,
  onJumpToQuestion,
  onPracticeTopic,
  onPracticeCargo,
  onReviewWrong,
  onStartSimulado,
  onOpenTheory,
  onClearAllProgress,
}) => {
  const answeredIds = Object.keys(answers).map(Number);
  const totalAnswered = answeredIds.length;
  const totalCorrect = answeredIds.filter((id) => answers[id]?.isCorrect).length;
  const totalWrong = totalAnswered - totalCorrect;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const wrongQuestions = allQuestions.filter((q) => answers[q.id] && !answers[q.id].isCorrect);
  const cargoGroups: CargoGroup[] = ['escrevente', 'oficial', 'outros'];

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Progresso Total</span>
            <Target className="w-4 h-4 text-[#1B365D]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {totalAnswered}
            </span>
            <span className="text-xs font-medium text-slate-500">/ {allQuestions.length} questões</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#1B365D] rounded-full transition-all duration-300"
              style={{ width: `${(totalAnswered / allQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Taxa de Acerto</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700">
              {accuracy}%
            </span>
            <span className="text-xs font-medium text-slate-500">
              ({totalCorrect} certas)
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Meta recomendada TJ-SP: ≥ 85% em Informática.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Caderno de Erros</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-rose-700">
              {totalWrong}
            </span>
            <span className="text-xs font-medium text-slate-500">para revisar</span>
          </div>
          {totalWrong > 0 ? (
            <button
              type="button"
              onClick={onReviewWrong}
              className="mt-2 text-xs font-bold text-rose-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Revisar erradas agora <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <p className="mt-2 text-[11px] text-slate-500">Nenhum erro pendente.</p>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Favoritas Salvas</span>
            <Bookmark className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-700">
              {favorites.size}
            </span>
            <span className="text-xs font-medium text-slate-500">marcadas</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            Salve questões difíceis para revisão pré-prova.
          </p>
        </div>
      </div>

      {/* Simulado CTA Banner */}
      <div className="rounded-2xl bg-[#1B365D] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">
            Treino no Padrão Oficial da Prova
          </span>
          <h3 className="text-lg font-bold">
            Simulado Rápido TJ-SP Escrevente — 14 Questões Balanceadas
          </h3>
          <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-2xl">
            Gera uma bateria de 14 questões da VUNESP cobrindo os 7 assuntos do edital (2 de cada tópico), priorizando provas recentes de Escrevente Técnico Judiciário!
          </p>
        </div>
        <button
          type="button"
          onClick={onStartSimulado}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#1B365D] font-bold text-sm transition-colors shrink-0 cursor-pointer shadow-xs"
        >
          <PlayCircle className="w-4 h-4" />
          Iniciar Simulado (14q)
        </button>
      </div>

      {/* Breakdown by Cargo Priority & Breakdown by Syllabus Topic */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* By Topic (7 modules) */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">
            Desempenho por Assunto do Edital TJ-SP
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Identifique seus pontos fracos e vá direto para a teoria ilustrada ou questões filtradas.
          </p>

          <div className="space-y-3.5">
            {TOPICS_LIST.map((topic) => {
              const items = allQuestions.filter((q) => q.topic === topic.id);
              const done = items.filter((q) => answers[q.id]);
              const ok = done.filter((q) => answers[q.id]?.isCorrect);
              const pct = done.length > 0 ? Math.round((ok.length / done.length) * 100) : null;

              return (
                <div
                  key={topic.id}
                  className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${topic.badgeClass}`}
                      >
                        {topic.label}
                      </span>
                      <span className="text-xs text-slate-500">
                        {done.length}/{items.length} feitas
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {pct !== null ? (
                        <span
                          className={`text-xs font-extrabold ${
                            pct >= 80
                              ? 'text-emerald-700'
                              : pct >= 60
                                ? 'text-amber-700'
                                : 'text-rose-700'
                          }`}
                        >
                          {pct}% acerto
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Sem respostas</span>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenTheory(topic.id)}
                        title="Estudar teoria deste assunto"
                        className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-700 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onPracticeTopic(topic.id)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-[#1B365D] text-[11px] font-semibold text-[#1B365D] cursor-pointer"
                      >
                        Praticar
                      </button>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        pct === null
                          ? 'bg-slate-300'
                          : pct >= 80
                            ? 'bg-emerald-500'
                            : pct >= 60
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* By Cargo Priority + Mistake Notebook */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Desempenho por Bloco de Prioridade
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Banco ordenado: 1º Escrevente → 2º Oficial de Justiça → 3º Demais Cargos.
            </p>
            <div className="space-y-3">
              {cargoGroups.map((cg) => {
                const meta = CARGO_GROUP_META[cg];
                const items = allQuestions.filter((q) => q.cargoGroup === cg);
                const done = items.filter((q) => answers[q.id]);
                const ok = done.filter((q) => answers[q.id]?.isCorrect);

                return (
                  <div
                    key={cg}
                    className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mb-1 ${meta.badgeClass}`}
                      >
                        {meta.priorityLabel} ({meta.range})
                      </span>
                      <div className="text-sm font-bold text-slate-900">{meta.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {done.length}/{items.length} respondidas •{' '}
                        <span className="text-emerald-700 font-semibold">{ok.length} acertos</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPracticeCargo(cg)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#1B365D] hover:text-white text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
                    >
                      Abrir
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Mistake Notebook */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900">
                Caderno de Erros ({wrongQuestions.length})
              </h3>
              {totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={onClearAllProgress}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-700 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Zerar progresso
                </button>
              )}
            </div>

            {wrongQuestions.length === 0 ? (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-slate-700">
                  {totalAnswered === 0
                    ? 'Responda às questões para acompanhar seus erros aqui.'
                    : 'Parabéns! Você não possui nenhum erro pendente.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {wrongQuestions.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onJumpToQuestion(q.id)}
                    className="w-full text-left p-3 rounded-xl border border-rose-200/80 bg-rose-50/40 hover:bg-rose-50 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-rose-900">
                        Q{String(q.id).padStart(2, '0')} • {q.provaLabel}
                      </div>
                      <div className="text-[11px] text-slate-600 truncate mt-0.5">
                        {q.subtopic} — Você marcou {answers[q.id]?.selected} (Gabarito:{' '}
                        {q.correctAnswer})
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-rose-600 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
