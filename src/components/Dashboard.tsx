import { ChevronRight, Menu, Volume2 } from 'lucide-react';
import { WORDS } from '../constants';
import { QuizResult, Word } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  results: QuizResult[];
  onStartQuiz: () => void;
  onViewLibrary: () => void;
  onViewReview: (result: QuizResult) => void;
}

export default function Dashboard({ results, onStartQuiz, onViewLibrary, onViewReview }: DashboardProps) {
  const getWrongWords = (result: QuizResult): Word[] => {
    return result.wrongWordIds.map(id => WORDS.find(w => w.id === id)).filter(Boolean) as Word[];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pb-32"
    >
      <header className="fixed top-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Menu className="text-on-surface" size={24} />
          <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
        </div>
        <div className="w-10 h-10 rounded-full border border-outline-variant overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <main className="pt-24 px-margin-mobile space-y-xl max-w-2xl mx-auto">
        <section className="mt-4">
          <h2 className="text-headline-lg text-on-background">Hello, Alex.</h2>
          <p className="text-body-md text-on-surface-variant mt-xs">Ready for your daily linguistic milestone?</p>
        </section>

        <section>
          <h3 className="text-headline-sm text-on-background mb-md font-bold">Recent Quiz Results</h3>
          {results.length > 0 ? (
            <div className="glass-card rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="p-md text-label-lg text-on-surface-variant border-b border-slate-100">Date & Time</th>
                    <th className="p-md text-label-lg text-on-surface-variant border-b border-slate-100 text-center">Score</th>
                    <th className="p-md text-label-lg text-on-surface-variant border-b border-slate-100 text-right">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.slice(0, 5).map((result) => (
                    <tr key={result.id} className="hover:bg-white transition-colors">
                      <td className="p-md text-label-sm text-outline">{result.date} {result.time}</td>
                      <td className="p-md text-label-lg text-on-surface text-center font-bold">{result.score} / {result.total}</td>
                      <td className="p-md text-right">
                        <button 
                          onClick={() => onViewReview(result)}
                          className="text-secondary font-label-lg hover:underline decoration-2 underline-offset-4"
                        >
                          오답 노트
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-surface-container/20 border border-slate-200 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center">
              <p className="text-slate-400 font-medium">No results yet.<br />Complete your first quiz to see history!</p>
            </div>
          )}
        </section>

        <section>
          <div className="flex justify-between items-center mb-md">
            <h3 className="text-headline-sm text-on-background font-bold">진행 중인 단어장</h3>
            <button 
              onClick={onViewLibrary}
              className="text-on-secondary-container font-label-lg flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              전체보기 <ChevronRight size={16} />
            </button>
          </div>
          <div className="glass-card rounded-xl p-md space-y-sm">
            {WORDS.slice(0, 3).map((word) => (
              <div key={word.id} className="flex items-center justify-between p-sm bg-white/50 rounded-lg border border-slate-100/50">
                <span className="font-label-lg text-on-background">{word.term}</span>
                <span className="text-body-md text-on-surface-variant">{word.meaning}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-10">
          <button 
            onClick={onStartQuiz}
            className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-opacity-90 transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
          >
            단어 시험 시작하기
          </button>
        </section>
      </main>
    </motion.div>
  );
}
