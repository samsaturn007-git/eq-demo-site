'use client';

import {
  Megaphone,
  Users,
  Package,
  MessageSquare,
  BarChart3,
  Sparkles,
} from 'lucide-react';

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  query: string;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    icon: <Megaphone className="w-5 h-5" />,
    label: 'Launch Campaign',
    query: 'Help me launch a new campaign for my product',
    color: 'from-pink-500/20 to-rose-500/20 text-pink-400',
  },
  {
    icon: <Users className="w-5 h-5" />,
    label: 'Find Creators',
    query: 'Find creators that match my brand',
    color: 'from-violet-500/20 to-purple-500/20 text-violet-400',
  },
  {
    icon: <Package className="w-5 h-5" />,
    label: 'Add Product',
    query: 'I want to add a new product',
    color: 'from-blue-500/20 to-cyan-500/20 text-blue-400',
  },
  {
    icon: <MessageSquare className="w-5 h-5" />,
    label: 'Reply to Messages',
    query: 'Help me reply to my customer messages',
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400',
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    label: 'View Analytics',
    query: 'How are my campaigns doing?',
    color: 'from-amber-500/20 to-orange-500/20 text-amber-400',
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    label: 'Get Insights',
    query: 'Give me actionable insights for my business',
    color: 'from-indigo-500/20 to-blue-500/20 text-indigo-400',
  },
];

interface QuickActionsProps {
  onAction: (query: string) => void;
}

export function QuickActions({ onAction }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {quickActions.map((action, idx) => (
        <button
          key={idx}
          onClick={() => onAction(action.query)}
          className={`
            flex flex-col items-center gap-2 p-4 rounded-2xl
            bg-gradient-to-br ${action.color}
            border border-border/50 hover:border-border-light
            hover:scale-[1.02] active:scale-[0.98]
            transition-all duration-200
            touch-target
          `}
        >
          {action.icon}
          <span className="text-xs font-medium text-text-secondary text-center">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
}
