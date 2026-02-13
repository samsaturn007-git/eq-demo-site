'use client';

import { Bot, User, Shield } from 'lucide-react';
import type { AIMessage } from '@/context/AppContext';

interface MessageBubbleProps {
  message: AIMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 items-start ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className={`
          w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center
          ${isUser
            ? 'bg-accent-primary/20 text-accent-primary'
            : 'bg-bg-tertiary text-text-secondary'}
        `}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] space-y-1`}>
        <div
          className={`
            px-4 py-3 rounded-2xl text-sm leading-relaxed
            ${isUser
              ? 'message-bubble-user'
              : 'message-bubble-ai'}
          `}
        >
          <div className="whitespace-pre-wrap">{message.content}</div>
        </div>

        {/* Confidence indicator for AI messages */}
        {!isUser && message.confidence !== undefined && (
          <div className="flex items-center gap-1.5 px-2">
            <Shield className="w-3 h-3 text-text-muted" />
            <span
              className={`text-xs ${
                message.confidence >= 80
                  ? 'text-emerald-400'
                  : message.confidence >= 50
                  ? 'text-amber-400'
                  : 'text-red-400'
              }`}
            >
              {message.confidence}% confidence
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
