export interface Word {
  id: string;
  term: string;
  meaning: string;
  phonetic?: string;
  category: string;
  mastered: boolean;
}

export interface QuizResult {
  id: string;
  date: string;
  time: string;
  score: number;
  total: number;
  wrongWordIds: string[];
}

export type View = 'home' | 'library' | 'quiz' | 'results';
