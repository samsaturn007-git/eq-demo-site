'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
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
  Paperclip,
  X,
} from "@/lib/icons";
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

type ConversationCategory = NonNullable<MockConversation['category']>;
type HistoryCategory = 'all' | ConversationCategory;

// Category icons for conversation history
const categoryIcons: Record<ConversationCategory, React.ReactNode> = {
  campaigns: <Megaphone className="w-3.5 h-3.5" />,
  creators: <Users className="w-3.5 h-3.5" />,
  analytics: <BarChart3 className="w-3.5 h-3.5" />,
  products: <ShoppingBag className="w-3.5 h-3.5" />,
  messages: <MessageSquare className="w-3.5 h-3.5" />,
  insights: <Sparkles className="w-3.5 h-3.5" />,
};

const historyCategories: Array<{ id: HistoryCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'creators', label: 'Creators' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'messages', label: 'Messages' },
  { id: 'insights', label: 'Insights' },
];

// Compact stats for at-a-glance overview
const quickStats = [
  { icon: <Megaphone className="w-3.5 h-3.5" />, label: 'Campaigns', value: '12', detail: '3 new this week', color: 'text-pink-500', bgColor: 'bg-pink-500/10' },
  { icon: <Users className="w-3.5 h-3.5" />, label: 'Influencers', value: '48', detail: '6 pending outreach', color: 'text-violet-500', bgColor: 'bg-violet-500/10' },
  { icon: <TrendingUp className="w-3.5 h-3.5" />, label: 'Reviews', value: '4.6', detail: '24 new this month', color: 'text-amber-500', bgColor: 'bg-amber-500/10' },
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
  'Give me my daily briefing',
  'What is my revenue forecast?',
  'What is my profit margin?',
  'Who are my top customers?',
  'Which platform gives me best ROI?',
  'What products should I bundle?',
];

// All prompts for rotation in input placeholder
const placeholderPrompts = [
  'Ask Equator anything...',
  'What is my revenue forecast for next quarter?',
  'What is my profit margin this month?',
  'Which customers are likely to churn?',
  'What products should I bundle together?',
  'Show me customer sentiment analysis',
];

const followUpPrompts = [
  'Give me the next best action',
  'Show me the financial impact',
  'How does this compare to competitors?',
  'Explain this like I am a beginner',
];

const launchSuggestionVariants = [
  'Start with your daily briefing, check revenue forecast, and review profit margins.',
  'See which customers are at risk, get product bundle ideas, and review platform ROI.',
  'Check trending products, forecast next quarter, and review customer sentiment.',
];

const maxInputLength = 1200;

