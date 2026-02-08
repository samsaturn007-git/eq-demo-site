"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  Package,
  ChevronRight,
  Loader2
} from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Suggestion {
  icon: React.ReactNode;
  text: string;
  query: string;
}

const suggestions: Suggestion[] = [
  { icon: <TrendingUp className="w-4 h-4" />, text: "Show trending products", query: "What products are trending right now?" },
  { icon: <Users className="w-4 h-4" />, text: "Find creators for my brand", query: "Help me find creators that match my brand" },
  { icon: <Lightbulb className="w-4 h-4" />, text: "Campaign ideas", query: "Give me campaign ideas for my products" },
  { icon: <Package className="w-4 h-4" />, text: "Optimize listings", query: "How can I optimize my product listings?" },
];

const aiResponses: Record<string, string> = {
  "What products are trending right now?": "Based on our AI analysis, your **Artisan Coffee Blend** is seeing a 34% increase in engagement this week! The organic skincare line is also gaining traction among lifestyle creators. I recommend creating a campaign featuring morning routines with these products.",
  "Help me find creators that match my brand": "I've identified **3 high-potential creators** for your brand:\n\n• **Ananya Shah** - 45K followers, 8.2% engagement, lifestyle niche\n• **Priya Kapoor** - 32K followers, 12% engagement, food & wellness\n• **Raj Mehta** - 28K followers, 9.5% engagement, sustainable living\n\nWould you like me to start outreach?",
  "Give me campaign ideas for my products": "Here are AI-generated campaign concepts:\n\n1. **\"Morning Rituals\"** - Partner with wellness creators to showcase your coffee in morning routines\n2. **\"Sustainable Sips\"** - Highlight eco-friendly packaging with sustainability influencers\n3. **\"Taste Test Challenge\"** - Blind taste test videos comparing artisan vs commercial coffee\n\nShall I create a brief for any of these?",
  "How can I optimize my product listings?": "Based on performance data, I suggest:\n\n✅ Add 3-4 lifestyle images showing products in use\n✅ Update descriptions with trending keywords: 'artisan', 'small-batch', 'sustainable'\n✅ Include creator testimonials in product pages\n✅ Enable the 'Creator Partnership' badge\n\nThese optimizations could increase conversion by **~25%**.",
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: query,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const response = aiResponses[query] || 
      "I'm analyzing your request. Based on your brand profile and current market trends, I'll prepare personalized recommendations. Is there anything specific you'd like me to focus on?";

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`
          fixed bottom-6 right-6 z-40
          w-14 h-14 rounded-2xl overflow-hidden
          shadow-lg shadow-accent-primary/30
          hover:scale-105 hover:shadow-xl hover:shadow-accent-primary/40
          transition-all duration-300
          ${isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"}
        `}
      >
        <Image
          src="/images/eq_image.jpeg"
          alt="Equator AI"
          width={56}
          height={56}
          className="w-full h-full object-cover"
          priority
        />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-bg-primary animate-pulse" />
      </button>

      {/* Chat Panel */}
      <div
        className={`
          fixed bottom-6 right-6 z-50
          w-[400px] max-w-[calc(100vw-48px)]
          glass-card rounded-2xl border border-border
          shadow-2xl shadow-black/30
          transition-all duration-300 origin-bottom-right
          ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0 pointer-events-none"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <Image
              src="/images/eq_image.jpeg"
              alt="Equator"
              width={40}
              height={40}
              className="rounded-xl object-cover"
              priority
            />
            <div>
              <div className="flex items-center gap-1.5">
                <Image
                  src="/images/eq_long_logo.jpeg"
                  alt="Equator"
                  width={70}
                  height={20}
                  className="object-contain"
                  priority
                />
                <span className="font-semibold text-text-primary text-sm">AI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-text-muted">Online • Ready to help</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="relative w-16 h-16 mx-auto mb-3">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 blur-lg" />
                  <Image
                    src="/images/eq_image.jpeg"
                    alt="Equator"
                    width={64}
                    height={64}
                    className="relative rounded-2xl object-cover"
                    priority
                  />
                </div>
                <h4 className="font-semibold text-text-primary mb-1">How can I help?</h4>
                <p className="text-sm text-text-muted">Ask me anything about your business</p>
              </div>

              <div className="space-y-2">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(suggestion.query)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-bg-secondary hover:bg-bg-tertiary border border-border hover:border-border-light transition-all group text-left"
                  >
                    <span className="text-text-muted group-hover:text-accent-primary transition-colors">
                      {suggestion.icon}
                    </span>
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors flex-1">
                      {suggestion.text}
                    </span>
                    <ChevronRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`
                      w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center
                      ${message.role === "user" 
                        ? "bg-accent-primary/20 text-accent-primary" 
                        : "bg-bg-tertiary text-text-secondary"}
                    `}
                  >
                    {message.role === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  <div
                    className={`
                      max-w-[80%] px-4 py-3 rounded-2xl text-sm
                      ${message.role === "user"
                        ? "bg-accent-primary text-white rounded-tr-md"
                        : "bg-bg-secondary text-text-primary rounded-tl-md"}
                    `}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-text-secondary" />
                  </div>
                  <div className="bg-bg-secondary px-4 py-3 rounded-2xl rounded-tl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-3 rounded-xl bg-bg-secondary border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-border-light transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-4 py-3 rounded-xl bg-accent-primary text-white hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isTyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
