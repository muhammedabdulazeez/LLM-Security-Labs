import React from 'react';
import { RotateCcw, Terminal } from 'lucide-react';

export type ActiveTab = 'lab' | 'docs' | 'reports' | 'portfolio';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onResetLab: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'lab', label: 'Interactive Labs' },
  { id: 'docs', label: 'Documentation' },
  { id: 'reports', label: 'Lab Reports' },
  { id: 'portfolio', label: 'CV & README' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeTab, onSelectTab, onResetLab }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#lab"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('lab');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded"
        >
          LLM Security Labs
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded ${
                  isActive
                    ? 'text-slate-900 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-orange-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {activeTab === 'lab' ? (
            <button
              type="button"
              onClick={onResetLab}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Active Lab
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectTab('lab')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              Open Live Labs
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-4 px-4 py-2 border-t border-slate-100 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 px-1 border-b-2 transition-colors ${
                isActive
                  ? 'border-orange-600 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