function normalizeConversationText(conversation: MockConversation) {
  return `${conversation.title} ${conversation.preview} ${conversation.messages.map((message) => message.content).join(' ')}`.toLowerCase();
}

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
  const [historySearch, setHistorySearch] = useState('');
  const [historyCategory, setHistoryCategory] = useState<HistoryCategory>('all');
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [recentPrompts, setRecentPrompts] = useState<string[]>([]);
  const [launchGreetingIndex, setLaunchGreetingIndex] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastMessageCountRef = useRef(0);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  // Only auto-scroll when user sends a message, not when AI responds
  useEffect(() => {
    const currentMessageCount = aiConversation.length;
    const previousMessageCount = lastMessageCountRef.current;

    // First render or new conversation loaded
    if (previousMessageCount === 0 && currentMessageCount > 0) {
      scrollToBottom('auto');
      lastMessageCountRef.current = currentMessageCount;
      return;
    }

    // New message added
    if (currentMessageCount > previousMessageCount) {
      const lastMessage = aiConversation[aiConversation.length - 1];

      // Only auto-scroll if it's a user message (user just sent something)
      if (lastMessage && lastMessage.role === 'user') {
        scrollToBottom('smooth');
      }
      // For AI messages, don't auto-scroll - let user read from top
    }

    lastMessageCountRef.current = currentMessageCount;
  }, [aiConversation, scrollToBottom]);

  // Rotate placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholderPrompts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 170)}px`;
    }
  }, [input]);

  useEffect(() => {
    setLaunchGreetingIndex(Math.floor(Math.random() * launchSuggestionVariants.length));
  }, []);

  const filteredConversations = useMemo(() => {
    const searchTerm = historySearch.trim().toLowerCase();

    return mockConversations.filter((conversation) => {
      const matchesCategory = historyCategory === 'all' || conversation.category === historyCategory;
      if (!matchesCategory) return false;

      if (!searchTerm) return true;
      return normalizeConversationText(conversation).includes(searchTerm);
    });
  }, [historyCategory, historySearch]);

  const focusComposer = useCallback(() => {
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  const startNewConversation = useCallback(() => {
    clearAIConversation();
    setInput('');
    setAttachedFileName(null);
    setShowHistory(false);
    setHistorySearch('');
    setHistoryCategory('all');
    setActiveConversationId(null);
    focusComposer();
  }, [clearAIConversation, focusComposer]);

  const handleSend = useCallback(
    async (query: string) => {
      if (!query.trim() || isAITyping) return;

      const cleanQuery = query.trim();
      const userMessage: AIMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: cleanQuery,
        timestamp: new Date(),
      };

      addAIMessage(userMessage);
      setInput('');
      setAttachedFileName(null);
      setRecentPrompts((prev) => {
        const withoutDuplicate = prev.filter((prompt) => prompt.toLowerCase() !== cleanQuery.toLowerCase());
        return [cleanQuery, ...withoutDuplicate].slice(0, 4);
      });

      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }

      setIsAITyping(true);

      // Simulate AI response with realistic delay
      await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 1500));

      const response = getAIResponse(cleanQuery);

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

  const buildComposerPayload = useCallback(() => {
    const trimmedInput = input.trim();

    if (!trimmedInput && !attachedFileName) return '';

    if (attachedFileName && !trimmedInput) {
      return `Please analyze the attached file and suggest next steps.\n\nAttached file: ${attachedFileName}`;
    }

    if (attachedFileName) {
      return `${trimmedInput}\n\nAttached file: ${attachedFileName}`;
    }

    return trimmedInput;
  }, [attachedFileName, input]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = buildComposerPayload();
    void handleSend(payload);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      const payload = buildComposerPayload();
      void handleSend(payload);
    }
  };

  const handleVoiceTranscript = useCallback(
    (text: string) => {
      void handleSend(text);
    },
    [handleSend]
  );

  const loadConversation = useCallback((conversation: MockConversation) => {
    clearAIConversation();
    conversation.messages.forEach((message) => addAIMessage(message));
    setActiveConversationId(conversation.id);
    setShowHistory(false);
    setHistorySearch('');
    setHistoryCategory('all');
    setAttachedFileName(null);
  }, [addAIMessage, clearAIConversation]);

  // Global keyboard shortcuts for quick compose/history control
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        focusComposer();
      }

      if (event.key === 'Escape' && showHistory) {
        setShowHistory(false);
        focusComposer();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [focusComposer, showHistory]);

  // Bridge events from AI mode shell (sidebar/header)
  useEffect(() => {
    const onNewChat = () => startNewConversation();

    const onToggleHistory = () => {
      setShowHistory((prev) => !prev);
    };

    const onFocusInput = () => {
      focusComposer();
    };

    const onSendPrompt = (event: Event) => {
      const customEvent = event as CustomEvent<{ query?: string }>;
      const query = customEvent.detail?.query;
      if (!query) return;

      setShowHistory(false);
      void handleSend(query);
    };

    const onLoadConversation = (event: Event) => {
      const customEvent = event as CustomEvent<{ conversationId?: string }>;
      const conversationId = customEvent.detail?.conversationId;
      if (!conversationId) return;

      const conversation = mockConversations.find((item) => item.id === conversationId);
      if (conversation) {
        loadConversation(conversation);
      }
    };

    window.addEventListener('eq:ai:new-chat', onNewChat);
    window.addEventListener('eq:ai:toggle-history', onToggleHistory);
    window.addEventListener('eq:ai:focus-input', onFocusInput);
    window.addEventListener('eq:ai:send-prompt', onSendPrompt);
    window.addEventListener('eq:ai:load-conversation', onLoadConversation);

    return () => {
      window.removeEventListener('eq:ai:new-chat', onNewChat);
      window.removeEventListener('eq:ai:toggle-history', onToggleHistory);
      window.removeEventListener('eq:ai:focus-input', onFocusInput);
      window.removeEventListener('eq:ai:send-prompt', onSendPrompt);
      window.removeEventListener('eq:ai:load-conversation', onLoadConversation);
    };
  }, [focusComposer, handleSend, loadConversation, startNewConversation]);

  const firstName = user?.name?.split(' ')[0] || 'Alex';
  const launchSuggestion = launchSuggestionVariants[launchGreetingIndex] || launchSuggestionVariants[0];

  const uniquePromptSuggestions = useMemo(() => {
    const merged = [...recentPrompts, ...suggestedPrompts];
    const seen = new Set<string>();

    return merged.filter((prompt) => {
      const normalized = prompt.toLowerCase();
      if (seen.has(normalized)) return false;
      seen.add(normalized);
      return true;
    }).slice(0, 6);
  }, [recentPrompts]);

  return (
    <div data-ai-mode-chat="" className="flex h-full">
      {/* Conversation History Sidebar */}
      <div
        data-light-sidebar=""
        className={[
          showHistory ? 'w-[320px] md:w-[360px]' : 'w-0',
          'transition-all duration-300 ease-in-out overflow-hidden border-r border-border bg-bg-secondary flex-shrink-0',
        ].join(' ')}
      >
        <div className="h-full flex flex-col">
          {/* History Header */}
          <div className="p-4 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary font-display">Conversations</h3>
                <p className="text-[10px] text-text-muted">{filteredConversations.length} results</p>
              </div>
            </div>

            <button
              onClick={() => setShowHistory(false)}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              aria-label="Close history"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

          {/* New Chat */}
          <div className="p-3 space-y-2.5">
            <button
              onClick={startNewConversation}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-all duration-200 text-sm font-medium group"
            >
              <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
              New conversation
            </button>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={historySearch}
                onChange={(event) => setHistorySearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-bg-tertiary border border-border/30 text-xs text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-primary/30"
              />
              {historySearch && (
                <button
                  onClick={() => setHistorySearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-text-muted hover:text-text-primary"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {historyCategories.map((category) => {
                const isActive = historyCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => setHistoryCategory(category.id)}
                    className={[
                      'px-2.5 py-1 rounded-md text-[10px] whitespace-nowrap border transition-all',
                      isActive
                        ? 'bg-accent-primary/10 border-accent-primary/20 text-accent-primary'
                        : 'bg-bg-tertiary border-border/30 text-text-muted hover:text-text-primary',
                    ].join(' ')}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo Conversations */}
          <div className="flex-1 overflow-y-auto px-3 pb-3">
            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold px-2 mb-2 mt-1">
              Conversation Library
            </p>

            {filteredConversations.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border/50 bg-bg-tertiary/40 p-4 text-center">
                <p className="text-xs text-text-secondary">No conversations matched your filters.</p>
                <button
                  onClick={() => {
                    setHistorySearch('');
                    setHistoryCategory('all');
                  }}
                  className="mt-2 text-[11px] text-accent-primary hover:text-accent-secondary transition-colors"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredConversations.map((conversation) => {
                  const isActive = activeConversationId === conversation.id;

                  return (
                    <button
                      key={conversation.id}
                      onClick={() => loadConversation(conversation)}
                      className={[
                        'w-full text-left p-3 rounded-xl transition-all duration-200 group border',
                        isActive
                          ? 'bg-accent-primary/5 border-accent-primary/20'
                          : 'hover:bg-bg-tertiary border-transparent hover:border-border/30',
                      ].join(' ')}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-bg-tertiary flex items-center justify-center shrink-0 mt-0.5 text-text-muted group-hover:text-accent-primary group-hover:bg-accent-primary/10 transition-colors">
                          {conversation.category ? categoryIcons[conversation.category] : <MessageSquare className="w-3.5 h-3.5" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-text-primary truncate group-hover:text-accent-primary transition-colors">
                            {conversation.title}
                          </p>
                          <p className="text-[11px] text-text-muted truncate mt-0.5 leading-tight">
                            {conversation.preview}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <Clock className="w-3 h-3 text-text-muted/60" />
                            <span className="text-[10px] text-text-muted/70">{conversation.timestamp}</span>
                            <span className="text-[10px] text-text-muted/40">·</span>
                            <span className="text-[10px] text-text-muted/70">{conversation.messages.length} msgs</span>
                          </div>
                        </div>

                        <ChevronRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 mt-1" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-6">
          {aiConversation.length === 0 ? (
            <div className="flex flex-col justify-center h-full max-w-4xl mx-auto w-full py-2 sm:py-4">
              <section
                className="mb-4 animate-fade-up"
                style={{ animationDuration: '0.5s' }}
              >
                <div className="text-center py-2 sm:py-4">
                  <h2 className="text-4xl sm:text-6xl font-bold text-text-primary font-display tracking-tight leading-tight">
                    {getGreeting()}, {firstName}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    {launchSuggestion}
                  </p>
                </div>
              </section>

              <div
                className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.05s', animationFillMode: 'both' }}
              >
                {quickStats.map((stat, index) => (
                  <button
                    key={index}
                    data-ai-launch-card=""
                    onClick={() => void handleSend(`Tell me about my ${stat.label.toLowerCase()}`)}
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

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.1s', animationFillMode: 'both' }}
              >
                <div className="rounded-xl bg-bg-secondary border border-border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2.5">Recent Activity</p>
                  <div className="space-y-2">
                    {activityFeed.map((item, index) => (
                      <div key={index} className="flex items-center gap-2.5">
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

                <div className="rounded-xl bg-bg-secondary border border-border p-3">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2.5">Quick Actions</p>
                  <QuickActions onAction={(query) => void handleSend(query)} />
                </div>
              </div>

              <div
                className="rounded-xl border border-border bg-bg-secondary/60 p-3 animate-fade-up"
                style={{ animationDuration: '0.5s', animationDelay: '0.15s', animationFillMode: 'both' }}
              >
                <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2">Start with a prompt</p>
                <div className="flex flex-wrap items-center gap-2">
                  {uniquePromptSuggestions.map((prompt, index) => (
                    <button
                      key={`${prompt}-${index}`}
                      onClick={() => void handleSend(prompt)}
                      className="px-3 py-1.5 rounded-lg text-xs text-text-secondary bg-bg-secondary border border-border hover:border-accent-primary/30 hover:bg-accent-primary/5 hover:text-accent-primary transition-all duration-200 whitespace-nowrap"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full space-y-6">
              {aiConversation.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isAITyping && <AIThinking />}

              {!isAITyping && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {followUpPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => void handleSend(prompt)}
                      className="px-3 py-1.5 rounded-lg text-xs text-text-secondary bg-bg-secondary border border-border hover:border-accent-primary/30 hover:bg-accent-primary/5 hover:text-accent-primary transition-all duration-200"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div data-chat-bar="" className="border-t border-border bg-bg-primary px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-2.5 max-w-4xl mx-auto">
            <button
              onClick={() => setShowHistory((prev) => !prev)}
              className={[
                'flex items-center gap-1.5 text-xs p-1.5 rounded-lg transition-colors',
                showHistory
                  ? 'text-accent-primary bg-accent-primary/10'
                  : 'text-text-muted hover:text-text-secondary hover:bg-bg-secondary',
              ].join(' ')}
              title="Conversation history"
            >
              <PanelLeft className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-[10px] text-text-muted">Enter to send • Shift+Enter for new line</span>

              {aiConversation.length > 0 && (
                <button
                  onClick={startNewConversation}
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-500/5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear</span>
                </button>
              )}
            </div>
          </div>

          <div data-ai-input-shell="" className="max-w-4xl mx-auto rounded-2xl border border-border bg-bg-secondary/50 p-2.5">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setAttachedFileName(file?.name ?? null);
                }}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all duration-200 touch-target shrink-0"
                aria-label="Attach file"
                title="Attach file"
              >
                <Paperclip className="w-4.5 h-4.5" />
              </button>

              <div className="flex-1 min-w-0">
                {attachedFileName && (
                  <div className="flex items-center justify-between gap-2 mb-2 px-3 py-1.5 rounded-lg bg-accent-primary/10 border border-accent-primary/20 text-xs text-accent-primary">
                    <span className="truncate">Attached: {attachedFileName}</span>
                    <button
                      type="button"
                      onClick={() => setAttachedFileName(null)}
                      className="p-1 rounded text-accent-primary/80 hover:text-accent-primary"
                      aria-label="Remove attached file"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value.slice(0, maxInputLength))}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholderPrompts[currentPlaceholder]}
                  rows={2}
                  maxLength={maxInputLength}
                  className="w-full px-4 py-3.5 rounded-xl bg-bg-primary border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent-primary/40 focus:ring-2 focus:ring-accent-primary/10 transition-all duration-200 resize-none leading-relaxed"
                  disabled={isAITyping}
                  data-testid="ai-input"
                />
              </div>

              {isVoiceEnabled && <VoiceInput onTranscript={handleVoiceTranscript} />}

              <button
                type="submit"
                disabled={(!input.trim() && !attachedFileName) || isAITyping}
                className="p-3 rounded-xl bg-accent-primary text-white hover:bg-accent-secondary disabled:opacity-35 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-accent-primary/20 active:scale-95 touch-target shrink-0"
                aria-label="Send message"
              >
                {isAITyping ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <ArrowUpRight className="w-5 h-5" />
                )}
              </button>
            </form>

            <div className="mt-2 px-1 flex items-center justify-between text-[10px] text-text-muted">
              <span className="truncate">Tip: Press Cmd/Ctrl + K to focus this input anytime.</span>
              <span>{input.length}/{maxInputLength}</span>
            </div>
          </div>

          <p className="text-center text-[10px] text-text-muted/60 mt-2.5 select-none">
            Equator AI can make mistakes. Verify important information before execution.
          </p>
        </div>
      </div>
    </div>
  );
}
