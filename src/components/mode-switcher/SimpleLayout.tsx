'use client';

import { ReactNode, useState } from 'react';
import Image from 'next/image';
import {
  Sun,
  Moon,
  Settings,
  LogOut,
  LayoutDashboard,
  MessageSquare,
  Users,
  BarChart3,
  Sparkles,
  Bell,
  HelpCircle,
  Search,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ModeToggle } from './ModeToggle';

interface SimpleLayoutProps {
  children: ReactNode;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: MessageSquare, label: 'Active Chat', id: 'chat', active: true, badge: true },
  { icon: Users, label: 'Discovery', id: 'discovery' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
];

const recentThreads = [
  { icon: Sparkles, label: 'Summer Influencer Push' },
  { icon: Sparkles, label: 'Q3 Retargeting Strategy' },
];

const creatorsItems = [
  { label: 'Top Tech Performers' },
  { label: 'Outreach Drafts (Pending)' },
];

const analyticsItems = [
  { label: 'ROI Analysis June' },
];

export function SimpleLayout({ children }: SimpleLayoutProps) {
  const { user, theme, toggleTheme, setCurrentPage, setMode, logout } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-bg-primary">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-[220px] border-r border-border/30 bg-bg-primary flex-shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border/20">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              E
            </div>
          </div>
          <span className="text-base font-bold text-text-primary font-display tracking-tight">
            Equator<span className="text-accent-primary">.ai</span>
          </span>
        </div>

        {/* New Chat Button */}
        <div className="px-3 pt-4 pb-2">
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-accent-primary text-white hover:bg-accent-secondary transition-all duration-200 text-sm font-medium shadow-lg shadow-accent-primary/20">
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group
                ${item.active
                  ? 'bg-accent-primary/10 text-accent-primary font-medium'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary'
                }
              `}
            >
              <item.icon className="w-4.5 h-4.5" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
              )}
            </button>
          ))}

          {/* Recent Section */}
          <div className="pt-4">
            <p className="text-[10px] uppercase tracking-wider text-text-muted/60 font-semibold px-3 mb-2">
              Recent
            </p>
            {recentThreads.map((thread, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-all duration-200"
              >
                <Sparkles className="w-3.5 h-3.5 text-text-muted/50" />
                <span className="truncate">{thread.label}</span>
              </button>
            ))}
          </div>

          {/* Creators Section */}
          <div className="pt-3">
            <p className="text-[10px] uppercase tracking-wider text-accent-primary/60 font-semibold px-3 mb-2">
              Creators
            </p>
            {creatorsItems.map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-all duration-200"
              >
                <Users className="w-3.5 h-3.5 text-text-muted/50" />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Analytics Section */}
          <div className="pt-3">
            <p className="text-[10px] uppercase tracking-wider text-accent-primary/60 font-semibold px-3 mb-2">
              Analytics
            </p>
            {analyticsItems.map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-all duration-200"
              >
                <BarChart3 className="w-3.5 h-3.5 text-text-muted/50" />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* User Section */}
        <div className="border-t border-border/20 p-3">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-bg-tertiary transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-bg-primary">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{user?.name || 'Alex Morgan'}</p>
              <p className="text-[10px] text-text-muted">Pro Plan</p>
            </div>
            <Settings className="w-3.5 h-3.5 text-text-muted/50 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-2.5 border-b border-border/30 bg-bg-primary">
          {/* Left - Status */}
          <div className="flex items-center gap-3">
            {/* Mobile logo */}
            <div className="md:hidden flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-primary to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                E
              </div>
              <span className="text-sm font-bold text-text-primary font-display">
                Equator
              </span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            <ModeToggle compact />

            <button
              className="p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              className="p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target"
              aria-label="Help"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setMode('advanced');
                setCurrentPage('settings');
              }}
              className="p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-border/30 mx-1 hidden sm:block" />

            <button
              onClick={logout}
              className="p-2 rounded-xl text-text-muted hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 touch-target"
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
    </div>
  );
}
