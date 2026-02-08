"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { useApp, Page } from "@/context/AppContext";
import {
  Search,
  LayoutDashboard,
  Package,
  Users,
  Megaphone,
  MessageSquare,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Sparkles,
  FileText,
  TrendingUp,
  ArrowRight,
  Command,
  User,
  LogOut,
} from "lucide-react";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ElementType;
  action: () => void;
  category: "navigation" | "actions" | "theme";
  keywords?: string[];
}

export function CommandPalette() {
  const { setCurrentPage, theme, toggleTheme, role, logout, user } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commands: CommandItem[] = useMemo(() => [
    // Navigation
    {
      id: "dashboard",
      label: "Dashboard",
      description: "View your main dashboard",
      icon: LayoutDashboard,
      action: () => setCurrentPage(role === "creator" ? "creator-dashboard" : "dashboard"),
      category: "navigation",
      keywords: ["home", "overview"],
    },
    {
      id: "products",
      label: "Products",
      description: "Manage your products",
      icon: Package,
      action: () => setCurrentPage("products"),
      category: "navigation",
      keywords: ["items", "catalog"],
    },
    {
      id: "creators",
      label: "Creator Matches",
      description: "Find and manage creator partnerships",
      icon: Users,
      action: () => setCurrentPage("creators"),
      category: "navigation",
      keywords: ["influencers", "partners", "matches"],
    },
    {
      id: "campaigns",
      label: "Campaigns",
      description: "View and manage campaigns",
      icon: Megaphone,
      action: () => setCurrentPage("campaigns"),
      category: "navigation",
      keywords: ["marketing", "promotions"],
    },
    {
      id: "conversations",
      label: "Conversations",
      description: "View all conversations",
      icon: MessageSquare,
      action: () => setCurrentPage("conversations"),
      category: "navigation",
      keywords: ["messages", "chat", "inbox"],
    },
    {
      id: "analytics",
      label: "Analytics",
      description: "View performance analytics",
      icon: BarChart3,
      action: () => setCurrentPage("analytics"),
      category: "navigation",
      keywords: ["stats", "reports", "metrics"],
    },
    {
      id: "settings",
      label: "Settings",
      description: "Manage account settings",
      icon: Settings,
      action: () => setCurrentPage("settings"),
      category: "navigation",
      keywords: ["preferences", "account", "profile"],
    },
    // Actions
    {
      id: "toggle-theme",
      label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
      description: "Toggle between light and dark theme",
      icon: theme === "dark" ? Sun : Moon,
      action: () => toggleTheme(),
      category: "theme",
      keywords: ["theme", "dark", "light", "mode"],
    },
    {
      id: "logout",
      label: "Logout",
      description: "Sign out of your account",
      icon: LogOut,
      action: () => logout(),
      category: "actions",
      keywords: ["sign out", "exit"],
    },
  ], [role, theme, setCurrentPage, toggleTheme, logout]);

  const filteredCommands = useMemo(() => {
    if (!query) return commands;
    const lowerQuery = query.toLowerCase();
    return commands.filter((cmd) => {
      const matchLabel = cmd.label.toLowerCase().includes(lowerQuery);
      const matchDescription = cmd.description?.toLowerCase().includes(lowerQuery);
      const matchKeywords = cmd.keywords?.some((k) => k.includes(lowerQuery));
      return matchLabel || matchDescription || matchKeywords;
    });
  }, [commands, query]);

  // Open on Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          );
          break;
        case "Enter":
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action();
            setIsOpen(false);
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands]);

  // Scroll selected item into view
  useEffect(() => {
    if (!listRef.current) return;
    const selected = listRef.current.children[selectedIndex] as HTMLElement;
    if (selected) {
      selected.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const groupedCommands = {
    navigation: filteredCommands.filter((c) => c.category === "navigation"),
    actions: filteredCommands.filter((c) => c.category === "actions"),
    theme: filteredCommands.filter((c) => c.category === "theme"),
  };

  let globalIndex = 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
        <div
          className="w-full max-w-xl bg-bg-secondary border border-border rounded-2xl shadow-2xl overflow-hidden animate-scale-in pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
            <Search className="w-5 h-5 text-text-muted" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Search commands..."
              className="flex-1 bg-transparent text-text-primary placeholder-text-muted focus:outline-none text-base"
            />
            <kbd className="px-2 py-1 rounded bg-bg-tertiary border border-border text-xs text-text-muted">
              ESC
            </kbd>
          </div>

          {/* Commands List */}
          <div ref={listRef} className="max-h-80 overflow-y-auto p-2">
            {filteredCommands.length === 0 ? (
              <div className="py-8 text-center text-text-muted">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No commands found</p>
              </div>
            ) : (
              <>
                {groupedCommands.navigation.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                      Navigation
                    </div>
                    {groupedCommands.navigation.map((cmd) => {
                      const idx = globalIndex++;
                      return (
                        <button
                          key={cmd.id}
                          onClick={() => {
                            cmd.action();
                            setIsOpen(false);
                          }}
                          className={`
                            w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors
                            ${selectedIndex === idx ? "bg-accent-primary/10 text-text-primary" : "text-text-secondary hover:bg-bg-tertiary"}
                          `}
                        >
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${selectedIndex === idx ? "bg-accent-primary/20" : "bg-bg-tertiary"}`}>
                            <cmd.icon className={`w-4 h-4 ${selectedIndex === idx ? "text-accent-primary" : "text-text-muted"}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{cmd.label}</div>
                            {cmd.description && (
                              <div className="text-xs text-text-muted">{cmd.description}</div>
                            )}
                          </div>
                          {selectedIndex === idx && (
                            <ArrowRight className="w-4 h-4 text-accent-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {groupedCommands.theme.length > 0 && (
                  <div className="mb-2">
                    <div className="px-3 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                      Theme
                    </div>
                    {groupedCommands.theme.map((cmd) => {
                      const idx = globalIndex++;
                      return (
                        <button
                          key={cmd.id}
                          onClick={() => {
                            cmd.action();
                            setIsOpen(false);
                          }}
                          className={`
                            w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors
                            ${selectedIndex === idx ? "bg-accent-primary/10 text-text-primary" : "text-text-secondary hover:bg-bg-tertiary"}
                          `}
                        >
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${selectedIndex === idx ? "bg-accent-primary/20" : "bg-bg-tertiary"}`}>
                            <cmd.icon className={`w-4 h-4 ${selectedIndex === idx ? "text-accent-primary" : "text-text-muted"}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{cmd.label}</div>
                            {cmd.description && (
                              <div className="text-xs text-text-muted">{cmd.description}</div>
                            )}
                          </div>
                          {selectedIndex === idx && (
                            <ArrowRight className="w-4 h-4 text-accent-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {groupedCommands.actions.length > 0 && (
                  <div>
                    <div className="px-3 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                      Actions
                    </div>
                    {groupedCommands.actions.map((cmd) => {
                      const idx = globalIndex++;
                      return (
                        <button
                          key={cmd.id}
                          onClick={() => {
                            cmd.action();
                            setIsOpen(false);
                          }}
                          className={`
                            w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors
                            ${selectedIndex === idx ? "bg-accent-primary/10 text-text-primary" : "text-text-secondary hover:bg-bg-tertiary"}
                          `}
                        >
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${selectedIndex === idx ? "bg-accent-primary/20" : "bg-bg-tertiary"}`}>
                            <cmd.icon className={`w-4 h-4 ${selectedIndex === idx ? "text-accent-primary" : "text-text-muted"}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">{cmd.label}</div>
                            {cmd.description && (
                              <div className="text-xs text-text-muted">{cmd.description}</div>
                            )}
                          </div>
                          {selectedIndex === idx && (
                            <ArrowRight className="w-4 h-4 text-accent-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-bg-tertiary/50">
            <div className="flex items-center gap-4 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-bg-tertiary border border-border">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-bg-tertiary border border-border">↵</kbd>
                Select
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-text-muted">Powered by</span>
              <Image
                src="/images/eq_long_logo.jpeg"
                alt="Equator"
                width={55}
                height={16}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
