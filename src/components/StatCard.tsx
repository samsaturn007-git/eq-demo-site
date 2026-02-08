"use client";

import { useCounter, formatCurrency, formatNumber } from "@/hooks/useCounter";
import { useIntersection } from "@/hooks/useIntersection";
import {
  LucideIcon,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  format?: "currency" | "number" | "percent";
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  delay?: number;
}

export function StatCard({
  title,
  value,
  format = "number",
  trend,
  trendLabel,
  icon: Icon,
  iconColor = "#6366f1",
  delay = 0,
}: StatCardProps) {
  const [ref, isVisible] = useIntersection<HTMLDivElement>();
  const animatedValue = useCounter({
    end: value,
    duration: 1200,
    delay,
    enabled: isVisible,
  });

  const formatValue = (val: number) => {
    switch (format) {
      case "currency":
        return formatCurrency(val);
      case "percent":
        return `${val}%`;
      default:
        return formatNumber(val);
    }
  };

  const isPositive = trend && trend > 0;

  // Generate a lighter version of the color for the gradient
  const getGradientColor = (color: string, opacity: number) => {
    return `${color}${Math.round(opacity * 255)
      .toString(16)
      .padStart(2, "0")}`;
  };

  return (
    <div
      ref={ref}
      className={`
        group relative overflow-hidden rounded-2xl p-6
        bg-gradient-to-br from-bg-secondary to-bg-tertiary
        border border-border hover:border-border-light
        transition-all duration-500 opacity-0
        hover:shadow-xl hover:-translate-y-1
        ${isVisible ? "animate-fade-up" : ""}
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background Gradient on Hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top right, ${getGradientColor(iconColor, 0.1)}, transparent 70%)`,
        }}
      />

      {/* Decorative Elements */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500"
        style={{ backgroundColor: iconColor }}
      />

      {/* Content */}
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          {/* Icon */}
          <div
            className="relative w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            style={{ backgroundColor: `${iconColor}20` }}
          >
            <Icon className="w-6 h-6" style={{ color: iconColor }} />
            {/* Icon Glow */}
            <div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"
              style={{ backgroundColor: `${iconColor}40` }}
            />
          </div>

          {/* Trend Badge */}
          {trend !== undefined && (
            <div
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold
                transition-all duration-300 group-hover:scale-105
                ${
                  isPositive
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                    : "bg-red-500/15 text-red-400 border border-red-500/20"
                }
              `}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              <span>
                {isPositive ? "+" : ""}
                {trend}%
              </span>
            </div>
          )}
        </div>

        {/* Value */}
        <div className="mb-1">
          <p className="text-3xl font-bold text-text-primary font-display heading-tight tracking-tight transition-all duration-300 group-hover:translate-x-0.5">
            {formatValue(animatedValue)}
          </p>
        </div>

        {/* Title */}
        <p className="text-sm font-medium text-text-secondary mb-2">{title}</p>

        {/* Trend Label */}
        {trendLabel && (
          <div className="flex items-center gap-2 pt-3 border-t border-border">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: iconColor }}
            />
            <p className="text-xs text-text-muted">{trendLabel}</p>
          </div>
        )}
      </div>

      {/* Hover Line Indicator */}
      <div
        className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out rounded-b-2xl"
        style={{ backgroundColor: iconColor }}
      />
    </div>
  );
}
