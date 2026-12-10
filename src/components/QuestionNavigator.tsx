import React from 'react';
import { Search, Filter, X, RotateCcw } from 'lucide-react';
import { CargoGroup, Question, TopicId, UserAnswerRecord } from '../types';
import { CARGO_GROUP_META, TOPICS_LIST } from '../data/questions';

export type StatusFilter = 'all' | 'unanswered' | 'wrong' | 'correct' | 'favorites';
export type YearFilter = 'all' | '2025-2026' | '2024' | '2023' | '2021-2022' | 'older';

interface Props {
  allQuestions: Question[];
  filteredQuestions: Question[];
  activeQuestionId: number;
  answers: Record<number, UserAnswerRecord>;
  favorites: Set<number>;
  cargoFilter: CargoGroup | 'all';
  topicFilter: TopicId | 'all';
  statusFilter: StatusFilter;
  yearFilter: YearFilter;
  searchQuery: string;
  onSelectQuestion: (id: number) => void;
  onChangeCargo: (v: CargoGroup | 'all') => void;
  onChangeTopic: (v: TopicId | 'all') => void;
  onChangeStatus: (v: StatusFilter) => void;
  onChangeYear: (v: YearFilter) => void;
  onChangeSearch: (v: string) => void;
  onClearFilters: () => void;
  onCloseMobile?: () => void;
}

export const QuestionNavigator: React.FC<Props> = ({
  allQuestions,
  filteredQuestions,
  activeQuestionId,
  answers,
  favorites,
  cargoFilter,
  topicFilter,
  statusFilter,
  yearFilter,
  searchQuery,
  onSelectQuestion,
  onChangeCargo,
  onChangeTopic,
  onChangeStatus,
  onChangeYear,
  onChangeSearch,
  onClearFilters,
  onCloseMobile,
}) => {
  const hasActiveFilter =
    cargoFilter !== 'all' ||
    topicFilter !== 'all' ||
    statusFilter !== 'all' ||
    yearFilter !== 'all' ||
    searchQuery.trim() !== '';

  const groups: CargoGroup[] = ['escrevente', 'oficial', 'outros'];

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = Object.values(answers).filter((a) => a.isCorrect).length;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3.5 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#1B365D]" />
          <h3 className="text-sm font-bold text-slate-900">Navegação & Filtros</h3>
        </div>
        <div className="flex items-center gap-1.5">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900 px-2 py-1 rounded-md hover:bg-blue-50 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Limpar
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1 rounded-lg text-slate-500 hover:bg-slate-200/70 lg:hidden cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Scroll Container */}
      <div className="p-4 space-y-3.5 border-b border-slate-200 bg-white">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Buscar (ex: PROCV, Cco, Cofre, Ctrl+Z)..."
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Cargo Priority Filter */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Prioridade / Cargo VUNESP
          </label>
          <select
            value={cargoFilter}
            onChange={(e) => onChangeCargo(e.target.value as CargoGroup | 'all')}
            className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
          >
            <option value="all">Todos na Ordem (96 questões)</option>
            <option value="escrevente">1º Escrevente Técnico Judiciário (60)</option>
            <option value="oficial">2º Oficial de Justiça TJ-SP (16)</option>
            <option value="outros">3º Demais Cargos VUNESP (20)</option>
          </select>
        </div>

        {/* Topic + Year Row */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Assunto
            </label>
            <select
              value={topicFilter}
              onChange={(e) => onChangeTopic(e.target.value as TopicId | 'all')}
              className="w-full px-2.5 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">Todos (7)</option>
              {TOPICS_LIST.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortLabel}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Ano
            </label>
            <select
              value={yearFilter}
              onChange={(e) => onChangeYear(e.target.value as YearFilter)}
              className="w-full px-2.5 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all">Todos</option>
              <option value="2025-2026">2025 – 2026</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2021-2022">2021 – 2022</option>
              <option value="older">2009 – 2019</option>
            </select>
          </div>
        </div>

        {/* Status Chips */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Estado
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Todas' },
              { id: 'unanswered', label: 'Pendentes' },
              { id: 'wrong', label: 'Erradas' },
              { id: 'correct', label: 'Certas' },
              { id: 'favorites', label: 'Favoritas' },
            ].map((st) => {
              const active = statusFilter === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onChangeStatus(st.id as StatusFilter)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B365D] text-white border-[#1B365D]'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mini Progress Summary */}
      <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between text-[11px]">
        <span className="font-semibold text-slate-700">
          Exibindo <span className="text-[#1B365D]">{filteredQuestions.length}</span> de{' '}
          {allQuestions.length}
        </span>
        <span className="text-slate-500 font-medium">
          Feitas: <strong className="text-slate-800">{totalAnswered}</strong> • Acertos:{' '}
          <strong className="text-emerald-700">{totalCorrect}</strong>
        </span>
      </div>

      {/* Question Number Map grouped by Priority */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 max-h-[460px] lg:max-h-[calc(100vh-445px)]">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-8 px-3">
            <p className="text-xs font-semibold text-slate-600">
              Nenhuma questão encontrada com os filtros atuais.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Limpar todos os filtros
            </button>
          </div>
        ) : (
          groups.map((grp) => {
            const groupItems = filteredQuestions.filter((q) => q.cargoGroup === grp);
            if (groupItems.length === 0) return null;
            const meta = CARGO_GROUP_META[grp];
            return (
              <div key={grp}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {meta.shortLabel}
                  </span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                    {groupItems.length} q.
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {groupItems.map((q) => {
                    const ans = answers[q.id];
                    const isActive = q.id === activeQuestionId;
                    const isFav = favorites.has(q.id);

                    let btnStyle =
                      'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50';
                    if (ans) {
                      btnStyle = ans.isCorrect
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold'
                        : 'bg-rose-50 text-rose-800 border-rose-300 font-bold';
                    }
                    if (isActive) {
                      btnStyle =
                        'bg-[#1B365D] text-white border-[#1B365D] ring-2 ring-blue-300 font-bold shadow-xs';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          onSelectQuestion(q.id);
                          onCloseMobile?.();
                        }}
                        title={`Q${String(q.id).padStart(2, '0')} • ${q.provaLabel} (${q.subtopic})`}
                        className={`relative h-8 rounded-lg border text-[11px] transition-all flex items-center justify-center cursor-pointer ${btnStyle}`}
                      >
                        {String(q.id).padStart(2, '0')}
                        {isFav && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Legend Footer */}
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500 font-medium">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded bg-[#1B365D]" /> Atual
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-400" /> Certa
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded bg-rose-200 border border-rose-400" /> Errada
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber-400" /> Favorita
        </span>
      </div>
    </div>
  );
};
