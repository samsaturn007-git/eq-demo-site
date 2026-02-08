'use client';

import { useEffect, useState } from 'react';

interface NeuralLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function NeuralLoader({ size = 'md', text }: NeuralLoaderProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`relative ${sizes[size]}`}>
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-pink-500/20 animate-ping" />

        {/* Middle ring */}
        <div className="absolute inset-2 rounded-full border-2 border-purple-500/30 animate-spin"
             style={{ animationDuration: '2s' }} />

        {/* Inner ring */}
        <div className="absolute inset-4 rounded-full border-2 border-blue-500/40 animate-spin"
             style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />

        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 animate-pulse-glow" />
        </div>
      </div>

      {text && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-white/70 font-medium">{text}</p>
          <div className="ai-thinking">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}
    </div>
  );
}

export function SkeletonLoader({ className = '' }: { className?: string }) {
  return <div className={`skeleton-enhanced ${className}`} />;
}

export function LoadingDots() {
  return (
    <div className="flex items-center gap-1">
      <div className="w-2 h-2 rounded-full bg-pink-500 animate-bounce" style={{ animationDelay: '0s' }} />
      <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
      <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
    </div>
  );
}

export function ProgressRing({ progress, size = 120 }: { progress: number; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-ring-gradient" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id="gradient-progress" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff0080" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          className="progress-ring-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
        />

        {/* Progress circle */}
        <circle
          className="progress-ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-white font-display">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}

export function PulseLoader() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 animate-pulse-ring" />
      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 animate-pulse-ring"
           style={{ animationDelay: '0.3s' }} />
      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 animate-pulse-ring"
           style={{ animationDelay: '0.6s' }} />
    </div>
  );
}

export function DataStreamLoader() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const messages = [
      'Analyzing data patterns...',
      'Processing neural networks...',
      'Optimizing recommendations...',
      'Computing AI insights...',
      'Finalizing results...',
    ];

    let index = 0;
    const interval = setInterval(() => {
      setLines((prev) => [...prev, messages[index]]);
      index++;
      if (index >= messages.length) {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-2 font-mono text-sm">
      {lines.map((line, i) => (
        <div
          key={i}
          className="flex items-center gap-2 text-white/70 animate-fade-in"
        >
          <span className="text-pink-400">{'>'}</span>
          <span>{line}</span>
          {i === lines.length - 1 && <LoadingDots />}
        </div>
      ))}
    </div>
  );
}
