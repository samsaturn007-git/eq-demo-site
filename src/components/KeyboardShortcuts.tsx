"use client";

import { useEffect, useState } from "react";
import { X, Command, Search, Bell, Sun, Moon, Home, Package, Users, BarChart3, MessageSquare, Settings } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface ShortcutGroup {
  title: string;
  shortcuts: {
    keys: string[];
    description: string;
    icon?: React.ReactNode;
  }[];
}

const shortcutGroups: ShortcutGroup[] = [
  {
    title: "Navigation",
    shortcuts: [
      { keys: ["⌘", "K"], description: "Open search", icon: <Search className="w-4 h-4" /> },
      { keys: ["G", "D"], description: "Go to Dashboard", icon: <Home className="w-4 h-4" /> },
      { keys: ["G", "P"], description: "Go to Products", icon: <Package className="w-4 h-4" /> },
      { keys: ["G", "C"], description: "Go to Creators", icon: <Users className="w-4 h-4" /> },
      { keys: ["G", "A"], description: "Go to Analytics", icon: <BarChart3 className="w-4 h-4" /> },
      { keys: ["G", "M"], description: "Go to Messages", icon: <MessageSquare className="w-4 h-4" /> },
      { keys: ["G", "S"], description: "Go to Settings", icon: <Settings className="w-4 h-4" /> },
    ],
  },
  {
    title: "Actions",
    shortcuts: [
      { keys: ["⌘", "N"], description: "New product / campaign" },
      { keys: ["⌘", "⇧", "T"], description: "Toggle theme" },
      { keys: ["N"], description: "Toggle notifications", icon: <Bell className="w-4 h-4" /> },
      { keys: ["Esc"], description: "Close modal / panel" },
    ],
  },
  {
    title: "Help",
    shortcuts: [
      { keys: ["?"], description: "Show keyboard shortcuts" },
    ],
  },
];

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme, setCurrentPage, role } = useApp();

  useEffect(() => {
    let gPressed = false;
    let gTimeout: NodeJS.Timeout;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Show shortcuts with ?
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      // Close with Escape
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }

      // Toggle theme with Cmd+Shift+T
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "t") {
        e.preventDefault();
        toggleTheme();
        return;
      }

      // G-prefixed navigation shortcuts
      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey) {
        gPressed = true;
        gTimeout = setTimeout(() => {
          gPressed = false;
        }, 500);
        return;
      }

      if (gPressed) {
        e.preventDefault();
        gPressed = false;
        clearTimeout(gTimeout);
        
        const isCreator = role === "creator";
        
        switch (e.key.toLowerCase()) {
          case "d":
            setCurrentPage(isCreator ? "creator-dashboard" : "dashboard");
            break;
          case "p":
            if (!isCreator) setCurrentPage("products");
            break;
          case "c":
            if (!isCreator) setCurrentPage("creators");
            break;
          case "a":
            setCurrentPage("analytics");
            break;
          case "m":
            setCurrentPage("conversations");
            break;
          case "s":
            setCurrentPage("settings");
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(gTimeout);
    };
  }, [toggleTheme, setCurrentPage, role]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl glass-card border border-border rounded-2xl shadow-2xl animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
              <Command className="w-5 h-5 text-accent-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary font-display">Keyboard Shortcuts</h2>
              <p className="text-sm text-text-muted">Navigate faster with keyboard</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
          <div className="space-y-6">
            {shortcutGroups.map((group, groupIdx) => (
              <div key={groupIdx}>
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                  {group.title}
                </h3>
                <div className="space-y-2">
                  {group.shortcuts.map((shortcut, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-bg-secondary transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {shortcut.icon && (
                          <span className="text-text-muted">{shortcut.icon}</span>
                        )}
                        <span className="text-sm text-text-secondary">{shortcut.description}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {shortcut.keys.map((key, keyIdx) => (
                          <kbd
                            key={keyIdx}
                            className="min-w-[28px] h-7 px-2 flex items-center justify-center rounded-md bg-bg-tertiary border border-border text-xs font-medium text-text-secondary"
                          >
                            {key}
                          </kbd>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-border bg-bg-secondary/50">
          <p className="text-xs text-text-muted text-center">
            Press <kbd className="px-1.5 py-0.5 rounded bg-bg-tertiary border border-border text-text-secondary">?</kbd> anytime to show shortcuts
          </p>
        </div>
      </div>
    </div>
  );
}
