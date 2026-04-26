import { Search, CheckCircle, Circle, Menu } from 'lucide-react';
import { WORDS } from '../constants';
import { motion } from 'motion/react';

interface LibraryProps {
  onStartQuiz: () => void;
}

export default function Library({ onStartQuiz }: LibraryProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-32"
    >
      <header className="fixed top-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Menu size={24} />
          <h1 className="text-xl font-bold tracking-tight">My Vocabulary</h1>
        </div>
        <Search size={22} className="text-on-surface" />
      </header>

      <main className="pt-24 px-margin-mobile max-w-4xl mx-auto">
        <div className="grid grid-cols-2 gap-gutter">
          {WORDS.map((word) => (
            <div key={word.id} className="word-card bg-surface-container-lowest p-md rounded-lg flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-on-secondary-container bg-secondary-container/20 px-2 py-[2px] rounded uppercase tracking-wider">
                  {word.category}
                </span>
                {word.mastered ? (
                  <CheckCircle size={18} className="text-secondary" fill="currentColor" />
                ) : (
                  <Circle size={18} className="text-slate-300" />
                )}
              </div>
              <h3 className="text-headline-sm font-bold text-primary mt-1">{word.term}</h3>
              <p className="text-body-md text-on-surface-variant">{word.meaning}</p>
            </div>
          ))}
        </div>

        <div className="mt-xl text-center">
          <p className="text-label-sm text-on-surface-variant opacity-60 mb-6">총 {WORDS.length}개 중 {WORDS.length}개 표시됨</p>
          <button 
            onClick={onStartQuiz}
            className="group relative w-full h-16 rounded-2xl bg-primary text-white font-bold text-lg flex items-center justify-center gap-2 overflow-hidden shadow-xl active:scale-[0.98] transition-all"
          >
            <CheckCircle className="z-10" />
            <span className="z-10">지금 바로 단어 시험 보기</span>
            <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </main>
    </motion.div>
  );
}
