'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

export type UserRole = 'business' | 'creator' | null;
export type Theme = 'dark' | 'light';
export type Page =
  | 'login'
  | 'role-select'
  | 'onboarding'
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
  icon: string;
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
  completeOnboarding: (data: Partial<User>) => void;
  toggleTheme: () => void;
}

const defaultNotifications: Notification[] = [
  {
    id: 1,
    icon: '🔔',
    message: 'New creator match for Artisan Coffee Blend',
    timestamp: '5 min ago',
    read: false,
    type: 'info',
  },
  {
    id: 2,
    icon: '💰',
    message: 'Campaign #51 generated ₹2,100 in sales',
    timestamp: '1 hour ago',
    read: false,
    type: 'success',
  },
  {
    id: 3,
    icon: '📈',
    message: 'AI detected trend: Soy candles trending in Mumbai',
    timestamp: '2 hours ago',
    read: false,
    type: 'info',
  },
  {
    id: 4,
    icon: '💸',
    message: 'Payment of ₹4,200 processed to Ananya Shah',
    timestamp: '3 hours ago',
    read: true,
    type: 'success',
  },
  {
    id: 5,
    icon: '👥',
    message: 'Kavita Sharma completed Campaign #48',
    timestamp: '5 hours ago',
    read: true,
    type: 'info',
  },
  {
    id: 6,
    icon: '⚡',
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

const saveSession = (data: { user: User | null; role: UserRole; currentPage: Page; theme: Theme }) => {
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
  const [currentPage, setCurrentPageState] = useState<Page>('role-select');
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore session from localStorage on mount
  useEffect(() => {
    const session = getStoredSession();
    if (session) {
      setUser(session.user);
      setRoleState(session.role);
      setCurrentPageState(session.currentPage);
      setTheme(session.theme || 'dark');
      setIsAuthenticated(true);
    } else {
      // Default: start at role-select with demo user
      setUser({ name: 'Demo User', email: 'demo@equator.ai' });
      setIsAuthenticated(true);
      setCurrentPageState('role-select');
    }
    setIsHydrated(true);
  }, []);

  // Save session whenever relevant state changes (after hydration)
  useEffect(() => {
    if (!isHydrated) return;
    if (isAuthenticated && user) {
      saveSession({ user, role, currentPage, theme });
    }
  }, [isHydrated, isAuthenticated, user, role, currentPage, theme]);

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
    setCurrentPageState('role-select');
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
      setCurrentPageState('onboarding');
    } else if (newRole === 'creator') {
      setCurrentPageState('onboarding');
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

  const completeOnboarding = useCallback((data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
    if (role === 'business') {
      setCurrentPageState('dashboard');
    } else {
      setCurrentPageState('creator-dashboard');
    }
  }, [role]);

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
        completeOnboarding,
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
