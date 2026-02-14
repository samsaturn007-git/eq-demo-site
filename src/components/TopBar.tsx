"use client";

import { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { renderNotificationIcon } from "@/lib/domain-icons";
import {
  Search,
  Bell,
  Command,
  X,
  Sparkles,
  Check,
  CheckCheck,
  Sun,
  Moon,
  TrendingUp,
} from "@/lib/icons";

export function TopBar() {
  const { notifications, markNotificationRead, markAllNotificationsRead, theme, toggleTheme, setCurrentPage } =
    useApp();

  const headerBgClass = theme === 'light' ? 'bg-white' : 'bg-bg-primary';
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.getElementById("topbar-search");
        searchInput?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className={`h-16 ${headerBgClass} backdrop-blur-xl border-b border-border px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30`}>
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div
          className={`relative group transition-all duration-300 ${searchFocused ? "scale-[1.02]" : ""}`}
        >
          {/* Search Glow */}
          <div
            className={`absolute -inset-1 rounded-xl bg-gradient-to-r from-accent-primary/20 via-accent-secondary/20 to-accent-primary/20 opacity-0 blur-lg transition-opacity duration-300 ${searchFocused ? "opacity-100" : ""}`}
          />

          <div className="relative flex items-center">
            <Search
              className={`absolute left-4 w-4 h-4 transition-colors duration-300 ${searchFocused ? "text-accent-primary" : "text-text-muted"}`}
            />
            <input
              id="topbar-search"
              type="text"
              placeholder="Search products, creators, campaigns..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full pl-11 pr-24 py-2.5 bg-bg-secondary border border-border rounded-xl text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-primary/50 focus:bg-bg-tertiary transition-all duration-300"
            />

            {/* Keyboard Shortcut Hint */}
            <div
              className={`absolute right-3 flex items-center gap-1.5 transition-opacity duration-300 ${searchQuery ? "opacity-0" : "opacity-100"}`}
            >
              <kbd className="px-2 py-1 rounded-md bg-bg-tertiary border border-border text-[10px] font-medium text-text-muted flex items-center gap-1">
                <Command className="w-3 h-3" />K
              </kbd>
            </div>

            {/* Clear Button */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3 ml-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl text-text-muted hover:bg-bg-secondary hover:text-text-primary transition-all duration-300"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        {/* AI Insights */}
        <button
          onClick={() => setCurrentPage("analytics")}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-br from-accent-primary/10 via-accent-secondary/10 to-accent-primary/5 border border-accent-primary/20 hover:border-accent-primary/40 transition-all duration-300 cursor-pointer group relative"
        >
          <div className="relative">
            <Sparkles className="w-4 h-4 text-accent-primary group-hover:scale-110 transition-transform animate-gentle-bounce" />
          </div>
          <span className="text-xs font-medium text-accent-primary">
            AI Insights
          </span>
          <span className="flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-accent-primary text-white rounded-full animate-soft-pulse">
            3
          </span>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`
              relative p-2.5 rounded-xl transition-all duration-300
              ${
                showNotifications
                  ? "bg-accent-primary/10 text-accent-primary"
                  : "text-text-muted hover:bg-bg-secondary hover:text-text-primary"
              }
            `}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-notification-glow">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-3 w-96 glass-card rounded-2xl shadow-2xl overflow-hidden animate-scale-in origin-top-right border border-border">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-bg-secondary/50">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-text-primary">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-accent-primary/20 text-accent-primary">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="flex items-center gap-1.5 text-xs font-medium text-accent-primary hover:text-accent-secondary transition-colors"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                )}
              </div>

              {/* Notifications List */}
              <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                {notifications.length === 0 ? (
                  <div className="px-5 py-10 text-center">
                    <Bell className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-50" />
                    <p className="text-sm text-text-muted">
                      No notifications yet
                    </p>
                  </div>
                ) : (
                  notifications.map((notification, index) => (
                    <div
                      key={notification.id}
                      onClick={() => markNotificationRead(notification.id)}
                      className={`
                        relative px-5 py-4 cursor-pointer
                        transition-all duration-300 hover:bg-bg-secondary/80
                        ${!notification.read ? "bg-accent-primary/5" : ""}
                        ${index !== notifications.length - 1 ? "border-b border-border" : ""}
                      `}
                    >
                      {/* Unread Indicator */}
                      {!notification.read && (
                        <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-accent-primary to-accent-secondary" />
                      )}

                      <div className="flex items-start gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${!notification.read ? "bg-accent-primary/10" : "bg-bg-tertiary"}`}
                        >
                          {renderNotificationIcon(notification.icon, "w-5 h-5 text-text-secondary")}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm leading-relaxed ${!notification.read ? "text-text-primary font-medium" : "text-text-secondary"}`}
                          >
                            {notification.message}
                          </p>
                          <p className="text-xs text-text-muted mt-1.5">
                            {notification.timestamp}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-accent-primary shrink-0 mt-2" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="px-5 py-3 border-t border-border bg-bg-secondary/50">
                  <button className="w-full text-center text-sm font-medium text-accent-primary hover:text-accent-secondary transition-colors">
                    View all notifications
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
