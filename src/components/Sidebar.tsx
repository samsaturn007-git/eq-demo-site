"use client";

import { useApp, Page } from "@/context/AppContext";
import {
  LayoutDashboard,
  Package,
  Users,
  Megaphone,
  MessageSquare,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  Briefcase,
  Gift,
  FileText,
  Wallet,
  User,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Command,
  Search,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ElementType;
  badge?: number;
  gradient?: string;
  description?: string;
  shortcut?: string;
}

const businessNavItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    gradient: "from-indigo-500 to-violet-500",
    description: "Overview & insights",
    shortcut: "D",
  },
  {
    id: "products",
    label: "My Products",
    icon: Package,
    gradient: "from-emerald-500 to-cyan-500",
    description: "Manage your catalog",
    shortcut: "P",
  },
  {
    id: "creators",
    label: "Creator Matches",
    icon: Users,
    gradient: "from-violet-500 to-pink-500",
    description: "AI-matched creators",
    shortcut: "C",
  },
  {
    id: "campaigns",
    label: "Active Campaigns",
    icon: Megaphone,
    gradient: "from-amber-500 to-orange-500",
    description: "Track your campaigns",
    shortcut: "M",
  },
  {
    id: "conversations",
    label: "Conversations",
    icon: MessageSquare,
    badge: 3,
    gradient: "from-cyan-500 to-blue-500",
    description: "Customer messages",
    shortcut: "V",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    gradient: "from-pink-500 to-rose-500",
    description: "Performance metrics",
    shortcut: "A",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    gradient: "from-slate-500 to-slate-600",
    description: "Account preferences",
    shortcut: "S",
  },
];

const creatorNavItems: NavItem[] = [
  {
    id: "creator-dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    gradient: "from-violet-500 to-purple-500",
    description: "Your overview",
    shortcut: "D",
  },
  {
    id: "creator-opportunities",
    label: "My Opportunities",
    icon: Gift,
    badge: 2,
    gradient: "from-pink-500 to-rose-500",
    description: "New brand matches",
    shortcut: "O",
  },
  {
    id: "creator-collaborations",
    label: "Active Collabs",
    icon: Briefcase,
    gradient: "from-emerald-500 to-teal-500",
    description: "Ongoing projects",
    shortcut: "C",
  },
  {
    id: "creator-briefs",
    label: "Content Briefs",
    icon: FileText,
    gradient: "from-amber-500 to-orange-500",
    description: "Content guidelines",
    shortcut: "B",
  },
  {
    id: "creator-earnings",
    label: "My Earnings",
    icon: Wallet,
    gradient: "from-green-500 to-emerald-500",
    description: "Track your income",
    shortcut: "E",
  },
  {
    id: "creator-profile",
    label: "My Profile",
    icon: User,
    gradient: "from-blue-500 to-indigo-500",
    description: "Edit your profile",
    shortcut: "P",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    gradient: "from-slate-500 to-slate-600",
    description: "Account preferences",
    shortcut: "S",
  },
];

// Tooltip component for collapsed sidebar
function Tooltip({ children, content, shortcut, show }: {
  children: React.ReactNode;
  content: string;
  shortcut?: string;
  show: boolean;
}) {
  if (!show) return <>{children}</>;

  return (
    <div className="relative group/tooltip">
      {children}
      <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50 pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200">
        <div className="bg-bg-elevated border border-border rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
          <p className="text-sm font-medium text-text-primary">{content}</p>
          {shortcut && (
            <p className="text-xs text-text-muted mt-0.5 flex items-center gap-1">
              <Command className="w-3 h-3" />
              <span>{shortcut}</span>
            </p>
          )}
        </div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-bg-elevated border-l border-b border-border rotate-45" />
      </div>
    </div>
  );
}

