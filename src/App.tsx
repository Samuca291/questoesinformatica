import { useEffect, useMemo, useState } from 'react';
import {
  Scale,
  ListChecks,
  BookOpen,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  LayoutList,
  Square,
  Timer,
  X,
  PlayCircle,
  CheckCircle2,
} from 'lucide-react';
import { ALL_QUESTIONS, CARGO_GROUP_META, TOPICS_LIST } from './data/questions';
import { CargoGroup, OptionLetter, TopicId, UserAnswerRecord } from './types';
import { QuestionCard } from './components/QuestionCard';
import {
  QuestionNavigator,
  StatusFilter,
  YearFilter,
} from './components/QuestionNavigator';
import { TheoryView } from './components/TheoryView';
import { StatsView } from './components/StatsView';

type MainTab = 'questions' | 'theory' | 'stats';
type ViewMode = 'focus' | 'booklet';

const STORAGE_ANSWERS_KEY = 'tjsp_vunesp_informatica_answers_v1';
const STORAGE_FAVS_KEY = 'tjsp_vunesp_informatica_favs_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('questions');
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Filters
  const [cargoFilter, setCargoFilter] = useState<CargoGroup | 'all'>('all');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [yearFilter, setYearFilter] = useState<YearFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Booklet pagination
  const [bookletPage, setBookletPage] = useState(1);
  const BOOKLET_PAGE_SIZE = 10;

  // Theory active chapter
  const [activeTheoryTopic, setActiveTheoryTopic] = useState<TopicId>('windows');

  // Active question in focus mode
  const [activeQuestionId, setActiveQuestionId] = useState<number>(1);

  // Simulado (14 questions TJ-SP pattern)
  const [simuladoIds, setSimuladoIds] = useState<number[] | null>(null);
  const [simuladoSeconds, setSimuladoSeconds] = useState(0);

  // User progress persisted in localStorage
  const [answers, setAnswers] = useState<Record<number, UserAnswerRecord>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ANSWERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [favorites, setFavorites] = useState<Set<number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAVS_KEY);
      return raw ? new Set<number>(JSON.parse(raw)) : new Set<number>();
    } catch {
      return new Set<number>();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(answers));
    } catch {
      // ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(Array.from(favorites)));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  // Simulado timer
  useEffect(() => {
    if (!simuladoIds) return;
    const timer = window.setInterval(() => {
      setSimuladoSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [simuladoIds]);

  // Filtered questions list (preserves priority order: Escrevente -> Oficial -> Outros)
  const filteredQuestions = useMemo(() => {
    if (simuladoIds) {
      return simuladoIds
        .map((id) => ALL_QUESTIONS.find((q) => q.id === id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q));
    }

    const qLower = searchQuery.trim().toLowerCase();

    return ALL_QUESTIONS.filter((q) => {
      if (cargoFilter !== 'all' && q.cargoGroup !== cargoFilter) return false;
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;

      if (yearFilter === '2025-2026' && q.year < 2025) return false;
      if (yearFilter === '2024' && q.year !== 2024) return false;
      if (yearFilter === '2023' && q.year !== 2023) return false;
      if (yearFilter === '2021-2022' && (q.year < 2021 || q.year > 2022)) return false;
      if (yearFilter === 'older' && q.year > 2019) return false;

      const ans = answers[q.id];
      if (statusFilter === 'unanswered' && ans) return false;
      if (statusFilter === 'wrong' && (!ans || ans.isCorrect)) return false;
      if (statusFilter === 'correct' && (!ans || !ans.isCorrect)) return false;
      if (statusFilter === 'favorites' && !favorites.has(q.id)) return false;

      if (qLower) {
        const hay = `${q.enunciado} ${q.subtopic} ${q.provaLabel} ${q.summaryTip} ${q.options
          .map((o) => o.text)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }

      return true;
    });
  }, [
    simuladoIds,
    cargoFilter,
    topicFilter,
    yearFilter,
    statusFilter,
    searchQuery,
    answers,
    favorites,
  ]);

  // Ensure activeQuestionId is always valid inside filteredQuestions
  useEffect(() => {
    if (filteredQuestions.length === 0) return;
    if (!filteredQuestions.some((q) => q.id === activeQuestionId)) {
      setActiveQuestionId(filteredQuestions[0].id);
    }
  }, [filteredQuestions, activeQuestionId]);

  // Reset booklet page when filters change
  useEffect(() => {
    setBookletPage(1);
  }, [cargoFilter, topicFilter, yearFilter, statusFilter, searchQuery, simuladoIds]);

  const activeIndex = filteredQuestions.findIndex((q) => q.id === activeQuestionId);
  const activeQuestion = activeIndex >= 0 ? filteredQuestions[activeIndex] : null;

  // Keyboard navigation in Focus Mode (Left/Right arrows)
  useEffect(() => {
    if (activeTab !== 'questions' || viewMode !== 'focus') return;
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
      if (e.key === 'ArrowRight' && activeIndex >= 0 && activeIndex < filteredQuestions.length - 1) {
        e.preventDefault();
        setActiveQuestionId(filteredQuestions[activeIndex + 1].id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        e.preventDefault();
        setActiveQuestionId(filteredQuestions[activeIndex - 1].id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, viewMode, activeIndex, filteredQuestions]);

  // Handlers
  const handleAnswer = (questionId: number, selected: OptionLetter) => {
    const q = ALL_QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        selected,
        isCorrect: selected === q.correctAnswer,
        answeredAt: Date.now(),
      },
    }));
  };

  const handleResetAnswer = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleToggleFavorite = (questionId: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleClearFilters = () => {
    setSimuladoIds(null);
    setCargoFilter('all');
    setTopicFilter('all');
    setStatusFilter('all');
    setYearFilter('all');
    setSearchQuery('');
  };

  const handleOpenTheory = (topic: TopicId) => {
    setActiveTheoryTopic(topic);
    setActiveTab('theory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeTopic = (topic: TopicId) => {
    setSimuladoIds(null);
    setCargoFilter('all');
    setTopicFilter(topic);
    setStatusFilter('all');
    setYearFilter('all');
    setSearchQuery('');
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeCargo = (cargo: CargoGroup) => {
    setSimuladoIds(null);
    setCargoFilter(cargo);
    setTopicFilter('all');
    setStatusFilter('all');
    setYearFilter('all');
    setSearchQuery('');
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (id: number) => {
    handleClearFilters();
    setActiveQuestionId(id);
    setViewMode('focus');
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewWrong = () => {
    setSimuladoIds(null);
    setCargoFilter('all');
    setTopicFilter('all');
    setYearFilter('all');
    setSearchQuery('');
    setStatusFilter('wrong');
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSimulado = () => {
    // Select 2 balanced questions per each of the 7 syllabus topics (14 questions total, TJ-SP pattern!)
    const picked: number[] = [];
    for (const topic of TOPICS_LIST) {
      const pool = ALL_QUESTIONS.filter((q) => q.topic === topic.id);
      // Prioritize unanswered Escrevente questions, then shuffle slightly
      const escreventePool = pool.filter((q) => q.cargoGroup === 'escrevente');
      const source = escreventePool.length >= 2 ? escreventePool : pool;
      const shuffled = [...source].sort(() => Math.random() - 0.5);
      picked.push(...shuffled.slice(0, 2).map((q) => q.id));
    }
    // Reset previous answers for picked questions only? Keep history intact OR let user see/refazer!
    // Better: clear answers only for the 14 picked if already answered so simulation feels fresh, or keep untouched?
    // Let's clear answers for the 14 picked questions so the candidate actually solves all 14 cleanly!
    setAnswers((prev) => {
      const next = { ...prev };
      picked.forEach((id) => delete next[id]);
      return next;
    });
    setSimuladoIds(picked);
    setSimuladoSeconds(0);
    setActiveQuestionId(picked[0]);
    setViewMode('focus');
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAllProgress = () => {
    if (window.confirm('Deseja zerar todas as suas respostas registradas até agora?')) {
      setAnswers({});
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = Object.values(answers).filter((a) => a.isCorrect).length;

  // Booklet slice
  const totalBookletPages = Math.max(1, Math.ceil(filteredQuestions.length / BOOKLET_PAGE_SIZE));
  const bookletQuestions = filteredQuestions.slice(
    (bookletPage - 1) * BOOKLET_PAGE_SIZE,
    bookletPage * BOOKLET_PAGE_SIZE
  );

  // Simulado score
  const simuladoDoneCount = simuladoIds
    ? simuladoIds.filter((id) => Boolean(answers[id])).length
    : 0;
  const simuladoCorrectCount = simuladoIds
    ? simuladoIds.filter((id) => answers[id]?.isCorrect).length
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#1B365D] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Scale className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-extrabold text-[#1B365D] tracking-tight truncate">
                  TJ-SP Escrevente • Informática
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                  BANCA VUNESP
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                96 Questões Reais Sanitizadas (Comentário A–E) + Teoria Ilustrada
              </p>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <nav className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/70">
            <button
              type="button"
              onClick={() => setActiveTab('questions')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'questions'
                  ? 'bg-white text-[#1B365D] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>Questões</span>
              <span className="hidden sm:inline text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-blue-50 text-[#1B365D]">
                {ALL_QUESTIONS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('theory')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'theory'
                  ? 'bg-white text-[#1B365D] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Teoria</span>
              <span className="hidden md:inline text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-700">
                7 Módulos
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('stats')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'stats'
                  ? 'bg-white text-[#1B365D] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Desempenho</span>
              {totalAnswered > 0 && (
                <span className="text-[10px] font-bold px-1.5 rounded-full bg-slate-200/80 text-slate-700">
                  {Math.round((totalCorrect / totalAnswered) * 100)}%
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {/* ================= TAB 1: QUESTIONS ================= */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            {/* Simulado Active Banner OR Priority Quick-Strip */}
            {simuladoIds ? (
              <div className="rounded-2xl bg-[#1B365D] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 font-mono-code text-xs font-bold">
                    <Timer className="w-3.5 h-3.5 text-amber-300" />
                    {formatTimer(simuladoSeconds)}
                  </span>
                  <div>
                    <div className="text-sm font-bold">
                      Simulado Oficial TJ-SP (14 Questões Balanceadas)
                    </div>
                    <div className="text-xs text-blue-100">
                      Respondidas: {simuladoDoneCount}/14 • Acertos: {simuladoCorrectCount}
                      {simuladoDoneCount === 14 && (
                        <span className="ml-2 font-bold text-emerald-300">
                          • Simulado concluído ({Math.round((simuladoCorrectCount / 14) * 100)}%)!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSimuladoIds(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Voltar ao Banco Completo (96q)
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                {/* Priority Order Selector Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
                    Ordem:
                  </span>
                  <button
                    type="button"
                    onClick={() => setCargoFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      cargoFilter === 'all'
                        ? 'bg-[#1B365D] text-white border-[#1B365D]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Todas (96)
                  </button>
                  {(['escrevente', 'oficial', 'outros'] as CargoGroup[]).map((cg, idx) => {
                    const meta = CARGO_GROUP_META[cg];
                    const count = ALL_QUESTIONS.filter((q) => q.cargoGroup === cg).length;
                    const active = cargoFilter === cg;
                    return (
                      <button
                        key={cg}
                        type="button"
                        onClick={() => setCargoFilter(cg)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1B365D] text-white border-[#1B365D]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {idx + 1}º {meta.shortLabel} ({count})
                      </button>
                    );
                  })}
                </div>

                {/* View Mode + Simulado + Mobile Filter Button */}
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={handleStartSimulado}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Simulado 14q
                  </button>

                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode('focus')}
                      title="Modo Foco (1 questão por tela)"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        viewMode === 'focus'
                          ? 'bg-white text-[#1B365D] shadow-2xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Foco</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('booklet')}
                      title="Modo Caderno (múltiplas questões em lista)"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        viewMode === 'booklet'
                          ? 'bg-white text-[#1B365D] shadow-2xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <LayoutList className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Caderno</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMobileNavOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B365D] text-white text-xs font-semibold cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filtros / Mapa
                  </button>
                </div>
              </div>
            )}

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Desktop Left Sidebar Navigator */}
              <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
                <QuestionNavigator
                  allQuestions={ALL_QUESTIONS}
                  filteredQuestions={filteredQuestions}
                  activeQuestionId={activeQuestionId}
                  answers={answers}
                  favorites={favorites}
                  cargoFilter={cargoFilter}
                  topicFilter={topicFilter}
                  statusFilter={statusFilter}
                  yearFilter={yearFilter}
                  searchQuery={searchQuery}
                  onSelectQuestion={(id) => {
                    setActiveQuestionId(id);
                    if (viewMode === 'booklet') {
                      const idx = filteredQuestions.findIndex((q) => q.id === id);
                      if (idx >= 0) {
                        setBookletPage(Math.floor(idx / BOOKLET_PAGE_SIZE) + 1);
                      }
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onChangeCargo={(v) => {
                    setSimuladoIds(null);
                    setCargoFilter(v);
                  }}
                  onChangeTopic={(v) => {
                    setSimuladoIds(null);
                    setTopicFilter(v);
                  }}
                  onChangeStatus={(v) => {
                    setSimuladoIds(null);
                    setStatusFilter(v);
                  }}
                  onChangeYear={(v) => {
                    setSimuladoIds(null);
                    setYearFilter(v);
                  }}
                  onChangeSearch={(v) => {
                    setSimuladoIds(null);
                    setSearchQuery(v);
                  }}
                  onClearFilters={handleClearFilters}
                />
              </aside>

              {/* Right Column: Question Card(s) */}
              <section className="lg:col-span-8 xl:col-span-9 space-y-5">
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-xs">
                    <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-800">
                      Nenhuma questão corresponde aos filtros selecionados
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Altere ou limpe os filtros na barra lateral para visualizar as 96 questões VUNESP.
                    </p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-4 px-4 py-2 rounded-xl bg-[#1B365D] text-white text-xs font-semibold cursor-pointer"
                    >
                      Exibir todas as 96 questões
                    </button>
                  </div>
                ) : viewMode === 'focus' && activeQuestion ? (
                  <>
                    <QuestionCard
                      question={activeQuestion}
                      answerRecord={answers[activeQuestion.id]}
                      isFavorite={favorites.has(activeQuestion.id)}
                      onAnswer={handleAnswer}
                      onResetAnswer={handleResetAnswer}
                      onToggleFavorite={handleToggleFavorite}
                      onOpenTheory={handleOpenTheory}
                      displayIndex={activeIndex + 1}
                      totalInList={filteredQuestions.length}
                      enableKeyboardShortcuts={true}
                    />

                    {/* Bottom Prev / Next Bar */}
                    <div className="bg-white rounded-2xl border border-slate-200/90 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shadow-xs">
                      <button
                        type="button"
                        disabled={activeIndex <= 0}
                        onClick={() => {
                          if (activeIndex > 0) {
                            setActiveQuestionId(filteredQuestions[activeIndex - 1].id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                          activeIndex > 0
                            ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 cursor-pointer'
                            : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Anterior
                      </button>

                      <div className="text-center">
                        <span className="text-xs font-bold text-slate-700">
                          Questão {activeIndex + 1} de {filteredQuestions.length}
                        </span>
                        <span className="hidden sm:block text-[11px] text-slate-400">
                          Use as setas ← e → do teclado para navegar
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={activeIndex >= filteredQuestions.length - 1}
                        onClick={() => {
                          if (activeIndex < filteredQuestions.length - 1) {
                            setActiveQuestionId(filteredQuestions[activeIndex + 1].id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                          activeIndex < filteredQuestions.length - 1
                            ? 'bg-[#1B365D] hover:bg-[#132847] text-white cursor-pointer'
                            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                        }`}
                      >
                        Próxima
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  /* Booklet / Multiple Questions List Mode */
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-600">
                      <span>
                        <strong>Modo Caderno:</strong> exibindo questões{' '}
                        <strong>{(bookletPage - 1) * BOOKLET_PAGE_SIZE + 1}</strong> a{' '}
                        <strong>
                          {Math.min(bookletPage * BOOKLET_PAGE_SIZE, filteredQuestions.length)}
                        </strong>{' '}
                        de <strong>{filteredQuestions.length}</strong>
                      </span>
                      <span className="font-semibold text-[#1B365D]">
                        Página {bookletPage} de {totalBookletPages}
                      </span>
                    </div>

                    {bookletQuestions.map((q, idx) => (
                      <QuestionCard
                        key={q.id}
                        question={q}
                        answerRecord={answers[q.id]}
                        isFavorite={favorites.has(q.id)}
                        onAnswer={handleAnswer}
                        onResetAnswer={handleResetAnswer}
                        onToggleFavorite={handleToggleFavorite}
                        onOpenTheory={handleOpenTheory}
                        displayIndex={(bookletPage - 1) * BOOKLET_PAGE_SIZE + idx + 1}
                        totalInList={filteredQuestions.length}
                      />
                    ))}

                    {/* Booklet Pagination */}
                    {totalBookletPages > 1 && (
                      <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 flex items-center justify-between gap-2 shadow-xs">
                        <button
                          type="button"
                          disabled={bookletPage <= 1}
                          onClick={() => {
                            setBookletPage((p) => Math.max(1, p - 1));
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                            bookletPage > 1
                              ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 cursor-pointer'
                              : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Página Anterior
                        </button>

                        <div className="flex items-center gap-1 overflow-x-auto">
                          {Array.from({ length: totalBookletPages }, (_, i) => i + 1).map(
                            (pageNum) => (
                              <button
                                key={pageNum}
                                type="button"
                                onClick={() => {
                                  setBookletPage(pageNum);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                  pageNum === bookletPage
                                    ? 'bg-[#1B365D] text-white'
                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {pageNum}
                              </button>
                            )
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={bookletPage >= totalBookletPages}
                          onClick={() => {
                            setBookletPage((p) => Math.min(totalBookletPages, p + 1));
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold ${
                            bookletPage < totalBookletPages
                              ? 'bg-[#1B365D] hover:bg-[#132847] text-white cursor-pointer'
                              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                          }`}
                        >
                          Próxima Página
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {/* ================= TAB 2: THEORY ================= */}
        {activeTab === 'theory' && (
          <TheoryView
            activeTopic={activeTheoryTopic}
            onSelectTopic={setActiveTheoryTopic}
            onPracticeTopic={handlePracticeTopic}
            allQuestions={ALL_QUESTIONS}
            answers={answers}
          />
        )}

        {/* ================= TAB 3: STATS & MISTAKES ================= */}
        {activeTab === 'stats' && (
          <StatsView
            allQuestions={ALL_QUESTIONS}
            answers={answers}
            favorites={favorites}
            onJumpToQuestion={handleJumpToQuestion}
            onPracticeTopic={handlePracticeTopic}
            onPracticeCargo={handlePracticeCargo}
            onReviewWrong={handleReviewWrong}
            onStartSimulado={handleStartSimulado}
            onOpenTheory={handleOpenTheory}
            onClearAllProgress={handleClearAllProgress}
          />
        )}
      </main>

      {/* Mobile Drawer for Filters & Question Map */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm ml-auto h-full bg-white shadow-2xl p-3 overflow-y-auto">
            <QuestionNavigator
              allQuestions={ALL_QUESTIONS}
              filteredQuestions={filteredQuestions}
              activeQuestionId={activeQuestionId}
              answers={answers}
              favorites={favorites}
              cargoFilter={cargoFilter}
              topicFilter={topicFilter}
              statusFilter={statusFilter}
              yearFilter={yearFilter}
              searchQuery={searchQuery}
              onSelectQuestion={(id) => {
                setActiveQuestionId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onChangeCargo={(v) => {
                setSimuladoIds(null);
                setCargoFilter(v);
              }}
              onChangeTopic={(v) => {
                setSimuladoIds(null);
                setTopicFilter(v);
              }}
              onChangeStatus={(v) => {
                setSimuladoIds(null);
                setStatusFilter(v);
              }}
              onChangeYear={(v) => {
                setSimuladoIds(null);
                setYearFilter(v);
              }}
              onChangeSearch={(v) => {
                setSimuladoIds(null);
                setSearchQuery(v);
              }}
              onClearFilters={handleClearFilters}
              onCloseMobile={() => setMobileNavOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Clean Editorial Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            <strong className="text-slate-700">TJ-SP Escrevente Técnico Judiciário • Informática (VUNESP)</strong> — 96 questões comentadas alternativa por alternativa (60 Escrevente • 16 Oficial de Justiça • 20 Demais Cargos).
          </p>
          <p className="text-[11px] text-slate-400">
            Progresso salvo localmente no seu navegador.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
