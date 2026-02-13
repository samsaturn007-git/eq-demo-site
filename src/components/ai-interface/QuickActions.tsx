'use client';

import {
  Megaphone,
  Users,
  BarChart3,
  Sparkles,
  CalendarDays,
  Bot,
} from 'lucide-react';

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  query: string;
  iconColor: string;
}

const quickActions: QuickAction[] = [
  {
    icon: <Megaphone className="w-3.5 h-3.5" />,
    label: 'Launch Campaign',
    query: 'Help me launch a new campaign for my product',
    iconColor: 'text-pink-500',
  },
  {
    icon: <Users className="w-3.5 h-3.5" />,
    label: 'Find Creators',
    query: 'Find creators that match my brand',
    iconColor: 'text-violet-500',
  },
  {
    icon: <BarChart3 className="w-3.5 h-3.5" />,
    label: 'Analytics',
    query: 'How are my campaigns doing?',
    iconColor: 'text-amber-500',
  },
  {
    icon: <CalendarDays className="w-3.5 h-3.5" />,
    label: 'Content Calendar',
    query: 'Create a social media content calendar',
    iconColor: 'text-blue-500',
  },
  {
    icon: <Bot className="w-3.5 h-3.5" />,
    label: 'Auto-Reply',
    query: 'Help me reply to my customer messages',
    iconColor: 'text-emerald-500',
  },
  {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: 'AI Insights',
    query: 'Give me actionable insights for my business',
    iconColor: 'text-indigo-500',
  },
];

interface QuickActionsProps {
  onAction: (query: string) => void;
}

export function QuickActions({ onAction }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {quickActions.map((action, idx) => (
        <button
          key={idx}
          onClick={() => onAction(action.query)}
          className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-left hover:bg-bg-tertiary transition-all duration-150 group"
        >
          <span className={`${action.iconColor} shrink-0`}>{action.icon}</span>
          <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors truncate">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
}
