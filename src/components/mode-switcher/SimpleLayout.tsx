'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import { Sun, Moon, Settings, LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ModeToggle } from './ModeToggle';

interface SimpleLayoutProps {
  children: ReactNode;
}

export function SimpleLayout({ children }: SimpleLayoutProps) {
  const { user, theme, toggleTheme, setCurrentPage, setMode, logout } = useApp();

  return (
    <div className="flex flex-col h-screen bg-bg-primary">
      {/* Top Bar - Minimal */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-border bg-bg-primary/80 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/eq_image.jpeg"
            alt="Equator"
            width={32}
            height={32}
            className="rounded-lg object-cover"
            priority
          />
          <Image
            src="/images/eq_long_logo.jpeg"
            alt="Equator"
            width={80}
            height={24}
            className="object-contain hidden sm:block"
            priority
          />
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <ModeToggle compact />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors touch-target"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              setMode('advanced');
              setCurrentPage('settings');
            }}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors touch-target"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            onClick={logout}
            className="p-2 rounded-lg text-text-muted hover:text-red-400 hover:bg-bg-secondary transition-colors touch-target"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden" role="main" aria-label="AI Assistant">
        {children}
      </main>
    </div>
  );
}
