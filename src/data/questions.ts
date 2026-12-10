import { CargoGroup, Question, TopicId, TopicMeta } from '../types';
import { questionsEscrevente1 } from './questionsEscrevente1';
import { questionsEscrevente2 } from './questionsEscrevente2';
import { questionsEscrevente3 } from './questionsEscrevente3';
import { questionsOficial } from './questionsOficial';
import { questionsOutros } from './questionsOutros';

export const ALL_QUESTIONS: Question[] = [
  ...questionsEscrevente1,
  ...questionsEscrevente2,
  ...questionsEscrevente3,
  ...questionsOficial,
  ...questionsOutros,
];

export const TOPICS_META: Record<TopicId, TopicMeta> = {
  windows: {
    id: 'windows',
    label: 'MS-Windows 10 / 11',
    shortLabel: 'Windows',
    description: 'Explorador de Arquivos, pastas, atalhos, área de transferência e configurações.',
    colorClass: 'text-sky-700',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  word: {
    id: 'word',
    label: 'MS-Word 365',
    shortLabel: 'Word',
    description: 'Formatação, parágrafos, listas, tabelas, quebras, revisão, índices e impressão.',
    colorClass: 'text-blue-700',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  excel: {
    id: 'excel',
    label: 'MS-Excel 365',
    shortLabel: 'Excel',
    description: 'Fórmulas, funções (SE, PROCV, CONT.SE, MAIOR/MENOR), referências ($), CSV e impressão.',
    colorClass: 'text-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  email: {
    id: 'email',
    label: 'Correio Eletrônico',
    shortLabel: 'E-mail',
    description: 'Para, Cc, Cco, Responder a Todos, Encaminhar, anexos e pastas do Outlook/Gmail.',
    colorClass: 'text-amber-700',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  internet: {
    id: 'internet',
    label: 'Internet & Navegadores',
    shortLabel: 'Internet',
    description: 'Anatomia de URL, operadores de busca no Google, navegação anônima e atalhos Chrome.',
    colorClass: 'text-cyan-700',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  },
  teams: {
    id: 'teams',
    label: 'Microsoft Teams',
    shortLabel: 'MS Teams',
    description: 'Equipes, canais padrão/privado/compartilhado, reuniões, @menções e coautoria.',
    colorClass: 'text-indigo-700',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  onedrive: {
    id: 'onedrive',
    label: 'OneDrive & Nuvem',
    shortLabel: 'OneDrive',
    description: 'Ícones de status (Arquivos sob Demanda), Cofre Pessoal, backup e compartilhamento.',
    colorClass: 'text-violet-700',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
  },
};

export const TOPICS_LIST: TopicMeta[] = [
  TOPICS_META.windows,
  TOPICS_META.word,
  TOPICS_META.excel,
  TOPICS_META.email,
  TOPICS_META.internet,
  TOPICS_META.teams,
  TOPICS_META.onedrive,
];

export const CARGO_GROUP_META: Record<
  CargoGroup,
  { id: CargoGroup; label: string; shortLabel: string; range: string; badgeClass: string; priorityLabel: string }
> = {
  escrevente: {
    id: 'escrevente',
    label: 'Escrevente Técnico Judiciário',
    shortLabel: 'Escrevente TJ-SP',
    range: 'Q01 – Q60',
    badgeClass: 'bg-[#1B365D] text-white border-[#1B365D]',
    priorityLabel: '1ª Prioridade • Cargo-Alvo',
  },
  oficial: {
    id: 'oficial',
    label: 'Oficial de Justiça (TJ-SP)',
    shortLabel: 'Oficial de Justiça',
    range: 'Q61 – Q76',
    badgeClass: 'bg-amber-700 text-white border-amber-700',
    priorityLabel: '2ª Prioridade • TJ-SP',
  },
  outros: {
    id: 'outros',
    label: 'Demais Cargos VUNESP',
    shortLabel: 'Demais Cargos',
    range: 'Q77 – Q96',
    badgeClass: 'bg-slate-700 text-white border-slate-700',
    priorityLabel: '3ª Prioridade • Reforço VUNESP',
  },
};
