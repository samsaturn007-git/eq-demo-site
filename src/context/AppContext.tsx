'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import type { NotificationIconKey } from '@/lib/domain-icons';

export type UserRole = 'business' | 'creator' | null;
export type Theme = 'dark' | 'light';
export type AppMode = 'simple' | 'advanced';
export type Language = 'en' | 'hi' | 'hinglish';
export type Page =
  | 'login'
  | 'dashboard'
  | 'products'
  | 'creators'
  | 'campaigns'
  | 'conversations'
  | 'analytics'
  | 'settings'
  | 'creator-dashboard'
  | 'creator-opportunities'
  | 'creator-collaborations'
  | 'creator-briefs'
  | 'creator-earnings'
  | 'creator-profile';

export interface Notification {
  id: number;
  icon: NotificationIconKey;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  confidence?: number;
  inlineUI?: 'campaign-preview' | 'creator-match' | 'message-draft' | 'budget-slider' | null;
  inlineData?: Record<string, unknown>;
}

interface User {
  name: string;
  email: string;
  businessName?: string;
  category?: string;
  location?: string;
  whatsapp?: string;
  instagram?: string;
}

interface AppContextType {
  isAuthenticated: boolean;
  user: User | null;
  role: UserRole;
  currentPage: Page;
  notifications: Notification[];
  toasts: Toast[];
  sidebarCollapsed: boolean;
  isLoading: boolean;
  theme: Theme;

  // New: Mode system
  mode: AppMode;
  setMode: (mode: AppMode) => void;

  // New: AI conversation
  aiConversation: AIMessage[];
  addAIMessage: (message: AIMessage) => void;
  clearAIConversation: () => void;
  isAITyping: boolean;
  setIsAITyping: (typing: boolean) => void;

  // New: Voice & Language
  isVoiceEnabled: boolean;
  setIsVoiceEnabled: (enabled: boolean) => void;
  language: Language;
  setLanguage: (lang: Language) => void;

  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setRole: (role: UserRole) => void;
  setCurrentPage: (page: Page) => void;
  markNotificationRead: (id: number) => void;
  markAllNotificationsRead: () => void;
  addToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: number) => void;
  toggleSidebar: () => void;
  setIsLoading: (loading: boolean) => void;
  toggleTheme: () => void;
}

const defaultNotifications: Notification[] = [
  {
    id: 1,
    icon: 'alert',
    message: 'New creator match for Artisan Coffee Blend',
    timestamp: '5 min ago',
    read: false,
    type: 'info',
  },
  {
    id: 2,
    icon: 'revenue',
    message: 'Campaign #51 generated ₹2,100 in sales',
    timestamp: '1 hour ago',
    read: false,
    type: 'success',
  },
  {
    id: 3,
    icon: 'trend',
    message: 'AI detected trend: Soy candles trending in Mumbai',
    timestamp: '2 hours ago',
    read: false,
    type: 'info',
  },
  {
    id: 4,
    icon: 'payout',
    message: 'Payment of ₹4,200 processed to Ananya Shah',
    timestamp: '3 hours ago',
    read: true,
    type: 'success',
  },
  {
    id: 5,
    icon: 'collaboration',
    message: 'Kavita Sharma completed Campaign #48',
    timestamp: '5 hours ago',
    read: true,
    type: 'info',
  },
  {
    id: 6,
    icon: 'automation',
    message: 'AI updated Brand Intelligence Profile based on new sales data',
    timestamp: '1 day ago',
    read: true,
    type: 'info',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper to safely access localStorage (SSR-safe)
const getStoredSession = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem('eq-session');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const saveSession = (data: { user: User | null; role: UserRole; currentPage: Page; theme: Theme; mode: AppMode; language: Language }) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('eq-session', JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
};

const clearSession = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('eq-session');
  } catch {
    // Ignore storage errors
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRoleState] = useState<UserRole>(null);
  const [currentPage, setCurrentPageState] = useState<Page>('dashboard');
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [mode, setModeState] = useState<AppMode>('simple');
  const [aiConversation, setAIConversation] = useState<AIMessage[]>([]);
  const [isAITyping, setIsAITyping] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [language, setLanguageState] = useState<Language>('en');
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore session from localStorage on mount
  useEffect(() => {
    const session = getStoredSession();
    if (session) {
      setUser(session.user);
      setRoleState(session.role);
      setCurrentPageState(session.currentPage);
      setTheme(session.theme || 'dark');
      setModeState(session.mode || 'simple');
      setLanguageState(session.language || 'en');
      setIsAuthenticated(true);
    } else {
      // Default: start at login
      setCurrentPageState('login');
    }
    setIsHydrated(true);
  }, []);

  // Save session whenever relevant state changes (after hydration)
  useEffect(() => {
    if (!isHydrated) return;
    if (isAuthenticated && user) {
      saveSession({ user, role, currentPage, theme, mode, language });
    }
  }, [isHydrated, isAuthenticated, user, role, currentPage, theme, mode, language]);

  // Apply theme class to document
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setUser({
      name: 'Demo User',
      email: email || 'demo@equator.ai',
    });
    setIsAuthenticated(true);
    setIsLoading(false);
    setRoleState('business');
    setCurrentPageState('dashboard');
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setIsAuthenticated(false);
    setUser(null);
    setRoleState(null);
    setCurrentPageState('login');
  }, []);

  const setRole = useCallback((newRole: UserRole) => {
    setRoleState(newRole);
    if (newRole === 'business') {
      setCurrentPageState('dashboard');
    } else if (newRole === 'creator') {
      setCurrentPageState('creator-dashboard');
    }
  }, []);

  const setCurrentPage = useCallback((page: Page) => {
    setCurrentPageState(page);
  }, []);

  const markNotificationRead = useCallback((id: number) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const addToast = useCallback((message: string, type: Toast['type']) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const setMode = useCallback((newMode: AppMode) => {
    setModeState(newMode);
  }, []);

  const addAIMessage = useCallback((message: AIMessage) => {
    setAIConversation(prev => [...prev, message]);
  }, []);

  const clearAIConversation = useCallback(() => {
    setAIConversation([]);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        role,
        currentPage,
        notifications,
        toasts,
        sidebarCollapsed,
        isLoading,
        theme,
        mode,
        setMode,
        aiConversation,
        addAIMessage,
        clearAIConversation,
        isAITyping,
        setIsAITyping,
        isVoiceEnabled,
        setIsVoiceEnabled,
        language,
        setLanguage,
        login,
        logout,
        setRole,
        setCurrentPage,
        markNotificationRead,
        markAllNotificationsRead,
        addToast,
        removeToast,
        toggleSidebar,
        setIsLoading,
        toggleTheme,
      }}
    >
      {/* Show loading screen while hydrating to prevent flash */}
      {!isHydrated ? (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4 animate-pulse">
              <span className="text-white font-bold text-lg font-display">Eq</span>
            </div>
            <p className="text-text-muted text-sm">Loading...</p>
          </div>
        </div>
      ) : (
        children
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