export function Sidebar() {
  const {
    currentPage,
    setCurrentPage,
    role,
    user,
    logout,
    sidebarCollapsed,
    toggleSidebar,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<Page | null>(null);
  const [mounted, setMounted] = useState(false);

  const navItems = role === "creator" ? creatorNavItems : businessNavItems;
  const isCreatorView = role === "creator";

  // Keyboard navigation
  const handleKeyboardNav = useCallback((e: KeyboardEvent) => {
    // Only trigger with Cmd/Ctrl key
    if (!(e.metaKey || e.ctrlKey)) return;

    const key = e.key.toUpperCase();
    const item = navItems.find(nav => nav.shortcut === key);

    if (item) {
      e.preventDefault();
      setCurrentPage(item.id);
    }
  }, [navItems, setCurrentPage]);

  useEffect(() => {
    setMounted(true);

    // Add keyboard listener
    window.addEventListener('keydown', handleKeyboardNav);
    return () => window.removeEventListener('keydown', handleKeyboardNav);
  }, [handleKeyboardNav]);

  const handleSwitchView = () => {
    if (isCreatorView) {
      setCurrentPage("dashboard");
    } else {
      setCurrentPage("creator-dashboard");
    }
  };

  const NavContent = () => (
    <>
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() =>
            setCurrentPage(isCreatorView ? "creator-dashboard" : "dashboard")
          }
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
            <Image
              src="/images/eq_image.jpeg"
              alt="Equator"
              width={44}
              height={44}
              className="relative rounded-xl object-cover shadow-lg group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <Image
                src="/images/eq_long_logo.jpeg"
                alt="Equator"
                width={100}
                height={28}
                className="object-contain transition-transform duration-300 group-hover:translate-x-0.5"
                priority
              />
              <span className="text-[10px] text-text-muted uppercase tracking-wider block mt-0.5">
                {isCreatorView ? "Creator Hub" : "Business Hub"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar" role="navigation" aria-label="Main navigation">
        {/* Quick search hint */}
        {!sidebarCollapsed && (
          <div className="px-4 py-2 mb-2">
            <button
              onClick={() => {
                // Trigger command palette if available
                const event = new KeyboardEvent('keydown', { key: 'k', metaKey: true });
                window.dispatchEvent(event);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary/50 border border-border text-text-muted hover:text-text-secondary hover:bg-bg-tertiary transition-all duration-200 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="text-xs flex-1 text-left">Quick search...</span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium bg-bg-secondary rounded border border-border">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>
          </div>
        )}

        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const isHovered = hoveredItem === item.id;

          const navButton = (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setMobileOpen(false);
              }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-300 relative group cursor-pointer
                focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary
                ${
                  isActive
                    ? "bg-gradient-to-r from-accent-primary/15 to-accent-secondary/10 text-text-primary shadow-lg shadow-accent-primary/10"
                    : "text-text-tertiary hover:bg-bg-secondary hover:text-text-primary"
                }
              `}
              style={{
                animationDelay: mounted ? `${index * 50}ms` : "0ms",
              }}
            >
              {/* Active Indicator Line */}
              <div
                className={`
                  absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full
                  bg-gradient-to-b ${item.gradient || "from-accent-primary to-accent-secondary"}
                  transition-all duration-300
                  ${isActive ? "h-8 opacity-100" : "h-0 opacity-0"}
                `}
              />

              {/* Icon Container */}
              <div
                className={`
                relative flex items-center justify-center w-9 h-9 rounded-lg
                transition-all duration-300
                ${
                  isActive
                    ? `bg-gradient-to-br ${item.gradient || "from-accent-primary to-accent-secondary"} shadow-lg`
                    : "bg-bg-tertiary group-hover:bg-bg-elevated"
                }
              `}
              >
                <Icon
                  className={`w-[18px] h-[18px] transition-transform duration-300 ${isActive || isHovered ? "scale-110" : ""} ${isActive ? "text-white" : ""}`}
                />

                {/* Hover Glow */}
                {(isActive || isHovered) && (
                  <div
                    className={`absolute inset-0 rounded-lg bg-gradient-to-br ${item.gradient || "from-accent-primary to-accent-secondary"} opacity-20 blur-md`}
                  />
                )}
              </div>

              {!sidebarCollapsed && (
                <>
                  <div className="flex-1 text-left">
                    <span
                      className={`block text-sm font-medium transition-all duration-300 ${isActive ? "translate-x-0.5" : ""}`}
                    >
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block text-[10px] text-text-muted mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.description}
                      </span>
                    )}
                  </div>

                  {/* Badge or Keyboard Shortcut */}
                  {item.badge ? (
                    <span
                      className={`
                      px-2.5 py-1 text-xs font-semibold rounded-full
                      ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-red-500/20 text-red-400 border border-red-500/30 animate-soft-pulse"
                      }
                    `}
                    >
                      {item.badge}
                    </span>
                  ) : (
                    <kbd className="hidden sm:inline-flex opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium text-text-muted bg-bg-tertiary rounded border border-border">
                      <Command className="w-2.5 h-2.5" />{item.shortcut}
                    </kbd>
                  )}
                </>
              )}

              {/* Collapsed Badge */}
              {sidebarCollapsed && item.badge && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-[10px] font-bold bg-red-500 text-white rounded-full shadow-lg animate-notification-glow">
                  {item.badge}
                </span>
              )}
            </button>
          );

          // Wrap with tooltip when sidebar is collapsed
          if (sidebarCollapsed) {
            return (
              <Tooltip
                key={item.id}
                content={item.label}
                shortcut={item.shortcut}
                show={true}
              >
                {navButton}
              </Tooltip>
            );
          }

          return navButton;
        })}
      </nav>

      {/* View Switcher */}
      <div className="px-3 pb-2">
        <button
          onClick={handleSwitchView}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-tertiary hover:bg-bg-secondary hover:text-text-primary transition-all duration-300 group"
        >
          <div className="w-9 h-9 rounded-lg bg-bg-tertiary flex items-center justify-center group-hover:bg-bg-elevated transition-colors">
            <ArrowLeftRight className="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-180" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-sm font-medium">
              {isCreatorView ? "Switch to Business" : "Switch to Creator"}
            </span>
          )}
        </button>
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-border space-y-1">
        {/* Help Button */}
        {sidebarCollapsed ? (
          <Tooltip content="Help & Support" show={true}>
            <button
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-text-tertiary hover:bg-bg-secondary hover:text-text-primary transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              aria-label="Help & Support"
            >
              <div className="w-9 h-9 rounded-lg bg-bg-tertiary flex items-center justify-center">
                <HelpCircle className="w-[18px] h-[18px]" />
              </div>
            </button>
          </Tooltip>
        ) : (
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-tertiary hover:bg-bg-secondary hover:text-text-primary transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary group"
            aria-label="Help & Support"
          >
            <div className="w-9 h-9 rounded-lg bg-bg-tertiary flex items-center justify-center group-hover:bg-bg-elevated transition-colors">
              <HelpCircle className="w-[18px] h-[18px]" />
            </div>
            <span className="text-sm font-medium">Help & Support</span>
            <kbd className="ml-auto hidden sm:inline-flex opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium text-text-muted bg-bg-tertiary rounded border border-border">
              ?
            </kbd>
          </button>
        )}

        {/* User Profile */}
        <div
          className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-bg-secondary/50 hover:bg-bg-secondary transition-colors cursor-pointer group ${sidebarCollapsed ? "justify-center" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => setCurrentPage("settings")}
          onKeyDown={(e) => e.key === "Enter" && setCurrentPage("settings")}
          aria-label="User profile - Click to go to settings"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white font-semibold text-sm shadow-lg group-hover:scale-105 transition-transform">
              {user?.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2) || "DU"}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success border-2 border-bg-primary" title="Online" />
          </div>
          {!sidebarCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate group-hover:text-accent-primary transition-colors">
                  {user?.businessName || user?.name || "Demo User"}
                </p>
                <p className="text-xs text-text-muted truncate flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  {isCreatorView ? "Content Creator" : "Business Owner"}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                }}
                className="p-2 rounded-lg text-text-muted hover:bg-bg-tertiary hover:text-error transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Collapsed: show logout separately */}
        {sidebarCollapsed && (
          <Tooltip content="Sign out" show={true}>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center p-3 rounded-xl text-text-muted hover:bg-red-500/10 hover:text-error transition-all duration-300 cursor-pointer"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </Tooltip>
        )}
      </div>

      {/* Collapse Toggle (Desktop) */}
      {!mobileOpen && (
        <button
          onClick={toggleSidebar}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-bg-secondary border border-border items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-all duration-300 shadow-lg"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      )}
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl glass-strong text-text-primary shadow-lg hover:scale-105 transition-transform duration-300"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-md z-40 animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`
          lg:hidden fixed top-0 left-0 h-full w-72 bg-bg-primary border-r border-border z-50
          transform transition-transform duration-500 ease-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="h-full flex flex-col">
          <NavContent />
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col h-screen bg-bg-primary border-r border-border
          transition-all duration-500 ease-out relative
          ${sidebarCollapsed ? "w-[76px]" : "w-72"}
        `}
      >
        <NavContent />
      </aside>
    </>
  );
}
