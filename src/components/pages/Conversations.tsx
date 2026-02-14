"use client";

import { useState, useEffect, useRef } from "react";
import {
  conversations,
  aiResponses,
  avatarColors,
  type Conversation,
  type Message,
} from "@/data/conversations";
import { ConversationSkeleton } from "@/components/Skeleton";
import { TypingIndicator } from "@/components/TypingIndicator";
import { useRandomInterval } from "@/hooks/useAutoUpdate";
import { renderProductIcon } from "@/lib/domain-icons";
import {
  Search,
  Phone,
  Instagram,
  Send,
  ArrowLeft,
  Package,
  AlertCircle,
  Sparkles,
  MessageSquare,
  Bot,
  ChevronRight,
  Filter,
  MoreHorizontal,
  Zap,
} from "@/lib/icons";

const suggestedQuestions = [
  "Size available hai?",
  "COD hai?",
  "Delivery time?",
  "Discount milega?",
  "Fabric kya hai?",
  "Gift wrap hai?",
  "Organic hai?",
];

export function Conversations() {
  const [isLoading, setIsLoading] = useState(true);
  const [conversationsList, setConversationsList] = useState(conversations);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [filter, setFilter] = useState<
    "all" | "whatsapp" | "instagram" | "unread"
  >("all");
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      setMessages(selectedConversation.messages);
    }
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useRandomInterval(
    () => {
      const newConversation: Conversation = {
        ...conversations[Math.floor(Math.random() * conversations.length)],
        id: Date.now(),
        timestamp: "Just now",
        unread: true,
        lastMessage: "New inquiry about your product...",
      };
      setConversationsList((prev) => [newConversation, ...prev.slice(0, 7)]);
    },
    45000,
    90000,
    !isLoading,
  );

  const filteredConversations = conversationsList.filter((c) => {
    if (filter === "all") return true;
    if (filter === "unread") return c.unread;
    return c.platform === filter;
  });

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !selectedConversation) return;

    const newCustomerMessage: Message = {
      id: messages.length + 1,
      sender: "customer",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newCustomerMessage]);
    setInputValue("");
    setIsTyping(true);

    const lowerText = text.toLowerCase();
    let aiResponseText =
      "Main aapki help kar sakta hoon! Aur kuch jaan na hai toh puchiye.";

    for (const [key, value] of Object.entries(aiResponses)) {
      if (lowerText.includes(key.toLowerCase())) {
        aiResponseText = value;
        break;
      }
    }

    const delay = 1200 + Math.random() * 600;
    await new Promise((resolve) => setTimeout(resolve, delay));

    setIsTyping(false);

    const newAiMessage: Message = {
      id: messages.length + 2,
      sender: "ai",
      text: aiResponseText,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newAiMessage]);
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setConversationsList((prev) =>
      prev.map((c) => (c.id === conversation.id ? { ...c, unread: false } : c)),
    );
  };

  const unreadCount = conversationsList.filter((c) => c.unread).length;

  return (
    <div className="h-[calc(100vh-64px)] flex">
      {/* Conversation List - Left Panel */}
      <div
        className={`
        w-full lg:w-[400px] border-r border-border flex flex-col bg-bg-primary
        ${selectedConversation ? "hidden lg:flex" : "flex"}
      `}
      >
        {/* Header */}
        <div className="p-5 border-b border-border">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-white font-display">
                Conversations
              </h1>
              {unreadCount > 0 && (
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-accent-primary/20 text-accent-primary">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Bot className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">
                AI Active
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-primary transition-colors" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="input pl-11 py-3 rounded-xl bg-bg-secondary border-border focus:border-accent-primary"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            {(["all", "whatsapp", "instagram", "unread"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`
                  px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 capitalize
                  ${
                    filter === f
                      ? f === "whatsapp"
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : f === "instagram"
                          ? "bg-pink-500/20 text-pink-400 border border-pink-500/30"
                          : "bg-gradient-to-r from-accent-primary to-accent-secondary text-white"
                      : "bg-bg-secondary text-text-muted hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                  }
                `}
              >
                {f === "whatsapp" && (
                  <Phone className="w-3 h-3 inline mr-1.5" />
                )}
                {f === "instagram" && (
                  <Instagram className="w-3 h-3 inline mr-1.5" />
                )}
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <ConversationSkeleton key={i} />
              ))
            : filteredConversations.map((conversation, index) => (
                <div
                  key={conversation.id}
                  onClick={() => handleSelectConversation(conversation)}
                  className={`
                  group p-4 border-b border-border cursor-pointer transition-all duration-300
                  hover:bg-bg-secondary animate-fade-up
                  ${selectedConversation?.id === conversation.id ? "bg-bg-secondary" : ""}
                  ${conversation.unread ? "bg-accent-primary/5" : ""}
                `}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="relative">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor:
                            avatarColors[conversation.customerAvatar],
                        }}
                      >
                        {conversation.customerAvatar}
                      </div>
                      <div
                        className={`
                      absolute -bottom-1 -right-1 w-5 h-5 rounded-lg flex items-center justify-center shadow-lg
                      ${conversation.platform === "whatsapp" ? "bg-green-500" : "bg-gradient-to-br from-purple-500 to-pink-500"}
                    `}
                      >
                        {conversation.platform === "whatsapp" ? (
                          <Phone className="w-2.5 h-2.5 text-white" />
                        ) : (
                          <Instagram className="w-2.5 h-2.5 text-white" />
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`font-semibold ${conversation.unread ? "text-white" : "text-text-primary"}`}
                        >
                          {conversation.customerName}
                        </span>
                        <span className="text-xs text-text-muted">
                          {conversation.timestamp}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2 py-1 bg-bg-tertiary rounded-lg text-text-secondary">
                          <span className="inline-flex items-center gap-1.5">
                            {renderProductIcon(conversation.productIcon, "w-3.5 h-3.5")}
                            {conversation.product}
                          </span>
                        </span>
                        {conversation.aiHandled && (
                          <span className="flex items-center gap-1 text-xs px-2 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20">
                            <Sparkles className="w-3 h-3" />
                            AI
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-sm truncate ${conversation.unread ? "text-text-primary" : "text-text-muted"}`}
                      >
                        {conversation.lastMessage}
                      </p>
                    </div>

                    {/* Unread Indicator */}
                    {conversation.unread && (
                      <div className="w-3 h-3 bg-accent-primary rounded-full mt-1 shadow-lg shadow-accent-primary/50 animate-notification-glow" />
                    )}
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* Chat Panel - Right */}
      <div
        className={`
        flex-1 flex flex-col bg-bg-secondary
        ${selectedConversation ? "flex" : "hidden lg:flex"}
      `}
      >
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border glass-strong flex items-center gap-4">
              <button
                onClick={() => setSelectedConversation(null)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-bg-tertiary transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-text-secondary" />
              </button>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg"
                style={{
                  backgroundColor:
                    avatarColors[selectedConversation.customerAvatar],
                }}
              >
                {selectedConversation.customerAvatar}
              </div>
              <div className="flex-1">
                <h2 className="font-semibold text-white">
                  {selectedConversation.customerName}
                </h2>
                <div className="flex items-center gap-3 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    {renderProductIcon(selectedConversation.productIcon, "w-3.5 h-3.5")}{" "}
                    {selectedConversation.product}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-text-muted" />
                  <span
                    className={
                      selectedConversation.platform === "whatsapp"
                        ? "text-green-400"
                        : "text-pink-400"
                    }
                  >
                    {selectedConversation.platform === "whatsapp"
                      ? "WhatsApp"
                      : "Instagram"}
                  </span>
                </div>
              </div>
              <span className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/10 text-cyan-400 text-xs font-medium border border-cyan-500/20">
                <Bot className="w-4 h-4" />
                AI Handling
              </span>
              <button className="p-2.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
              {messages.map((message, idx) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "ai" ? "justify-end" : "justify-start"} animate-fade-up`}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <div
                    className={`
                      max-w-[80%] px-5 py-4 rounded-2xl shadow-lg
                      ${
                        message.sender === "ai"
                          ? "bg-gradient-to-br from-accent-primary/20 to-accent-secondary/10 rounded-br-md border border-accent-primary/20"
                          : "glass-card rounded-bl-md"
                      }
                    `}
                  >
                    {message.sender === "ai" && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-3.5 h-3.5 text-accent-primary" />
                        <p className="text-[10px] font-semibold text-accent-primary uppercase tracking-wider">
                          Eq AI
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">
                      {message.text}
                    </p>
                    <p className="text-[10px] text-text-muted mt-2 text-right">
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-end animate-fade-up">
                  <TypingIndicator />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Context Panel */}
            <div className="px-5 py-4 border-t border-border bg-bg-primary/50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-5 text-xs">
                  <span className="flex items-center gap-2 text-text-secondary">
                    <Package className="w-3.5 h-3.5" />
                    {selectedConversation.product}: ₹
                    {selectedConversation.product === "Printed Cotton Kurti"
                      ? "899"
                      : "450"}
                  </span>
                  <span className="text-text-muted">
                    Stock: {selectedConversation.inventory.total} units
                  </span>
                  <span className="text-text-muted">
                    {selectedConversation.customerType === "new"
                      ? "New visitor"
                      : "Returning customer"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted">AI Confidence</span>
                  <div className="w-24 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        selectedConversation.aiConfidence >= 85
                          ? "bg-gradient-to-r from-emerald-500 to-green-400"
                          : selectedConversation.aiConfidence >= 70
                            ? "bg-gradient-to-r from-amber-500 to-yellow-400"
                            : "bg-gradient-to-r from-red-500 to-rose-400"
                      }`}
                      style={{ width: `${selectedConversation.aiConfidence}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      selectedConversation.aiConfidence >= 85
                        ? "text-emerald-400"
                        : selectedConversation.aiConfidence >= 70
                          ? "text-amber-400"
                          : "text-red-400"
                    }`}
                  >
                    {selectedConversation.aiConfidence}%
                  </span>
                </div>
              </div>

              {selectedConversation.aiConfidence < 75 && (
                <div className="flex items-center gap-2 text-xs text-amber-400 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <AlertCircle className="w-4 h-4" />
                  <span>Low confidence - may need human attention</span>
                </div>
              )}
            </div>

            {/* Suggested Questions */}
            <div className="px-5 pb-3 flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSendMessage(question)}
                  className="px-4 py-2 bg-bg-tertiary hover:bg-accent-primary/10 hover:text-accent-primary rounded-xl text-xs text-text-secondary transition-all duration-300 border border-border hover:border-accent-primary/30"
                >
                  {question}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-bg-primary">
              <div className="flex items-center gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && handleSendMessage(inputValue)
                    }
                    placeholder="Type a customer question..."
                    className="input py-3.5 pr-12 rounded-xl bg-bg-secondary border-border focus:border-accent-primary"
                  />
                </div>
                <button
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  className="p-3.5 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white hover:shadow-lg hover:shadow-accent-primary/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          // Empty State
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/10 flex items-center justify-center mx-auto mb-6 border border-accent-primary/20">
                <MessageSquare className="w-10 h-10 text-accent-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white font-display mb-2">
                Select a conversation
              </h3>
              <p className="text-text-secondary text-sm max-w-xs">
                Choose a conversation from the list to start chatting with AI
                assistance
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
