'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Send, Loader2, Trash2, ArrowRight } from 'lucide-react';
import { useApp, type AIMessage } from '@/context/AppContext';
import { MessageBubble } from './MessageBubble';
import { AIThinking } from './AIThinking';
import { QuickActions } from './QuickActions';
import { VoiceInput } from './VoiceInput';

const aiResponses: Record<string, string> = {
  'Help me launch a new campaign for my product':
    "I'd love to help you launch a campaign! Which product would you like to promote? I can see your **Handwoven Silk Kurta** and **Artisan Coffee Blend** are performing well. Just tell me the product and your budget, and I'll set everything up.",
  'Find creators that match my brand':
    "I've found **3 high-potential creators** for your brand:\n\n1. **Ananya Shah** - 45K followers, 8.2% engagement, lifestyle niche (92% match)\n2. **Priya Kapoor** - 32K followers, 12% engagement, food & wellness (87% match)\n3. **Raj Mehta** - 28K followers, 9.5% engagement, sustainable living (84% match)\n\nWould you like me to send partnership invites to any of them?",
  'I want to add a new product':
    "Let's add your new product! Just tell me:\n\n1. **Product name** - What's it called?\n2. **Price** - How much does it cost?\n3. **Category** - Fashion, Food, Beauty, Home, or other?\n\nYou can describe it naturally and I'll handle the rest!",
  'Help me reply to my customer messages':
    "You have **3 unread messages** right now:\n\n1. **Priya S.** asked about delivery time for Silk Kurta\n2. **Amit K.** wants to know about bulk pricing\n3. **Neha M.** is asking about return policy\n\nWhich one should I help you respond to first?",
  'How are my campaigns doing?':
    "Here's your campaign snapshot:\n\n📊 **Active Campaigns:** 3\n💰 **Total Spend:** ₹45,000\n👁️ **Total Reach:** 125K\n🛒 **Conversions:** 847\n📈 **ROI:** 3.2x\n\nYour **Silk Kurta Summer Collection** campaign is the top performer with 4.1x ROI! Want me to break down any specific campaign?",
  'Give me actionable insights for my business':
    "Based on your data, here are my top recommendations:\n\n1. 🔥 **Trending:** Your coffee blend is seeing 34% more engagement this week — consider a flash campaign\n2. 📱 **Opportunity:** 65% of your traffic is mobile — your product images could be optimized for mobile viewing\n3. 👥 **Creators:** 2 new fashion creators in Mumbai match your brand profile\n4. 💡 **Pricing:** Products priced ₹500-₹1500 are converting 2x better in your category\n\nWant me to act on any of these?",
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [aiConversation, isAITyping, scrollToBottom]);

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
      setIsAITyping(true);

      // Simulate AI response (will be replaced with real API call)
      await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));

      const response =
        aiResponses[query] ||
        `I understand you're asking about "${query}". Let me analyze your business data and provide personalized recommendations. Is there anything specific you'd like me to focus on?`;

      const assistantMessage: AIMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        confidence: Math.floor(Math.random() * 20) + 75,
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

  const handleVoiceTranscript = useCallback(
    (text: string) => {
      handleSend(text);
    },
    [handleSend]
  );

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto w-full">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
        {aiConversation.length === 0 ? (
          /* Empty State - Welcome */
          <div className="flex flex-col items-center justify-center min-h-full py-8 space-y-8">
            {/* Logo + Greeting */}
            <div className="text-center space-y-3">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 blur-xl" />
                <Image
                  src="/images/eq_image.jpeg"
                  alt="Equator AI"
                  width={80}
                  height={80}
                  className="relative rounded-2xl object-cover"
                  priority
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary font-display">
                {getGreeting()}, {firstName}!
              </h2>
              <p className="text-text-muted text-sm sm:text-base max-w-md">
                I'm your AI marketing assistant. Tell me what you need — launch campaigns,
                find creators, check analytics, or anything else.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="w-full max-w-lg">
              <QuickActions onAction={handleSend} />
            </div>
          </div>
        ) : (
          /* Conversation */
          <>
            {aiConversation.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isAITyping && <AIThinking />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-bg-primary/80 backdrop-blur-sm px-4 sm:px-6 py-4">
        {/* Clear chat button */}
        {aiConversation.length > 0 && (
          <div className="flex justify-center mb-3">
            <button
              onClick={clearAIConversation}
              className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              Clear conversation
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          {/* Voice Input */}
          {isVoiceEnabled && <VoiceInput onTranscript={handleVoiceTranscript} />}

          {/* Text Input */}
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your business..."
              className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/20 transition-all"
              disabled={isAITyping}
              data-testid="ai-input"
            />
          </div>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!input.trim() || isAITyping}
            className="p-3 rounded-xl bg-accent-primary text-white hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all touch-target"
            aria-label="Send message"
          >
            {isAITyping ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </form>

        <p className="text-center text-xs text-text-muted mt-2">
          Powered by Equator AI · Press Enter to send
        </p>
      </div>
    </div>
  );
}
