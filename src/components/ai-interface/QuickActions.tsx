'use client';

import {
  Megaphone,
  Users,
  BarChart3,
  Sparkles,
  CalendarDays,
  Bot,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Bell,
} from "@/lib/icons";

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  query: string;
  iconColor: string;
}

const quickActions: QuickAction[] = [
  {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: 'Daily Briefing',
    query: 'Give me my daily briefing',
    iconColor: 'text-indigo-500',
  },
  {
    icon: <TrendingUp className="w-3.5 h-3.5" />,
    label: 'Revenue Forecast',
    query: 'What is my revenue forecast for next quarter?',
    iconColor: 'text-emerald-500',
  },
  {
    icon: <DollarSign className="w-3.5 h-3.5" />,
    label: 'Profit Margins',
    query: 'What is my profit margin?',
    iconColor: 'text-amber-500',
  },
  {
    icon: <Users className="w-3.5 h-3.5" />,
    label: 'Top Customers',
    query: 'Who are my top customers?',
    iconColor: 'text-violet-500',
  },
  {
    icon: <ShoppingBag className="w-3.5 h-3.5" />,
    label: 'Bundle Ideas',
    query: 'What products should I bundle together?',
    iconColor: 'text-pink-500',
  },
  {
    icon: <Megaphone className="w-3.5 h-3.5" />,
    label: 'Launch Campaign',
    query: 'Help me launch a new campaign for my product',
    iconColor: 'text-rose-500',
  },
  {
    icon: <BarChart3 className="w-3.5 h-3.5" />,
    label: 'Platform ROI',
    query: 'Which platform gives me the best ROI?',
    iconColor: 'text-blue-500',
  },
  {
    icon: <Bell className="w-3.5 h-3.5" />,
    label: 'Set Up Alerts',
    query: 'Set up alerts for my business',
    iconColor: 'text-orange-500',
  },
  {
    icon: <CalendarDays className="w-3.5 h-3.5" />,
    label: 'Content Calendar',
    query: 'Create a social media content calendar',
    iconColor: 'text-cyan-500',
  },
  {
    icon: <Bot className="w-3.5 h-3.5" />,
    label: 'Auto-Reply',
    query: 'Help me reply to my customer messages',
    iconColor: 'text-teal-500',
  },
];

interface QuickActionsProps {
  onAction: (query: string) => void;
}

export function QuickActions({ onAction }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 gap-1.5">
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
