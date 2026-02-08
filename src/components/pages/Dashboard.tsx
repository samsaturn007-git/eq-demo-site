"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { StatCard } from "@/components/StatCard";
import { StatCardSkeleton } from "@/components/Skeleton";
import { useApp } from "@/context/AppContext";
import { useRandomInterval } from "@/hooks/useAutoUpdate";
import {
  TrendingUp,
  Users,
  MessageSquare,
  Bell,
  Zap,
  Plus,
  CheckCircle,
  Eye,
  BarChart3,
  ArrowRight,
  Sparkles,
  Clock,
  Target,
  ChevronRight,
  Activity,
  Lightbulb,
  ArrowUpRight,
  Megaphone,
  Check,
  Circle,
  X,
} from "lucide-react";

interface ActivityItem {
  id: number;
  icon: string;
  iconColor: string;
  text: string;
  timestamp: string;
  type?: "success" | "info" | "warning" | "neutral";
}

// Activity icons as SVG components for better accessibility
const activityIcons: Record<string, React.ElementType> = {
  user: Users,
  message: MessageSquare,
  check: CheckCircle,
  ai: Sparkles,
  eye: Eye,
  money: TrendingUp,
};

const initialActivities: ActivityItem[] = [
  {
    id: 1,
    icon: "user",
    iconColor: "#10b981",
    text: "Creator Ananya Shah posted your Kurti reel",
    timestamp: "2 min ago",
    type: "success",
  },
  {
    id: 2,
    icon: "message",
    iconColor: "#22c55e",
    text: "New customer inquiry via WhatsApp",
    timestamp: "15 min ago",
    type: "info",
  },
  {
    id: 3,
    icon: "check",
    iconColor: "#10b981",
    text: "Campaign #51 completed - ₹8,400 in sales",
    timestamp: "1 hour ago",
    type: "success",
  },
  {
    id: 4,
    icon: "ai",
    iconColor: "#6366f1",
    text: "AI matched 2 new creators for Coffee products",
    timestamp: "2 hours ago",
    type: "info",
  },
  {
    id: 5,
    icon: "eye",
    iconColor: "#8b5cf6",
    text: "Sneha Mehta's beauty reel got 2.3K views",
    timestamp: "3 hours ago",
    type: "neutral",
  },
  {
    id: 6,
    icon: "money",
    iconColor: "#10b981",
    text: "Payment of ₹4,200 processed",
    timestamp: "4 hours ago",
    type: "success",
  },
];

const newActivities = [
  {
    icon: "check",
    iconColor: "#f59e0b",
    text: "New order received for Artisan Coffee",
    timestamp: "Just now",
    type: "info" as const,
  },
  {
    icon: "eye",
    iconColor: "#ec4899",
    text: "Campaign #52 reached 1,000 views",
    timestamp: "Just now",
    type: "success" as const,
  },
  {
    icon: "message",
    iconColor: "#22c55e",
    text: "Customer Priya replied on WhatsApp",
    timestamp: "Just now",
    type: "info" as const,
  },
  {
    icon: "check",
    iconColor: "#f59e0b",
    text: "New 5-star review on Lip Butter",
    timestamp: "Just now",
    type: "success" as const,
  },
];

const insights = [
  {
    id: 1,
    icon: TrendingUp,
    iconBg: "from-emerald-500/20 to-cyan-500/20",
    iconColor: "text-emerald-400",
    title: "Trending Product",
    text: "Artisan Coffee Blend is trending — 40% demand spike predicted this week based on Instagram activity",
    accentColor: "emerald",
    borderColor: "border-emerald-500/30",
  },
  {
    id: 2,
    icon: Users,
    iconBg: "from-indigo-500/20 to-violet-500/20",
    iconColor: "text-indigo-400",
    title: "Creator Matches",
    text: "3 new creator matches ready for approval across Food, Beauty, and Home verticals",
    accentColor: "indigo",
    borderColor: "border-indigo-500/30",
  },
  {
    id: 3,
    icon: MessageSquare,
    iconBg: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
    title: "Attention Needed",
    text: "2 conversations need human attention — AI confidence below threshold",
    accentColor: "amber",
    borderColor: "border-amber-500/30",
  },
  {
    id: 4,
    icon: Target,
    iconBg: "from-violet-500/20 to-pink-500/20",
    iconColor: "text-violet-400",
    title: "Seasonal Opportunity",
    text: "Diwali season approaching — consider expanding Ethnic Wear and Home Decor stock",
    accentColor: "violet",
    borderColor: "border-violet-500/30",
  },
];

