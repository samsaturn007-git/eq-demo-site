'use client';

import { useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';

const thinkingStages = [
  'Analyzing your data',
  'Processing marketplace trends',
  'Generating response',
  'Compiling insights',
];

export function AIThinking() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage(prev => (prev + 1) % thinkingStages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-3 items-start animate-fade-up" style={{ animationDuration: '0.3s' }}>
      {/* AI Avatar with animated glow ring */}
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-primary/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 relative">
        <span className="text-xs font-bold text-accent-primary">E</span>
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-xl border-2 border-accent-primary/20 animate-ping" style={{ animationDuration: '2s' }} />
      </div>

      <div className="message-bubble-ai px-4 py-4 space-y-3 min-w-[260px]">
        {/* Animated bar chart icon + gradient text */}
        <div className="flex items-center justify-center mb-2">
          <div className="relative w-16 h-16 flex items-center justify-center">
            {/* Glow behind icon */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-primary/15 to-purple-500/10 blur-xl" />
            {/* Animated bars */}
            <div className="relative flex items-end gap-1 h-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-full bg-gradient-to-t from-accent-primary to-accent-primary/40"
                  style={{
                    animation: `thinking-bar 1.2s ease-in-out infinite`,
                    animationDelay: `${i * 0.15}s`,
                    height: '12px',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Gradient animated text */}
        <div className="text-center">
          <p className="text-sm font-semibold thinking-gradient-text" key={stage}>
            {thinkingStages[stage]}...
          </p>
          <p className="text-[11px] text-text-muted/60 mt-1">Processing marketplace trends and creator metrics</p>
        </div>

        {/* Bouncing dots */}
        <div className="flex justify-center gap-1.5 pt-1">
          <span
            className="w-1.5 h-1.5 bg-accent-primary rounded-full"
            style={{ animation: 'thinking-bounce 1.4s ease-in-out infinite', animationDelay: '0s' }}
          />
          <span
            className="w-1.5 h-1.5 bg-accent-primary/70 rounded-full"
            style={{ animation: 'thinking-bounce 1.4s ease-in-out infinite', animationDelay: '0.2s' }}
          />
          <span
            className="w-1.5 h-1.5 bg-accent-primary/40 rounded-full"
            style={{ animation: 'thinking-bounce 1.4s ease-in-out infinite', animationDelay: '0.4s' }}
          />
        </div>
      </div>
    </div>
  );
}
