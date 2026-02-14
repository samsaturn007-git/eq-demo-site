'use client';

import { ReactNode, useCallback, useMemo, useState } from 'react';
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
  Plus,
  ChevronRight,
  PanelLeft,
  PanelLeftClose,
  Menu,
  X,
  Megaphone,
  type LucideIcon,
} from "@/lib/icons";
import { useApp } from '@/context/AppContext';
import { mockConversations } from '@/data/aiConversations';
import { Logo } from '@/components/Logo';

interface SimpleLayoutProps {
  children: ReactNode;
}

type SidebarAction = 'new-chat' | 'toggle-history' | 'send-prompt';

interface SidebarItem {
  id: string;
  icon: LucideIcon;
  label: string;
  description: string;
  action: SidebarAction;
  payload?: string;
}

const navItems: SidebarItem[] = [
  {
    icon: LayoutDashboard,
    label: 'Launch AI',
    id: 'launch',
    description: 'Start a fresh conversation',
    action: 'new-chat',
  },
  {
    icon: MessageSquare,
    label: 'History',
    id: 'history',
    description: 'Open saved conversations',
    action: 'toggle-history',
  },
  {
    icon: Users,
    label: 'Creator Discovery',
    id: 'discovery',
    description: 'Find matched creators instantly',
    action: 'send-prompt',
    payload: 'Find creators that match my brand',
  },
  {
    icon: Megaphone,
    label: 'Campaign Planner',
    id: 'campaigns',
    description: 'Build and launch campaigns',
    action: 'send-prompt',
    payload: 'Help me launch a new campaign for my product',
  },
  {
    icon: BarChart3,
    label: 'Performance',
    id: 'analytics',
    description: 'Get ROI and growth insights',
    action: 'send-prompt',
    payload: 'How are my campaigns doing?',
  },
];

const quickWorkflows = [
  {
    id: 'workflow-outreach',
    icon: Users,
    label: 'Draft Outreach',
    prompt: 'Draft outreach email',
  },
  {
    id: 'workflow-content',
    icon: Sparkles,
    label: 'Weekly Content Plan',
    prompt: 'Create a social media content calendar',
  },
  {
    id: 'workflow-insight',
    icon: BarChart3,
    label: 'Business Insights',
    prompt: 'Give me actionable insights for my business',
  },
];

function dispatchAIEvent(eventName: string, detail?: Record<string, string>) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(eventName, { detail }));
}