const quickActions = [
  {
    label: "Add Product",
    description: "List a new item",
    icon: Plus,
    page: "products" as const,
    color: "from-indigo-500 to-violet-500",
  },
  {
    label: "Approve Match",
    description: "Review creators",
    icon: CheckCircle,
    page: "creators" as const,
    color: "from-emerald-500 to-cyan-500",
  },
  {
    label: "View Chats",
    description: "Customer messages",
    icon: MessageSquare,
    page: "conversations" as const,
    color: "from-cyan-500 to-blue-500",
  },
  {
    label: "Analytics",
    description: "View insights",
    icon: BarChart3,
    page: "analytics" as const,
    color: "from-violet-500 to-pink-500",
  },
];

// Getting started steps for new users
const gettingStartedSteps = [
  {
    id: 1,
    title: "Add your first product",
    description: "List products you want creators to promote",
    icon: Plus,
    page: "products" as const,
    completed: true,
  },
  {
    id: 2,
    title: "Review AI matches",
    description: "Approve creators matched to your products",
    icon: Users,
    page: "creators" as const,
    completed: true,
  },
  {
    id: 3,
    title: "Start a campaign",
    description: "Launch your first creator campaign",
    icon: Megaphone,
    page: "campaigns" as const,
    completed: false,
  },
  {
    id: 4,
    title: "Connect WhatsApp",
    description: "Enable AI-powered customer support",
    icon: MessageSquare,
    page: "settings" as const,
    completed: true,
  },
];

