'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Loader2,
  Trash2,
  Plus,
  MessageSquare,
  Clock,
  Sparkles,
  ChevronRight,
  PanelLeftClose,
  PanelLeft,
  TrendingUp,
  Users,
  ShoppingBag,
  ArrowUpRight,
  Megaphone,
  BarChart3,
  Search,
  DollarSign,
} from 'lucide-react';
import { useApp, type AIMessage } from '@/context/AppContext';
import { MessageBubble } from './MessageBubble';
import { AIThinking } from './AIThinking';
import { QuickActions } from './QuickActions';
import { VoiceInput } from './VoiceInput';
import { mockConversations, getAIResponse, type MockConversation } from '@/data/aiConversations';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// Category icons for conversation history
const categoryIcons: Record<string, React.ReactNode> = {
  campaigns: <Megaphone className="w-3.5 h-3.5" />,
  creators: <Users className="w-3.5 h-3.5" />,
  analytics: <BarChart3 className="w-3.5 h-3.5" />,
  products: <ShoppingBag className="w-3.5 h-3.5" />,
  messages: <MessageSquare className="w-3.5 h-3.5" />,
  insights: <Sparkles className="w-3.5 h-3.5" />,
};

// Compact stats for at-a-glance overview
const quickStats = [
  { icon: <Megaphone className="w-3.5 h-3.5" />, label: 'Campaigns', value: '12', detail: '3 new this week', color: 'text-pink-500', bgColor: 'bg-pink-500/10' },
  { icon: <Users className="w-3.5 h-3.5" />, label: 'Influencers', value: '48', detail: '6 pending outreach', color: 'text-violet-500', bgColor: 'bg-violet-500/10' },
  { icon: <TrendingUp className="w-3.5 h-3.5" />, label: 'Reviews', value: '4.6★', detail: '24 new this month', color: 'text-amber-500', bgColor: 'bg-amber-500/10' },
  { icon: <DollarSign className="w-3.5 h-3.5" />, label: 'Revenue', value: '$45k', detail: '↑ 12% MoM', color: 'text-emerald-500', bgColor: 'bg-emerald-500/10' },
];

// Activity feed items
const activityFeed = [
  { icon: <Megaphone className="w-3 h-3" />, text: 'Summer Promo campaign went live', time: '2h ago', color: 'text-pink-500', bg: 'bg-pink-500/10' },
  { icon: <Users className="w-3 h-3" />, text: '@techsarah accepted collaboration', time: '5h ago', color: 'text-violet-500', bg: 'bg-violet-500/10' },
  { icon: <BarChart3 className="w-3 h-3" />, text: 'Weekly analytics report ready', time: '1d ago', color: 'text-blue-500', bg: 'bg-blue-500/10' },
];

// Suggested prompts that show as chips
const suggestedPrompts = [
  'How are my campaigns doing?',
  'Find new creators',
  'Draft outreach email',
  'Show analytics',
];

// All prompts for rotation in input placeholder
const placeholderPrompts = [
  'Ask Equator anything...',
  'How are my campaigns performing?',
  'Find new creators for my brand',
  'Show me a sales report',
];

