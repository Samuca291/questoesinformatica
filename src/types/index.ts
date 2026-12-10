export type TopicId =
  | 'windows'
  | 'word'
  | 'excel'
  | 'email'
  | 'internet'
  | 'teams'
  | 'onedrive';

export type CargoGroup = 'escrevente' | 'oficial' | 'outros';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
  comment: string;
}

export type QuestionVisual =
  | {
      type: 'excel';
      caption?: string;
      columns: string[];
      rows: { rowNumber: number; cells: (string | number)[] }[];
      highlightCell?: string;
    }
  | {
      type: 'onedrive-status';
      caption?: string;
      files: {
        name: string;
        size: string;
        status: 'cloud' | 'local-check' | 'always-keep';
        statusLabel: string;
      }[];
    }
  | {
      type: 'word-shapes';
      caption?: string;
    }
  | {
      type: 'word-marks';
      caption?: string;
      lines: { num: number; content: string }[];
    }
  | {
      type: 'email-header';
      caption?: string;
      from?: string;
      to?: string;
      cc?: string;
      cco?: string;
      subject?: string;
      attachment?: string;
    }
  | {
      type: 'folder-tree';
      caption?: string;
      root: string;
      items: { name: string; kind: 'folder' | 'file'; depth: number; selected?: boolean }[];
    }
  | {
      type: 'windows-toolbar';
      caption?: string;
      highlight: 'up-arrow' | 'task-view' | 'clipboard-arrow';
    }
  | {
      type: 'url-box';
      caption?: string;
      url: string;
    };

export interface Question {
  id: number;
  code: string;
  year: number;
  orgao: string;
  cargo: string;
  cargoGroup: CargoGroup;
  provaLabel: string;
  topic: TopicId;
  subtopic: string;
  enunciado: string;
  visual?: QuestionVisual;
  options: QuestionOption[];
  correctAnswer: OptionLetter;
  summaryTip: string;
}

export interface UserAnswerRecord {
  selected: OptionLetter;
  isCorrect: boolean;
  answeredAt: number;
}

export interface TheorySection {
  id: string;
  title: string;
  badge?: string;
  content: string[];
  bulletPoints?: { label: string; detail: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  vunespTrap?: {
    title: string;
    text: string;
  };
  practicalExample?: {
    title: string;
    steps: string[];
    result: string;
  };
}

export interface TheoryModule {
  id: TopicId;
  title: string;
  subtitle: string;
  editalWeight: string;
  editalText: string;
  imagePath: string;
  imageCaption: string;
  accentColor: string;
  sections: TheorySection[];
}

export interface TopicMeta {
  id: TopicId;
  label: string;
  shortLabel: string;
  description: string;
  colorClass: string;
  badgeClass: string;
}
