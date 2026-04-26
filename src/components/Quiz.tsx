import { CheckCircle, RefreshCcw, ChevronLeft } from 'lucide-react';
import { WORDS } from '../constants';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { QuizResult, Word } from '../types';

interface QuizProps {
  onFinish: (result: QuizResult) => void;
  onCancel: () => void;
}

export default function Quiz({ onFinish, onCancel }: QuizProps) {
  const [quizWords, setQuizWords] = useState<Word[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const shuffleWords = () => {
    const shuffled = [...WORDS].sort(() => Math.random() - 0.5);
    setQuizWords(shuffled);
    setAnswers({});
  };

  useEffect(() => {
    shuffleWords();
  }, []);

  const handleFinish = () => {
    let score = 0;
    const wrongWordIds: string[] = [];
    
    quizWords.forEach(word => {
      const userAnswer = (answers[word.id] || '').trim().toLowerCase();
      if (userAnswer === word.term.toLowerCase()) {
        score++;
      } else {
        wrongWordIds.push(word.id);
      }
    });

    const now = new Date();
    const result: QuizResult = {
      id: Math.random().toString(36).substring(7),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      score,
      total: quizWords.length,
      wrongWordIds
    };

    onFinish(result);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-48"
    >
      <header className="fixed top-0 left-0 w-full z-40 bg-white border-b border-slate-100 flex items-center justify-between px-5 h-16">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-1 -ml-1">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">단어 시험</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200" alt="User" />
        </div>
      </header>

      <main className="mt-20 px-5 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizWords.map((word) => (
            <div key={word.id} className="bg-white border border-slate-200 p-md rounded-xl shadow-sm focus-within:border-secondary transition-colors">
              <p className="text-headline-sm font-bold text-on-surface mb-3">{word.meaning}</p>
              <input 
                type="text" 
                value={answers[word.id] || ''}
                onChange={(e) => setAnswers(prev => ({ ...prev, [word.id]: e.target.value }))}
                placeholder="Enter English word" 
                className="w-full p-3 bg-surface rounded-lg border border-slate-100 focus:bg-white outline-none transition-all placeholder:text-slate-300"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center p-6 bg-surface-container/20 rounded-2xl border border-dashed border-slate-200">
          <span className="text-label-sm font-bold text-on-primary-container opacity-50">Scroll down to view all words</span>
        </div>
      </main>

      <footer className="fixed bottom-16 left-0 w-full z-40 bg-white/95 backdrop-blur-md border-t border-slate-100 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <div className="max-w-4xl mx-auto flex gap-4">
          <button 
            onClick={handleFinish}
            className="flex-1 bg-secondary text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md"
          >
            <CheckCircle size={18} />
            채점하기
          </button>
          <button 
            onClick={shuffleWords}
            className="flex-1 bg-slate-100 text-slate-700 font-bold h-12 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all border border-slate-200"
          >
            <RefreshCcw size={18} />
            새로고침
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