export function AIChat() {
  const {
    user,
    aiConversation,
    addAIMessage,
    clearAIConversation,
    isAITyping,
    setIsAITyping,
    isVoiceEnabled,
  } = useApp();

  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [aiConversation, isAITyping, scrollToBottom]);

  // Rotate placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder(prev => (prev + 1) % placeholderPrompts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = useCallback(
    async (query: string) => {
      if (!query.trim() || isAITyping) return;

      const userMessage: AIMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: query,
        timestamp: new Date(),
      };

      addAIMessage(userMessage);
      setInput('');
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
      setIsAITyping(true);

      // Simulate AI response with realistic delay
      await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 1500));

      const response = getAIResponse(query);

      const assistantMessage: AIMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        confidence: Math.floor(Math.random() * 12) + 85,
      };

      setIsAITyping(false);
      addAIMessage(assistantMessage);
    },
    [isAITyping, addAIMessage, setIsAITyping]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const handleVoiceTranscript = useCallback(
    (text: string) => {
      handleSend(text);
    },
    [handleSend]
  );

  const loadConversation = (conv: MockConversation) => {
    clearAIConversation();
    conv.messages.forEach((msg) => addAIMessage(msg));
    setShowHistory(false);
  };

  const firstName = user?.name?.split(' ')[0] || 'Alex';

  return (
    <div className="flex h-full">
      {/* Conversation History Sidebar */}
      <div
        data-light-sidebar=""
        className={`
          ${showHistory ? 'w-80' : 'w-0'}
          transition-all duration-300 ease-in-out overflow-hidden border-r border-border bg-bg-secondary flex-shrink-0
        `}
      >
        <div className="w-80 h-full flex flex-col">
          {/* History Header */}
          <div className="p-4 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-accent-primary" />
              </div>
              <h3 className="text-sm font-semibold text-text-primary font-display">Conversations</h3>
            </div>
            <button
              onClick={() => setShowHistory(false)}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

          {/* New Chat */}
          <div className="p-3">
            <button
              onClick={() => { clearAIConversation(); setShowHistory(false); }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-all duration-200 text-sm font-medium group"
            >
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
              New conversation
            </button>
          </div>

          {/* Search placeholder */}
          <div className="px-3 pb-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary border border-border/30">
              <Search className="w-3.5 h-3.5 text-text-muted" />
              <span className="text-xs text-text-muted">Search conversations...</span>
            </div>
          </div>

          {/* Demo Conversations */}
          <div className="flex-1 overflow-y-auto px-3 pb-3">
            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold px-2 mb-2 mt-2">
              Demo Conversations
            </p>
            <div className="space-y-1">
              {mockConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => loadConversation(conv)}
                  className="w-full text-left p-3 rounded-xl hover:bg-bg-tertiary transition-all duration-200 group border border-transparent hover:border-border/30"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-bg-tertiary flex items-center justify-center shrink-0 mt-0.5 text-text-muted group-hover:text-accent-primary group-hover:bg-accent-primary/10 transition-colors">
                      {categoryIcons[conv.category || 'insights'] || <MessageSquare className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate group-hover:text-accent-primary transition-colors">
                        {conv.title}
                      </p>
                      <p className="text-[11px] text-text-muted truncate mt-0.5 leading-tight">
                        {conv.preview}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Clock className="w-3 h-3 text-text-muted/60" />
                        <span className="text-[10px] text-text-muted/60">{conv.timestamp}</span>
                        <span className="text-[10px] text-text-muted/40">·</span>
                        <span className="text-[10px] text-text-muted/60">{conv.messages.length} msgs</span>
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 mt-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
          {aiConversation.length === 0 ? (
            /* Empty State — Compact dashboard, no scroll needed */
            <div className="flex flex-col justify-center h-full max-w-3xl mx-auto w-full py-4 sm:py-6">
              {/* Greeting — compact */}
              <div className="text-center mb-5 animate-fade-up" style={{ animationDuration: '0.5s' }}>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-accent-primary" />
                  <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-display tracking-tight">
                    {getGreeting()}, {firstName}
                  </h2>
                </div>
                <p className="text-text-muted text-xs sm:text-sm">
                  Here&apos;s your brand overview. Ask me anything to dive deeper.
                </p>
              </div>

              {/* Stats row — compact cards */}
              <div
                className="grid grid-cols-4 gap-2.5 mb-5 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.05s', animationFillMode: 'both' }}
              >
                {quickStats.map((stat, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(`Tell me about my ${stat.label.toLowerCase()}`)}
                    className="group flex flex-col p-3 rounded-xl bg-bg-secondary border border-border hover:border-border-light hover:bg-bg-tertiary transition-all duration-200 text-left"
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className={`w-5 h-5 rounded-md ${stat.bgColor} flex items-center justify-center ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <span className="text-[10px] text-text-muted uppercase tracking-wider font-medium">{stat.label}</span>
                    </div>
                    <p className="text-lg font-bold font-display text-text-primary leading-none">{stat.value}</p>
                    <p className="text-[10px] text-text-muted mt-1 leading-tight">{stat.detail}</p>
                  </button>
                ))}
              </div>

              {/* Two-column: Activity Feed + Quick Actions */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.1s', animationFillMode: 'both' }}
              >
                {/* Activity Feed */}
                <div className="rounded-xl bg-bg-secondary border border-border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2.5">Recent Activity</p>
                  <div className="space-y-2">
                    {activityFeed.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded-md ${item.bg} flex items-center justify-center ${item.color} shrink-0`}>
                          {item.icon}
                        </div>
                        <p className="text-xs text-text-secondary flex-1 truncate">{item.text}</p>
                        <span className="text-[10px] text-text-muted shrink-0">{item.time}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowHistory(true)}
                    className="mt-2.5 flex items-center gap-1 text-[10px] text-text-muted hover:text-accent-primary transition-colors"
                  >
                    <span>View all conversations</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Quick Actions — compact grid */}
                <div className="rounded-xl bg-bg-secondary border border-border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2.5">Quick Actions</p>
                  <QuickActions onAction={handleSend} />
                </div>
              </div>

              {/* Suggested prompts — inline chips */}
              <div
                className="flex flex-wrap items-center justify-center gap-2 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.15s', animationFillMode: 'both' }}
              >
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="px-3 py-1.5 rounded-lg text-xs text-text-secondary bg-bg-secondary border border-border hover:border-accent-primary/30 hover:bg-accent-primary/5 hover:text-accent-primary transition-all duration-200 whitespace-nowrap"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Conversation */
            <div className="max-w-3xl mx-auto w-full space-y-6">
              {aiConversation.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isAITyping && <AIThinking />}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area — Refined design inspired by reference images */}
        <div data-chat-bar="" className="border-t border-border bg-bg-primary px-4 sm:px-6 py-4">
          {/* Action bar above input */}
          <div className="flex items-center justify-between mb-3 max-w-3xl mx-auto">
            <div className="flex items-center gap-2">
              {/* History toggle */}
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors p-1.5 rounded-lg hover:bg-bg-secondary"
                title="Conversation history"
              >
                <PanelLeft className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </button>
            </div>

            {/* Clear chat button */}
            {aiConversation.length > 0 && (
              <button
                onClick={clearAIConversation}
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-500/5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-end gap-2.5 max-w-3xl mx-auto">
            {/* Attachment button */}
            <button
              type="button"
              className="p-3 rounded-2xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target shrink-0"
              aria-label="Attach file"
            >
              <Plus className="w-5 h-5" />
            </button>

            {/* Text Input */}
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholderPrompts[currentPlaceholder]}
                rows={1}
                className="w-full px-4 py-3 rounded-2xl bg-bg-secondary border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent-primary/40 focus:ring-2 focus:ring-accent-primary/10 focus:bg-bg-primary transition-all duration-200 resize-none leading-relaxed pr-12"
                disabled={isAITyping}
                data-testid="ai-input"
              />
              {/* Mic icon inside input */}
              {isVoiceEnabled && (
                <div className="absolute right-3 bottom-2.5">
                  <VoiceInput onTranscript={handleVoiceTranscript} />
                </div>
              )}
            </div>

            {/* Send Button */}
            <button
              type="submit"
              disabled={!input.trim() || isAITyping}
              className="p-3 rounded-2xl bg-accent-primary text-white hover:bg-accent-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-accent-primary/20 hover:scale-105 active:scale-95 touch-target shrink-0"
              aria-label="Send message"
            >
              {isAITyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <ArrowUpRight className="w-5 h-5" />
              )}
            </button>
          </form>

          <p className="text-center text-[10px] text-text-muted/50 mt-2.5 select-none">
            Equator AI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
