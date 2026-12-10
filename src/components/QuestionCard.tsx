import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  XCircle,
  Scissors,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Eye,
} from 'lucide-react';
import { OptionLetter, Question, TopicId, UserAnswerRecord } from '../types';
import { CARGO_GROUP_META, TOPICS_META } from '../data/questions';
import { QuestionVisual } from './QuestionVisual';

interface Props {
  question: Question;
  answerRecord?: UserAnswerRecord;
  isFavorite: boolean;
  onAnswer: (questionId: number, selected: OptionLetter) => void;
  onResetAnswer: (questionId: number) => void;
  onToggleFavorite: (questionId: number) => void;
  onOpenTheory: (topic: TopicId) => void;
  displayIndex?: number;
  totalInList?: number;
  enableKeyboardShortcuts?: boolean;
}

export const QuestionCard: React.FC<Props> = ({
  question,
  answerRecord,
  isFavorite,
  onAnswer,
  onResetAnswer,
  onToggleFavorite,
  onOpenTheory,
  displayIndex,
  totalInList,
  enableKeyboardShortcuts = false,
}) => {
  const [selectedOption, setSelectedOption] = useState<OptionLetter | null>(
    answerRecord?.selected ?? null
  );
  const [eliminated, setEliminated] = useState<Set<OptionLetter>>(new Set());
  const [showAllComments, setShowAllComments] = useState(true);
  const [expandedOptions, setExpandedOptions] = useState<Set<OptionLetter>>(
    new Set(['A', 'B', 'C', 'D', 'E'])
  );

  // Sync local state when switching questions
  useEffect(() => {
    setSelectedOption(answerRecord?.selected ?? null);
    setEliminated(new Set());
    setShowAllComments(true);
    setExpandedOptions(new Set(['A', 'B', 'C', 'D', 'E']));
  }, [question.id, answerRecord?.selected]);

  const isAnswered = Boolean(answerRecord);

  // Keyboard shortcuts (A-E to select, Enter to submit) when enabled in Focus Mode
  useEffect(() => {
    if (!enableKeyboardShortcuts || isAnswered) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (key === 'A' || key === 'B' || key === 'C' || key === 'D' || key === 'E') {
        const letter = key as OptionLetter;
        if (!eliminated.has(letter)) {
          setSelectedOption(letter);
        }
      } else if (e.key === 'Enter' && selectedOption) {
        e.preventDefault();
        onAnswer(question.id, selectedOption);
        setShowAllComments(true);
        setExpandedOptions(new Set(['A', 'B', 'C', 'D', 'E']));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboardShortcuts, isAnswered, eliminated, selectedOption, onAnswer, question.id]);
  const topicMeta = TOPICS_META[question.topic];
  const cargoMeta = CARGO_GROUP_META[question.cargoGroup];

  const handleToggleEliminate = (e: React.MouseEvent, letter: OptionLetter) => {
    e.stopPropagation();
    if (isAnswered) return;
    setEliminated((prev) => {
      const next = new Set(prev);
      if (next.has(letter)) {
        next.delete(letter);
      } else {
        next.add(letter);
        if (selectedOption === letter) {
          setSelectedOption(null);
        }
      }
      return next;
    });
  };

  const handleOptionClick = (letter: OptionLetter) => {
    if (isAnswered) {
      // Allow toggling individual option comment visibility after answering
      setExpandedOptions((prev) => {
        const next = new Set(prev);
        if (next.has(letter)) {
          next.delete(letter);
        } else {
          next.add(letter);
        }
        return next;
      });
      return;
    }
    if (eliminated.has(letter)) return;
    setSelectedOption(letter);
  };

  const handleSubmit = () => {
    if (!selectedOption || isAnswered) return;
    onAnswer(question.id, selectedOption);
    setShowAllComments(true);
    setExpandedOptions(new Set(['A', 'B', 'C', 'D', 'E']));
  };

  const handleToggleAllComments = () => {
    if (showAllComments) {
      // Collapse all except chosen + correct
      const keep = new Set<OptionLetter>([question.correctAnswer]);
      if (answerRecord?.selected) keep.add(answerRecord.selected);
      setExpandedOptions(keep);
      setShowAllComments(false);
    } else {
      setExpandedOptions(new Set(['A', 'B', 'C', 'D', 'E']));
      setShowAllComments(true);
    }
  };

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      {/* Question Metadata Header */}
      <div className="px-5 sm:px-7 py-4 bg-slate-50/80 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-[#1B365D] text-white tracking-wide">
              Q{String(question.id).padStart(2, '0')}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${cargoMeta.badgeClass}`}
            >
              {cargoMeta.priorityLabel}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${topicMeta.badgeClass}`}
            >
              {topicMeta.label}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-lg text-[11px] font-medium bg-white border border-slate-200 text-slate-600">
              VUNESP • {question.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {displayIndex !== undefined && totalInList !== undefined && (
              <span className="text-xs font-medium text-slate-400 mr-1">
                {displayIndex} de {totalInList}
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleFavorite(question.id)}
              title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos para revisar'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-500 text-amber-600' : ''}`}
              />
              <span className="hidden sm:inline">{isFavorite ? 'Favorita' : 'Favoritar'}</span>
            </button>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="font-semibold text-slate-800">{question.provaLabel}</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-600">{question.subtopic}</span>
        </div>
      </div>

      {/* Question Body */}
      <div className="px-5 sm:px-7 py-6">
        <div className="text-[15px] sm:text-[15.5px] leading-[1.7] text-slate-800 whitespace-pre-line font-normal">
          {question.enunciado}
        </div>

        {/* Optional Visual Exhibit (Excel table, OneDrive icons, Email header, etc.) */}
        {question.visual && <QuestionVisual visual={question.visual} />}

        {/* Result Banner (after answering) */}
        {isAnswered && answerRecord && (
          <div
            className={`mt-5 mb-4 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              answerRecord.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-start sm:items-center gap-3">
              {answerRecord.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5 sm:mt-0" />
              )}
              <div>
                <p className="font-bold text-sm">
                  {answerRecord.isCorrect
                    ? `Excelente! Você acertou — Gabarito oficial: Letra ${question.correctAnswer}.`
                    : `Você marcou Letra ${answerRecord.selected}, mas o gabarito oficial é Letra ${question.correctAnswer}.`}
                </p>
                <p className="text-xs opacity-85 mt-0.5">
                  Confira abaixo o comentário sanitizado individual de cada uma das 5 alternativas (A–E).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleAllComments}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {showAllComments ? 'Focar na resposta' : 'Expandir A–E'}
              </button>
              <button
                type="button"
                onClick={() => onResetAnswer(question.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Refazer
              </button>
            </div>
          </div>
        )}

        {/* Options List (A–E) */}
        <div className="mt-5 space-y-2.5">
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.letter;
            const isCorrectOption = opt.letter === question.correctAnswer;
            const isUserChoice = answerRecord?.selected === opt.letter;
            const isEliminated = eliminated.has(opt.letter);
            const isExpanded = isAnswered && expandedOptions.has(opt.letter);

            let containerStyle =
              'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/70';
            let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

            if (!isAnswered) {
              if (isSelected) {
                containerStyle = 'border-[#1B365D] bg-blue-50/50 ring-1 ring-[#1B365D]/20';
                badgeStyle = 'bg-[#1B365D] text-white border-[#1B365D]';
              } else if (isEliminated) {
                containerStyle = 'border-slate-200/70 bg-slate-50/50 opacity-55';
                badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
              }
            } else {
              if (isCorrectOption) {
                containerStyle = 'border-emerald-300 bg-emerald-50/45';
                badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isUserChoice && !isCorrectOption) {
                containerStyle = 'border-rose-300 bg-rose-50/45';
                badgeStyle = 'bg-rose-600 text-white border-rose-600';
              } else {
                containerStyle = 'border-slate-200/90 bg-slate-50/35';
                badgeStyle = 'bg-slate-200/80 text-slate-600 border-slate-300';
              }
            }

            return (
              <div
                key={opt.letter}
                onClick={() => handleOptionClick(opt.letter)}
                className={`group rounded-xl border transition-all duration-150 ${containerStyle} ${
                  !isAnswered && isEliminated ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="p-3.5 sm:p-4 flex items-start gap-3.5">
                  {/* Letter badge */}
                  <span
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${badgeStyle}`}
                  >
                    {opt.letter}
                  </span>

                  {/* Option text */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p
                      className={`text-sm sm:text-[14.5px] leading-relaxed ${
                        isEliminated && !isAnswered
                          ? 'line-through text-slate-400'
                          : isAnswered && isCorrectOption
                            ? 'text-slate-900 font-semibold'
                            : 'text-slate-800'
                      }`}
                    >
                      {opt.text}
                    </p>

                    {/* Status pill after answering */}
                    {isAnswered && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        {isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/90 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Gabarito Oficial
                          </span>
                        )}
                        {isUserChoice && !isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                            <XCircle className="w-3 h-3" />
                            Sua resposta
                          </span>
                        )}
                        {isUserChoice && isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-200/70 px-2 py-0.5 rounded-full">
                            Sua resposta • Correta!
                          </span>
                        )}
                        {!isCorrectOption && !isUserChoice && (
                          <span className="text-[11px] font-medium text-slate-500">
                            Alternativa incorreta
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right action: Scissors before answering, Chevron after answering */}
                  {!isAnswered ? (
                    <button
                      type="button"
                      onClick={(e) => handleToggleEliminate(e, opt.letter)}
                      title={isEliminated ? 'Restaurar alternativa' : 'Riscar/eliminar alternativa'}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer shrink-0 ${
                        isEliminated
                          ? 'text-slate-600 bg-slate-200/80'
                          : 'text-slate-300 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 hover:text-slate-600 hover:bg-slate-200/60'
                      }`}
                    >
                      <Scissors className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="p-1 text-slate-400 shrink-0">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>

                {/* Individual Commentary for THIS specific option */}
                {isAnswered && isExpanded && (
                  <div
                    className={`mx-3.5 sm:mx-4 mb-3.5 sm:mb-4 p-3.5 rounded-lg text-[13.5px] leading-relaxed border whitespace-pre-line ${
                      isCorrectOption
                        ? 'bg-white border-emerald-200/90 text-slate-800'
                        : isUserChoice
                          ? 'bg-white border-rose-200/90 text-slate-800'
                          : 'bg-white/90 border-slate-200/80 text-slate-700'
                    }`}
                  >
                    <span
                      className={`font-bold mr-1.5 ${
                        isCorrectOption ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      Comentário ({opt.letter}):
                    </span>
                    {opt.comment}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Bar before answering */}
        {!isAnswered && (
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Dica: clique no ícone <Scissors className="w-3.5 h-3.5 inline mx-0.5 text-slate-400" /> para eliminar alternativas, ou use as teclas <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono-code text-[11px]">A–E</kbd> e <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono-code text-[11px]">Enter</kbd>.
            </p>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!selectedOption}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-xs ${
                selectedOption
                  ? 'bg-[#1B365D] hover:bg-[#132847] text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Responder Questão
            </button>
          </div>
        )}

        {/* VUNESP Summary Tip + Direct Link to Theory Module */}
        {isAnswered && (
          <div className="mt-6 rounded-xl bg-[#1B365D]/[0.04] border border-[#1B365D]/15 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                    Resumo & Padrão VUNESP — Escrevente TJ-SP
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {question.summaryTip}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenTheory(question.topic)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#1B365D] transition-colors shrink-0 cursor-pointer shadow-2xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Revisar {topicMeta.shortLabel} na Teoria
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
