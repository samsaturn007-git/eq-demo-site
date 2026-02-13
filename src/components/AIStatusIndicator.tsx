'use client';

import { type ReactNode } from 'react';
import { Brain, Sparkles, Zap } from 'lucide-react';

interface AIStatusIndicatorProps {
  status: 'thinking' | 'active' | 'idle';
  label?: string;
  showLabel?: boolean;
}

export default function AIStatusIndicator({
  status,
  label,
  showLabel = true,
}: AIStatusIndicatorProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'thinking':
        return {
          icon: Brain,
          color: 'text-purple-400',
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/20',
          label: label || 'AI Thinking...',
        };
      case 'active':
        return {
          icon: Zap,
          color: 'text-pink-400',
          bg: 'bg-pink-500/10',
          border: 'border-pink-500/20',
          label: label || 'AI Active',
        };
      case 'idle':
        return {
          icon: Sparkles,
          color: 'text-blue-400',
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/20',
          label: label || 'AI Ready',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className="inline-flex items-center gap-2">
      <div
        className={`
          relative inline-flex items-center justify-center
          w-10 h-10 rounded-full
          ${config.bg} ${config.border} border
        `}
      >
        <Icon className={`w-5 h-5 ${config.color}`} />
        {status === 'thinking' && (
          <div className="absolute inset-0 rounded-full bg-purple-500/20 animate-ping" />
        )}
        {status === 'active' && (
          <div className="absolute -inset-1 rounded-full bg-pink-500/30 blur-md animate-pulse-glow" />
        )}
      </div>

      {showLabel && (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white/90">
            {config.label}
          </span>
          {status === 'thinking' && (
            <div className="ai-thinking mt-1">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function AIConfidenceBar({ confidence }: { confidence: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-white/60">AI Confidence</span>
        <span className="font-mono font-semibold text-white/90">{confidence}%</span>
      </div>
      <div className="confidence-bar">
        <div
          className="confidence-bar-fill"
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
}

export function AIBadge({ children, shimmer = true }: { children: ReactNode; shimmer?: boolean }) {
  return (
    <div className={`ai-badge ${shimmer ? '' : 'before:hidden'}`}>
      <Sparkles className="w-3 h-3 text-pink-400" />
      <span className="text-xs font-medium text-white/90">{children}</span>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}
