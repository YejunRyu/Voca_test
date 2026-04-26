import { ArrowLeft, MoreVertical, Volume2, RefreshCw, ChevronRight } from 'lucide-react';
import { WORDS } from '../constants';
import { QuizResult, Word } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface TestResultsProps {
  results: QuizResult[];
  initialResult?: QuizResult | null;
  onGoHome: () => void;
  onRetake: () => void;
}

export default function TestResults({ results, initialResult, onGoHome, onRetake }: TestResultsProps) {
  const [selectedResult, setSelectedResult] = useState<QuizResult | null>(initialResult || results[0] || null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialResult) {
      setSelectedResult(initialResult);
    } else if (!selectedResult && results.length > 0) {
      setSelectedResult(results[0]);
    }
  }, [initialResult, results]);

  const getWrongWords = (result: QuizResult): Word[] => {
    return result.wrongWordIds.map(id => WORDS.find(w => w.id === id)).filter(Boolean) as Word[];
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-10">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <RefreshCw size={32} className="text-slate-300" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">기록이 없습니다</h2>
        <p className="text-slate-500 mb-8 max-w-xs">단어 시험을 치르면 여기에 결과와 오답 노트가 나타납니다.</p>
        <button 
          onClick={onRetake}
          className="bg-primary text-white font-bold px-8 py-3 rounded-xl shadow-lg active:scale-95 transition-all"
        >
          단어 시험 시작하기
        </button>
      </div>
    );
  }

  const viewingResult = selectedResult || results[0];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="pb-32 bg-surface min-h-screen"
    >
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 h-16 flex items-center justify-between px-5">
        <button onClick={onGoHome} className="active:opacity-70 transition-opacity">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">오답 노트 & 결과</h1>
        <div className="w-6"></div>
      </header>

      <main className="mt-16 px-margin-mobile pt-8 max-w-screen-md mx-auto">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-slate-100" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
              <motion.circle 
                key={viewingResult.id}
                initial={{ strokeDashoffset: 364.42 }}
                animate={{ strokeDashoffset: 364.42 - (364.42 * viewingResult.score / viewingResult.total) }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-secondary" 
                cx="64" cy="64" fill="transparent" r="58" 
                stroke="currentColor" strokeDasharray="364.42" 
                strokeWidth="8"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-on-surface">{viewingResult.score}<span className="text-slate-400 text-sm">/{viewingResult.total}</span></span>
            </div>
          </div>

          <div className="flex-1 space-y-4 text-center md:text-left w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">시험 날짜</p>
                <p className="text-sm font-bold text-on-surface">{viewingResult.date}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">시험 시간</p>
                <p className="text-sm font-bold text-on-surface">{viewingResult.time}</p>
              </div>
            </div>
            <div className="bg-surface-container-low/50 p-3 rounded-xl border border-secondary/10">
              <p className="text-[10px] uppercase font-bold text-secondary mb-1">최신 성적 요약</p>
              <p className="text-lg font-bold text-on-surface">정답률 {Math.round((viewingResult.score / viewingResult.total) * 100)}%</p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-on-surface">오답 내역 (정리)</h2>
            <span className="text-xs font-bold text-error bg-error-container px-2 py-1 rounded">
              {viewingResult.total - viewingResult.score} 단어
            </span>
          </div>
          <div className="space-y-3">
            {getWrongWords(viewingResult).length > 0 ? (
              getWrongWords(viewingResult).map((word, idx) => (
                <div key={`${viewingResult.id}-${word.id}-${idx}`} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex justify-between items-center group">
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 bg-slate-50 rounded text-[10px] flex items-center justify-center font-bold text-slate-400">{idx + 1}</span>
                    <div>
                      <p className="text-lg font-bold text-on-surface leading-none mb-1">{word.term}</p>
                      <p className="text-sm text-on-secondary-container">{word.meaning}</p>
                    </div>
                  </div>
                  <button className="text-slate-200 group-hover:text-secondary transition-colors px-2">
                    <Volume2 size={20} />
                  </button>
                </div>
              ))
            ) : (
                <div className="bg-white/50 border border-slate-100 border-dashed rounded-xl p-10 text-center">
                  <div className="w-12 h-12 bg-secondary-container/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <RefreshCw size={24} className="text-secondary" />
                  </div>
                  <p className="text-slate-400 font-medium">완성! 이번 시험에서는 틀린 단어가 없습니다.</p>
                </div>
            )}
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-on-surface">차수별 시험 기록</h2>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-50">
              {results.map((res) => {
                const isExpanded = expandedId === res.id;
                const recordWrongWords = getWrongWords(res);
                return (
                  <div key={res.id} className="transition-all">
                    <div 
                      className={`px-4 py-4 flex items-center justify-between cursor-pointer transition-colors ${isExpanded ? 'bg-secondary/5' : 'hover:bg-slate-50'}`}
                      onClick={() => toggleExpand(res.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                          <p className="text-sm font-bold text-on-surface">{res.date}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{res.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">SCORE</p>
                          <p className={`text-sm font-bold ${res.score / res.total < 0.7 ? 'text-error' : 'text-secondary'}`}>
                            {res.score}/{res.total}
                          </p>
                        </div>
                        <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isExpanded ? 'bg-secondary text-white shadow-sm' : 'bg-secondary/10 text-secondary'}`}>
                          <span>{isExpanded ? '접기' : '오답노트'}</span>
                          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                            <ChevronRight size={14} strokeWidth={3} />
                          </motion.div>
                        </button>
                      </div>
                    </div>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-slate-50/50"
                        >
                          <div className="p-4 pt-1 space-y-2">
                            {recordWrongWords.length > 0 ? (
                              <>
                                <p className="text-[10px] font-bold text-slate-400 mb-2 px-1 uppercase tracking-wider">틀린 단어 리스트 ({recordWrongWords.length})</p>
                                <div className="grid grid-cols-1 gap-2">
                                  {recordWrongWords.map((word, idx) => (
                                    <div key={`${res.id}-${word.id}-${idx}`} className="bg-white border border-slate-100 rounded-xl p-3 flex justify-between items-center shadow-[0_2px_4px_rgba(0,0,0,0.01)] hover:border-secondary/20 transition-all">
                                      <div className="flex items-center gap-3">
                                        <div className="w-5 h-5 bg-slate-50 rounded text-[9px] flex items-center justify-center font-bold text-slate-300">{idx + 1}</div>
                                        <div>
                                          <p className="text-md font-bold text-on-surface leading-tight">{word.term}</p>
                                          <p className="text-xs text-on-secondary-container">{word.meaning}</p>
                                        </div>
                                      </div>
                                      <Volume2 size={16} className="text-slate-200" />
                                    </div>
                                  ))}
                                </div>
                              </>
                            ) : (
                              <div className="py-8 text-center bg-white/50 border border-slate-100 border-dashed rounded-xl">
                                <p className="text-sm text-slate-400 font-medium">만점입니다! 틀린 단어가 없어요. 🎉</p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="flex gap-4 mb-10">
          <button onClick={onGoHome} className="flex-1 bg-surface-container-highest text-on-surface-variant py-4 rounded-xl font-bold active:scale-95 transition-transform">
            Go Home
          </button>
          <button onClick={onRetake} className="flex-1 bg-primary text-white py-4 rounded-xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2">
            <RefreshCw size={20} />
            단어 시험 시작
          </button>
        </div>
      </main>
    </motion.div>
  );
}
