import { Home, Library as LibraryIcon, PenTool, ClipboardCheck } from 'lucide-react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function BottomNav({ currentView, onViewChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: '홈' },
    { id: 'library', icon: LibraryIcon, label: '학습' },
    { id: 'quiz', icon: PenTool, label: '시험' },
    { id: 'results', icon: ClipboardCheck, label: '결과' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-3 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-[0_-1px_10px_rgba(0,0,0,0.02)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onViewChange(tab.id as View)}
            className={`flex flex-col items-center justify-center px-4 py-1 transition-all duration-200 ${
              isActive ? 'text-secondary scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon size={22} fill={isActive ? 'currentColor' : 'none'} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[11px] mt-1 font-medium ${isActive ? 'font-bold' : ''}`}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
