"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { StatCard } from "@/components/StatCard";
import { StatCardSkeleton, ChartSkeleton } from "@/components/Skeleton";
import { renderPredictionIcon } from "@/lib/domain-icons";
import {
  revenueData,
  salesByCategory,
  creatorPerformance,
  trafficSources,
  salesFunnel,
  aiPredictions,
  weeklyStats,
} from "@/data/analytics";
import {
  TrendingUp,
  ShoppingCart,
  Target,
  DollarSign,
  Calendar,
  ChevronDown,
  Sparkles,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Zap,
  ArrowUpRight,
  Download,
} from "@/lib/icons";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const timeRanges = [
  "Today",
  "This Week",
  "This Month",
  "Last 30 Days",
  "Custom Range",
];

export function Analytics() {
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("This Month");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary font-display heading-tight">
              Analytics
            </h1>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-primary/10 border border-accent-primary/20">
              <Activity className="w-4 h-4 text-accent-primary" />
              <span className="text-xs font-medium text-accent-primary">
                Real-time
              </span>
            </div>
          </div>
          <p className="text-text-secondary">
            Track your business performance and insights
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input pl-11 pr-10 py-3 rounded-xl appearance-none cursor-pointer min-w-[180px] bg-bg-secondary border-border"
            >
              {timeRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
          </div>

          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {isLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              title="Total Revenue"
              value={weeklyStats.totalRevenue}
              format="currency"
              trend={weeklyStats.revenueTrend}
              trendLabel="vs last month"
              icon={DollarSign}
              iconColor="#10b981"
              delay={0}
            />
            <StatCard
              title="Total Sales"
              value={weeklyStats.totalSales}
              trend={weeklyStats.salesTrend}
              trendLabel="vs last month"
              icon={ShoppingCart}
              iconColor="#6366f1"
              delay={100}
            />
            <StatCard
              title="Conversion Rate"
              value={weeklyStats.conversionRate}
              format="percent"
              trend={weeklyStats.conversionTrend}
              icon={Target}
              iconColor="#8b5cf6"
              delay={200}
            />
            <StatCard
              title="Avg Order Value"
              value={weeklyStats.avgOrderValue}
              format="currency"
              trend={weeklyStats.aovTrend}
              icon={TrendingUp}
              iconColor="#f59e0b"
              delay={300}
            />
          </>
        )}
      </div>

      {/* Charts Row 1 */}
      <div
        className={`grid lg:grid-cols-2 gap-6 mb-6 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {/* Revenue Trend Chart */}
        {isLoading ? (
          <ChartSkeleton />
        ) : (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary font-display">
                  Revenue Trend
                </h3>
              </div>
              <button className="text-xs text-accent-primary hover:text-accent-secondary transition-colors flex items-center gap-1">
                View Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.1)"
                  />
                  <XAxis
                    dataKey="day"
                    stroke="#64748b"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                    }}
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString()}`,
                      "Revenue",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Sales by Category */}
        {isLoading ? (
          <ChartSkeleton />
        ) : (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center">
                  <PieChartIcon className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary font-display">
                  Sales by Category
                </h3>
              </div>
            </div>
            <div className="h-64 flex items-center">
              <ResponsiveContainer width="60%" height="100%">
                <PieChart>
                  <Pie
                    data={salesByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {salesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                    }}
                    formatter={(value) => [`${value}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3 pl-4">
                {salesByCategory.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-text-secondary">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-text-primary">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Charts Row 2 */}
      <div
        className={`grid lg:grid-cols-2 gap-6 mb-6 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {/* Creator Performance */}
        {isLoading ? (
          <ChartSkeleton />
        ) : (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary font-display">
                  Creator Performance
                </h3>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={creatorPerformance} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.1)"
                  />
                  <XAxis
                    type="number"
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={100}
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                    }}
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString()}`,
                      "Revenue",
                    ]}
                  />
                  <Bar dataKey="revenue" radius={[0, 8, 8, 0]}>
                    {creatorPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Traffic Sources */}
        {isLoading ? (
          <ChartSkeleton />
        ) : (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary font-display">
                  Traffic Sources
                </h3>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficSources}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.1)"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    fontSize={11}
                    tick={{ fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={(value) => `${value}%`}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid rgba(148,163,184,0.2)",
                      borderRadius: "12px",
                    }}
                    formatter={(value) => [`${value}%`, "Traffic"]}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {trafficSources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* Sales Funnel */}
      {isLoading ? (
        <ChartSkeleton />
      ) : (
        <div
          className={`glass-card rounded-2xl p-6 mb-6 transition-all duration-700 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary font-display">
                Sales Funnel
              </h3>
            </div>
          </div>
          <div className="space-y-5">
            {salesFunnel.map((stage, index) => {
              const width = stage.percentage;
              const colors = [
                "#6366f1",
                "#7c3aed",
                "#8b5cf6",
                "#a78bfa",
                "#10b981",
              ];
              return (
                <div key={stage.stage} className="relative group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-secondary">
                      {stage.stage}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold text-text-primary">
                        {stage.value.toLocaleString()}
                      </span>
                      {index > 0 && (
                        <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-1 rounded-md">
                          {(
                            (salesFunnel[index].value /
                              salesFunnel[index - 1].value) *
                            100
                          ).toFixed(1)}
                          % from prev
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-12 bg-bg-tertiary rounded-xl overflow-hidden relative">
                    <div
                      className="h-full rounded-xl transition-all duration-700 ease-out group-hover:opacity-90"
                      style={{
                        width: `${width}%`,
                        background: `linear-gradient(90deg, ${colors[index]}60, ${colors[index]}30)`,
                      }}
                    />
                    <div
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full"
                      style={{ backgroundColor: colors[index] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AI Predictions */}
      {isLoading ? (
        <ChartSkeleton />
      ) : (
        <div
          className={`glass-card rounded-2xl p-6 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary font-display">
                  AI Trend Predictions
                </h3>
                <p className="text-xs text-text-muted flex items-center gap-1">
                  Powered by
                  <Image
                    src="/images/eq_long_logo.jpeg"
                    alt="Equator"
                    width={55}
                    height={16}
                    className="object-contain"
                  />
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">
                Live Analysis
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {aiPredictions.map((prediction, index) => (
              <div
                key={index}
                className="group p-5 rounded-xl bg-bg-secondary/80 border border-border hover:border-accent-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-3 mb-4">
                  <span>{renderPredictionIcon(prediction.icon, "w-8 h-8 text-accent-primary")}</span>
                  <div>
                    <h4 className="font-semibold text-text-primary text-sm group-hover:text-accent-primary transition-colors">
                      {prediction.title}
                    </h4>
                    <span className="text-xs text-text-muted">
                      {prediction.category}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  {prediction.description}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted">Confidence</span>
                  <div className="flex-1 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full transition-all duration-500"
                      style={{ width: `${prediction.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-accent-primary">
                    {prediction.confidence}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