export function Dashboard() {
  const { setCurrentPage, addToast, user } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [activities, setActivities] = useState(initialActivities);
  const [conversationsToday, setConversationsToday] = useState(24);
  const [mounted, setMounted] = useState(false);
  const [hoveredInsight, setHoveredInsight] = useState<number | null>(null);
  const [hoveredAction, setHoveredAction] = useState<number | null>(null);
  const [showGettingStarted, setShowGettingStarted] = useState(true);

  // Calculate getting started progress
  const completedSteps = gettingStartedSteps.filter(s => s.completed).length;
  const progressPercent = (completedSteps / gettingStartedSteps.length) * 100;

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useRandomInterval(
    () => {
      const newActivity =
        newActivities[Math.floor(Math.random() * newActivities.length)];
      setActivities((prev) => [
        { ...newActivity, id: Date.now() },
        ...prev.slice(0, 5),
      ]);
    },
    30000,
    45000,
    !isLoading,
  );

  useRandomInterval(
    () => {
      setConversationsToday((prev) => prev + 1);
    },
    45000,
    60000,
    !isLoading,
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Welcome Header */}
      <div
        className={`mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary font-display heading-tight mb-2">
              {getGreeting()}, {user?.name || "there"}
            </h1>
            <p className="text-text-secondary flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Here&apos;s what&apos;s happening with your business today
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage("campaigns")}
              className="btn btn-primary group"
            >
              <Plus className="w-4 h-4" />
              New Campaign
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Getting Started Section - For new users */}
      {showGettingStarted && completedSteps < gettingStartedSteps.length && (
        <div
          className={`mb-8 transition-all duration-700 delay-75 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 rounded-full blur-3xl" />

            {/* Header */}
            <div className="relative flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                  <h2 className="text-lg font-semibold text-text-primary font-display">
                    Getting Started
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {completedSteps}/{gettingStartedSteps.length} completed
                  </span>
                </div>
                <p className="text-sm text-text-secondary">
                  Complete these steps to get the most out of Equator
                </p>
              </div>
              <button
                onClick={() => setShowGettingStarted(false)}
                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
                aria-label="Dismiss getting started guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="relative h-2 bg-bg-tertiary rounded-full mb-6 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Steps */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gettingStartedSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentPage(step.page)}
                  className={`
                    group relative p-4 rounded-xl text-left transition-all duration-300 cursor-pointer
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary
                    ${step.completed
                      ? "bg-success/5 border border-success/20 hover:border-success/40"
                      : "bg-bg-secondary border border-border hover:border-accent-primary/30 hover:-translate-y-1"
                    }
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={`${step.title} - ${step.completed ? "Completed" : "Click to start"}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`
                        w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300
                        ${step.completed
                          ? "bg-success/20"
                          : "bg-bg-tertiary group-hover:bg-accent-primary/20"
                        }
                      `}
                    >
                      {step.completed ? (
                        <Check className="w-5 h-5 text-success" />
                      ) : (
                        <step.icon className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium mb-1 ${step.completed ? "text-success" : "text-text-primary"}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-text-muted line-clamp-2">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {!step.completed && (
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4 text-accent-primary" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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
              title="Monthly Revenue"
              value={124500}
              format="currency"
              trend={23}
              trendLabel="+23% vs last month"
              icon={TrendingUp}
              iconColor="#10b981"
              delay={0}
            />
            <StatCard
              title="Active Creators"
              value={7}
              trend={2}
              trendLabel="+2 this week"
              icon={Users}
              iconColor="#6366f1"
              delay={100}
            />
            <StatCard
              title="Conversations Today"
              value={conversationsToday}
              trendLabel="80% handled by AI"
              icon={MessageSquare}
              iconColor="#06b6d4"
              delay={200}
            />
            <StatCard
              title="Pending Approvals"
              value={3}
              trendLabel="Needs attention"
              icon={Bell}
              iconColor="#f59e0b"
              delay={300}
            />
          </>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* AI Insights Panel */}
        <div
          className={`lg:col-span-7 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="glass-card rounded-2xl p-6 h-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Image
                    src="/images/eq_image.jpeg"
                    alt="Equator"
                    width={40}
                    height={40}
                    className="rounded-xl object-cover"
                    priority
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-bg-primary animate-pulse" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-text-primary font-display">
                    AI Insights
                  </h2>
                  <p className="text-xs text-text-muted flex items-center gap-1">
                    Powered by
                    <Image
                      src="/images/eq_long_logo.jpeg"
                      alt="Equator"
                      width={55}
                      height={16}
                      className="object-contain"
                      priority
                    />
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  Live
                </span>
              </div>
            </div>

            {/* Insights List */}
            <div className="space-y-3">
              {insights.map((insight, index) => (
                <div
                  key={insight.id}
                  onMouseEnter={() => setHoveredInsight(insight.id)}
                  onMouseLeave={() => setHoveredInsight(null)}
                  className={`
                    group relative flex items-start gap-4 p-4 rounded-xl
                    bg-gradient-to-r from-bg-secondary/80 to-bg-secondary/40
                    border border-border hover:border-${insight.accentColor}-500/30
                    transition-all duration-300 cursor-pointer
                    hover:translate-x-1 hover:shadow-lg
                    ${hoveredInsight === insight.id ? "shadow-lg" : ""}
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Left Accent */}
                  <div
                    className={`absolute left-0 top-4 bottom-4 w-1 rounded-full bg-gradient-to-b ${insight.iconBg} opacity-60 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${insight.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                  >
                    <insight.icon className={`w-5 h-5 ${insight.iconColor}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-semibold ${insight.iconColor} uppercase tracking-wider`}
                      >
                        {insight.title}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">
                      {insight.text}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0`}
                  >
                    <ChevronRight className="w-4 h-4 text-text-tertiary" />
                  </div>
                </div>
              ))}
            </div>

            {/* View All Link */}
            <button className="mt-5 flex items-center gap-2 text-sm font-medium text-accent-primary hover:text-accent-secondary transition-colors group">
              View All Insights
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Actions */}
          <div
            className={`transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-violet-400" />
                </div>
                <h2 className="text-lg font-semibold text-text-primary font-display">
                  Quick Actions
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Quick actions">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentPage(action.page);
                      if (action.page === "creators") {
                        addToast("Navigating to creator matches...", "info");
                      }
                    }}
                    onMouseEnter={() => setHoveredAction(index)}
                    onMouseLeave={() => setHoveredAction(null)}
                    className={`
                      group relative flex flex-col items-center justify-center gap-2 p-5 rounded-xl
                      bg-bg-secondary/80 border border-border cursor-pointer
                      hover:border-accent-primary/30 transition-all duration-300
                      hover:shadow-lg hover:-translate-y-1
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary
                    `}
                    aria-label={`${action.label}: ${action.description}`}
                  >
                    {/* Gradient on Hover */}
                    <div
                      className={`
                      absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      bg-gradient-to-br ${action.color}
                    `}
                      style={{ opacity: hoveredAction === index ? 0.1 : 0 }}
                    />

                    <div
                      className={`
                      w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                      bg-gradient-to-br ${action.color}
                      group-hover:scale-110 group-hover:shadow-lg
                    `}
                      style={{
                        boxShadow:
                          hoveredAction === index
                            ? `0 8px 24px rgba(99, 102, 241, 0.2)`
                            : "none",
                      }}
                    >
                      <action.icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <div className="text-center">
                      <span className="block text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                        {action.label}
                      </span>
                      <span className="block text-[10px] text-text-muted mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        {action.description}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div
            className={`transition-all duration-700 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-text-primary font-display">
                    Activity Feed
                  </h2>
                </div>
                <span className="text-xs text-text-muted bg-bg-tertiary px-2.5 py-1 rounded-full">
                  Live updates
                </span>
              </div>

              <div className="space-y-1 max-h-[360px] overflow-y-auto no-scrollbar" role="feed" aria-label="Recent activity">
                {activities.map((activity, index) => {
                  const IconComponent = activityIcons[activity.icon] || Activity;
                  return (
                    <div
                      key={activity.id}
                      className={`
                        group relative flex items-start gap-3 p-3 rounded-xl cursor-pointer
                        hover:bg-bg-secondary/80 transition-all duration-300
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary
                        ${index === 0 ? "animate-slide-in-right bg-accent-primary/5" : ""}
                      `}
                      role="article"
                      tabIndex={0}
                      aria-label={`${activity.text} - ${activity.timestamp}`}
                    >
                      {/* Activity Type Indicator */}
                      {index === 0 && (
                        <div className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-gradient-to-b from-accent-primary to-accent-secondary" />
                      )}

                      <div
                        className="flex-shrink-0 w-10 h-10 rounded-xl bg-bg-tertiary flex items-center justify-center group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: `${activity.iconColor}15` }}
                      >
                        <IconComponent
                          className="w-5 h-5"
                          style={{ color: activity.iconColor }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-secondary group-hover:text-text-primary transition-colors leading-relaxed">
                          {activity.text}
                        </p>
                        <p className="text-xs text-text-muted mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <time>{activity.timestamp}</time>
                        </p>
                      </div>
                      {index === 0 && (
                        <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-primary/20 text-accent-primary uppercase" aria-label="New activity">
                          New
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* View All */}
              <button className="mt-4 w-full py-3 rounded-xl border border-border text-sm font-medium text-text-secondary hover:text-text-primary hover:border-border-light hover:bg-bg-secondary/50 transition-all duration-300 flex items-center justify-center gap-2 group">
                View All Activity
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
