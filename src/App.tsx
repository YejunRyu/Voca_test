import { useState } from 'react';
import { View, QuizResult } from './types';
import Dashboard from './components/Dashboard';
import Library from './components/Library';
import Quiz from './components/Quiz';
import TestResults from './components/TestResults';
import BottomNav from './components/BottomNav';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [results, setResults] = useState<QuizResult[]>([]);
  const [initialReviewResult, setInitialReviewResult] = useState<QuizResult | null>(null);

  const navigateTo = (view: View) => {
    if (view !== 'results') setInitialReviewResult(null);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleQuizFinish = (newResult: QuizResult) => {
    setResults(prev => [newResult, ...prev]);
    setInitialReviewResult(newResult);
    navigateTo('results');
  };

  const handleViewReview = (result: QuizResult) => {
    setInitialReviewResult(result);
    navigateTo('results');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Dashboard 
          results={results}
          onStartQuiz={() => navigateTo('quiz')} 
          onViewLibrary={() => navigateTo('library')}
          onViewReview={handleViewReview}
        />;
      case 'library':
        return <Library onStartQuiz={() => navigateTo('quiz')} />;
      case 'quiz':
        return <Quiz 
          onFinish={handleQuizFinish} 
          onCancel={() => navigateTo('home')} 
        />;
      case 'results':
        return <TestResults 
          results={results}
          initialResult={initialReviewResult}
          onGoHome={() => navigateTo('home')} 
          onRetake={() => navigateTo('quiz')} 
        />;
      default:
        return <Dashboard results={results} onStartQuiz={() => navigateTo('quiz')} onViewLibrary={() => navigateTo('library')} onViewReview={handleViewReview} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="pb-16 flex flex-col min-h-screen">
        <AnimatePresence mode="wait">
          <div key={currentView} className="flex-1">
            {renderView()}
          </div>
        </AnimatePresence>
      </div>
      
      <BottomNav currentView={currentView} onViewChange={navigateTo} />
    </div>
  );
}
