'use client';

import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { ReactNode } from 'react';

interface EnhancedStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  aiPowered?: boolean;
  variant?: 'default' | 'holographic' | 'gradient' | 'neural';
  children?: ReactNode;
}

export default function EnhancedStatCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  aiPowered = false,
  variant = 'default',
  children,
}: EnhancedStatCardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'holographic':
        return 'holographic-border hover:scale-[1.02]';
      case 'gradient':
        return 'gradient-mesh glass-card';
      case 'neural':
        return 'neural-background glass-card';
      default:
        return 'glass-card hover-lift';
    }
  };

  return (
    <div
      className={`
        ${getVariantClasses()}
        rounded-2xl p-6 transition-all duration-300
        ${aiPowered ? 'ai-pulse-ring' : ''}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm text-white/60 font-medium">{title}</p>
            {aiPowered && (
              <div className="status-pulse" />
            )}
          </div>
          <h3 className="text-3xl font-bold text-white font-display">
            {value}
          </h3>
        </div>

        <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/20">
          <Icon className="w-6 h-6 text-pink-400" />
        </div>
      </div>

      {/* Trend or Subtitle */}
      {trend && (
        <div className="flex items-center gap-1 text-sm">
          {trend.isPositive ? (
            <TrendingUp className="w-4 h-4 text-green-400" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-400" />
          )}
          <span
            className={`font-semibold ${
              trend.isPositive ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {trend.isPositive ? '+' : ''}
            {trend.value}%
          </span>
          <span className="text-white/50">vs last month</span>
        </div>
      )}

      {subtitle && (
        <p className="text-sm text-white/60 mt-2">{subtitle}</p>
      )}

      {children && <div className="mt-4">{children}</div>}

      {/* Animated scan line for neural variant */}
      {variant === 'neural' && <div className="scan-line" />}
    </div>
  );
}

export function StatCardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {children}
    </div>
  );
}

export function MetricCard({
  label,
  value,
  change,
  icon: Icon,
}: {
  label: string;
  value: string;
  change?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="glass-card rounded-xl p-4 hover-lift">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-white/50 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white font-display">{value}</p>
          {change && (
            <p className="text-xs text-green-400 mt-1">{change}</p>
          )}
        </div>
        {Icon && (
          <div className="p-2 rounded-lg bg-white/5">
            <Icon className="w-4 h-4 text-pink-400" />
          </div>
        )}
      </div>
    </div>
  );
}