export function SimpleLayout({ children }: SimpleLayoutProps) {
  const {
    user,
    theme,
    toggleTheme,
    setCurrentPage,
    setMode,
    logout,
  } = useApp();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('launch');

  const recentThreads = useMemo(() => mockConversations.slice(0, 4), []);

  const closeMobileSidebar = useCallback(() => {
    setMobileSidebarOpen(false);
  }, []);

  const startNewConversation = useCallback(() => {
    setActiveNav('launch');
    dispatchAIEvent('eq:ai:new-chat');
    dispatchAIEvent('eq:ai:focus-input');
    closeMobileSidebar();
  }, [closeMobileSidebar]);

  const openConversationHistory = useCallback(() => {
    setActiveNav('history');
    dispatchAIEvent('eq:ai:toggle-history');
    closeMobileSidebar();
  }, [closeMobileSidebar]);

  const sendPrompt = useCallback((prompt: string, navId?: string) => {
    if (navId) {
      setActiveNav(navId);
    }
    dispatchAIEvent('eq:ai:send-prompt', { query: prompt });
    closeMobileSidebar();
  }, [closeMobileSidebar]);

  const runSidebarAction = useCallback((item: SidebarItem) => {
    switch (item.action) {
      case 'new-chat':
        startNewConversation();
        return;
      case 'toggle-history':
        openConversationHistory();
        return;
      case 'send-prompt':
        if (item.payload) {
          sendPrompt(item.payload, item.id);
        }
        return;
      default:
        return;
    }
  }, [openConversationHistory, sendPrompt, startNewConversation]);

  const loadThread = useCallback((conversationId: string) => {
    setActiveNav('history');
    dispatchAIEvent('eq:ai:load-conversation', { conversationId });
    closeMobileSidebar();
  }, [closeMobileSidebar]);

  const renderSidebarContent = (isMobile = false) => (
    <>
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-border/20">
        <div className="min-w-0 flex-1">
          {sidebarCollapsed && !isMobile ? (
            <Logo variant="compact" size="md" className="rounded-lg shadow-sm shadow-accent-primary/20" />
          ) : (
            <Logo variant="full" size="md" className="h-8 w-auto object-contain" />
          )}
        </div>

        {isMobile ? (
          <button
            onClick={closeMobileSidebar}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}
      </div>

      <div className="px-3 pt-4 pb-2">
        <button
          onClick={startNewConversation}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-accent-primary text-white hover:bg-accent-secondary transition-all duration-200 text-sm font-medium shadow-lg shadow-accent-primary/20"
          title="Start a fresh AI chat"
        >
          <Plus className="w-4 h-4" />
          {(!sidebarCollapsed || isMobile) && <span>New Chat</span>}
        </button>

        <button
          onClick={() => {
            setMode('advanced');
            setCurrentPage('dashboard');
            closeMobileSidebar();
          }}
          className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-border/40 bg-bg-secondary text-text-secondary hover:text-text-primary hover:border-border-light transition-all duration-200 text-sm font-medium"
          title="Open dashboard mode"
        >
          <LayoutDashboard className="w-4 h-4" />
          {(!sidebarCollapsed || isMobile) && <span>Dashboard</span>}
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.id === activeNav;

          return (
            <button
              key={item.id}
              onClick={() => runSidebarAction(item)}
              className={[
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group',
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary border border-transparent',
              ].join(' ')}
              title={sidebarCollapsed && !isMobile ? item.label : undefined}
            >
              <item.icon className="w-4.5 h-4.5 shrink-0" />
              {(!sidebarCollapsed || isMobile) && (
                <>
                  <div className="flex-1 text-left min-w-0">
                    <p className="truncate text-sm leading-tight">{item.label}</p>
                    <p className={`truncate text-[10px] leading-tight ${isActive ? 'text-accent-primary/75' : 'text-text-muted/75 group-hover:text-text-secondary'}`}>
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </>
              )}
            </button>
          );
        })}

        {(!sidebarCollapsed || isMobile) && (
          <>
            <div className="pt-4">
              <p className="text-[10px] uppercase tracking-wider text-text-muted/70 font-semibold px-3 mb-2">
                Recent Threads
              </p>
              <div className="space-y-1">
                {recentThreads.map((thread) => (
                  <button
                    key={thread.id}
                    onClick={() => loadThread(thread.id)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-all duration-200"
                    title={thread.title}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-accent-primary/70 shrink-0" />
                    <span className="truncate flex-1 text-left">{thread.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3">
              <p className="text-[10px] uppercase tracking-wider text-accent-primary/70 font-semibold px-3 mb-2">
                Quick Workflows
              </p>
              <div className="space-y-1">
                {quickWorkflows.map((workflow) => (
                  <button
                    key={workflow.id}
                    onClick={() => sendPrompt(workflow.prompt)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-all duration-200"
                  >
                    <workflow.icon className="w-3.5 h-3.5 text-text-muted/70 shrink-0" />
                    <span className="truncate flex-1 text-left">{workflow.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </nav>

      <div className="border-t border-border/20 p-3">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-bg-tertiary transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-bg-primary">
            {user?.name?.charAt(0) || 'A'}
          </div>

          {(!sidebarCollapsed || isMobile) && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{user?.name || 'Alex Morgan'}</p>
                <p className="text-[10px] text-text-muted">Pro Plan</p>
              </div>
              <Settings className="w-3.5 h-3.5 text-text-muted/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </>
          )}
        </div>
      </div>
    </>
  );

  return (
    <div data-ai-mode-shell="" className="flex h-screen bg-bg-primary">
      {mobileSidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] md:hidden"
          aria-label="Close sidebar overlay"
          onClick={closeMobileSidebar}
        />
      )}

      <aside
        data-ai-main-sidebar=""
        className={[
          'hidden md:flex flex-col border-r border-border/30 bg-bg-primary flex-shrink-0 transition-all duration-300 ease-out',
          sidebarCollapsed ? 'w-[88px]' : 'w-[260px]',
        ].join(' ')}
      >
        {renderSidebarContent()}
      </aside>

      <aside
        data-ai-main-sidebar=""
        className={[
          'fixed inset-y-0 left-0 z-50 w-[280px] bg-bg-primary border-r border-border/30 md:hidden transition-transform duration-300 ease-out flex flex-col',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {renderSidebarContent(true)}
      </aside>

      <div className="flex flex-col flex-1 min-w-0">
        <header
          data-ai-mode-header=""
          className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-border/30 bg-bg-primary"
        >
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="md:hidden">
              <Logo variant="full" size="sm" className="h-6 w-auto object-contain" />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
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

        <main className="flex-1 overflow-hidden" role="main" aria-label="AI Assistant">
          {children}
        </main>
      </div>
    </div>
  );
}
