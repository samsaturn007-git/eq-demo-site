'use client';

import { Bot, LayoutDashboard } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface ModeToggleProps {
  compact?: boolean;
}

export function ModeToggle({ compact = false }: ModeToggleProps) {
  const { mode, setMode } = useApp();

  if (compact) {
    return (
      <button
        onClick={() => setMode(mode === 'simple' ? 'advanced' : 'simple')}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-secondary border border-border hover:border-border-light text-text-secondary hover:text-text-primary transition-all text-sm touch-target"
        aria-label={`Switch to ${mode === 'simple' ? 'Advanced' : 'Simple'} mode`}
      >
        {mode === 'simple' ? (
          <>
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </>
        ) : (
          <>
            <Bot className="w-4 h-4" />
            <span>AI Mode</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="flex items-center bg-bg-secondary rounded-xl p-1 border border-border">
      <button
        onClick={() => setMode('simple')}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${mode === 'simple'
            ? 'bg-accent-primary text-white shadow-sm'
            : 'text-text-muted hover:text-text-primary'}
        `}
        aria-pressed={mode === 'simple'}
      >
        <Bot className="w-4 h-4" />
        AI Mode
      </button>
      <button
        onClick={() => setMode('advanced')}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${mode === 'advanced'
            ? 'bg-accent-primary text-white shadow-sm'
            : 'text-text-muted hover:text-text-primary'}
        `}
        aria-pressed={mode === 'advanced'}
      >
        <LayoutDashboard className="w-4 h-4" />
        Dashboard
      </button>
    </div>
  );
}
