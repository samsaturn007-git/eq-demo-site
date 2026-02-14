"use client";

import { useState, useEffect } from "react";
import { campaigns, statusColors, type Campaign } from "@/data/campaigns";
import { avatarColors } from "@/data/creators";
import { Skeleton } from "@/components/Skeleton";
import { Modal } from "@/components/Modal";
import { useApp } from "@/context/AppContext";
import { renderProductIcon } from "@/lib/domain-icons";
import {
  Plus,
  Calendar,
  TrendingUp,
  Eye,
  MessageSquare,
  ShoppingCart,
  DollarSign,
  ArrowRight,
  Sparkles,
  Check,
  Clock,
  Play,
  Target,
  Megaphone,
  ChevronRight,
  Filter,
  MoreHorizontal,
  Zap,
} from "@/lib/icons";

type FilterStatus = "all" | "Running" | "Completed" | "Upcoming";

const filterConfig = {
  all: { label: "All Campaigns", color: "accent-primary" },
  Running: { label: "Running", color: "emerald" },
  Completed: { label: "Completed", color: "blue" },
  Upcoming: { label: "Upcoming", color: "amber" },
};

export function Campaigns() {
  const { addToast } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(
    null,
  );
  const [mounted, setMounted] = useState(false);
  const [hoveredCampaign, setHoveredCampaign] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredCampaigns = campaigns.filter(
    (c) => filter === "all" || c.status === filter,
  );

  const totalSales = campaigns.reduce((acc, c) => acc + c.sales, 0);
  const runningCount = campaigns.filter((c) => c.status === "Running").length;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight">
              Active Campaigns
            </h1>
            {runningCount > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-emerald-400">
                  {runningCount} Running
                </span>
              </div>
            )}
          </div>
          <p className="text-text-secondary">
            {campaigns.length} total campaigns generating ₹
            {totalSales.toLocaleString()} in sales
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-success/10 to-emerald-500/10 border border-success/20">
            <p className="text-xs text-text-muted mb-0.5">Total Generated</p>
            <p className="text-xl font-bold text-success">
              ₹{totalSales.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() =>
              addToast("New campaign creation coming soon!", "info")
            }
            className="btn btn-primary group"
          >
            <Plus className="w-5 h-5" />
            New Campaign
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        className={`flex flex-wrap gap-2 mb-8 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {(
          Object.entries(filterConfig) as [
            FilterStatus,
            typeof filterConfig.all,
          ][]
        ).map(([status, config]) => {
          const count =
            status === "all"
              ? campaigns.length
              : campaigns.filter((c) => c.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`
                relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                ${
                  filter === status
                    ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30"
                    : "bg-bg-secondary text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                }
              `}
            >
              <span className="flex items-center gap-2">
                {config.label}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs ${filter === status ? "bg-white/20" : "bg-bg-tertiary"}`}
                >
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Campaigns List */}
      <div
        className={`space-y-4 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <Skeleton className="w-14 h-14 rounded-xl" />
                  <div className="flex-1">
                    <Skeleton className="h-5 w-48 mb-2" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <Skeleton className="h-7 w-24 rounded-full" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            ))
          : filteredCampaigns.map((campaign, index) => (
              <div
                key={campaign.id}
                onClick={() => setSelectedCampaign(campaign)}
                onMouseEnter={() => setHoveredCampaign(campaign.id)}
                onMouseLeave={() => setHoveredCampaign(null)}
                className="group relative glass-card rounded-2xl p-5 cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-1 animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  style={{
                    background: `linear-gradient(135deg, ${statusColors[campaign.status]}10, transparent)`,
                  }}
                />

                <div className="relative flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                  {/* Campaign ID & Product */}
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className="relative w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${statusColors[campaign.status]}15`,
                      }}
                    >
                      {renderProductIcon(campaign.productIcon, "w-8 h-8 text-text-primary")}
                      {campaign.status === "Running" && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-bg-primary flex items-center justify-center">
                          <Play className="w-2.5 h-2.5 text-white fill-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-accent-primary bg-accent-primary/10 px-2 py-0.5 rounded-md">
                          #{campaign.id}
                        </span>
                        <h3 className="font-semibold text-white group-hover:text-accent-primary transition-colors">
                          {campaign.productName}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                          style={{
                            backgroundColor:
                              avatarColors[campaign.creatorAvatar],
                          }}
                        >
                          {campaign.creatorAvatar}
                        </div>
                        <span>{campaign.creatorName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div>
                    <span
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
                      style={{
                        backgroundColor: `${statusColors[campaign.status]}15`,
                        color: statusColors[campaign.status],
                        border: `1px solid ${statusColors[campaign.status]}30`,
                      }}
                    >
                      {campaign.status === "Running" && (
                        <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                      )}
                      {campaign.status === "Completed" && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                      {campaign.status === "Upcoming" && (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {campaign.status}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full lg:w-40">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-text-muted font-medium">
                        Progress
                      </span>
                      <span className="text-white font-semibold">
                        {campaign.progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${campaign.progress}%`,
                          backgroundColor: statusColors[campaign.status],
                        }}
                      />
                    </div>
                  </div>

                  {/* Sales */}
                  <div className="text-center lg:text-right">
                    <p className="text-xl font-bold text-success">
                      ₹{campaign.sales.toLocaleString()}
                    </p>
                    <p className="text-xs text-text-muted">Sales Generated</p>
                  </div>

                  {/* Date */}
                  <div className="hidden xl:flex items-center gap-2 text-sm text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span>{campaign.startDate}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-primary/10 text-accent-primary text-sm font-medium hover:bg-accent-primary hover:text-white transition-all duration-300">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </div>

      {/* Empty State */}
      {!isLoading && filteredCampaigns.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-2xl bg-bg-secondary flex items-center justify-center mx-auto mb-6">
            <Megaphone className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No campaigns found
          </h3>
          <p className="text-text-secondary mb-6">
            Try a different filter or create a new campaign
          </p>
          <button
            onClick={() => setFilter("all")}
            className="btn btn-secondary"
          >
            View all campaigns
          </button>
        </div>
      )}

      {/* Campaign Detail Modal */}
      <Modal
        isOpen={!!selectedCampaign}
        onClose={() => setSelectedCampaign(null)}
        title={`Campaign #${selectedCampaign?.id}`}
        size="xl"
      >
        {selectedCampaign && (
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start gap-5 mb-8">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${statusColors[selectedCampaign.status]}15`,
                }}
              >
                {renderProductIcon(selectedCampaign.productIcon, "w-10 h-10 text-text-primary")}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white font-display mb-2">
                  {selectedCampaign.productName}
                </h2>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor:
                          avatarColors[selectedCampaign.creatorAvatar],
                      }}
                    >
                      {selectedCampaign.creatorAvatar}
                    </div>
                    <span className="text-text-secondary">
                      {selectedCampaign.creatorName}
                    </span>
                  </div>
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
                    style={{
                      backgroundColor: `${statusColors[selectedCampaign.status]}15`,
                      color: statusColors[selectedCampaign.status],
                      border: `1px solid ${statusColors[selectedCampaign.status]}30`,
                    }}
                  >
                    {selectedCampaign.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Campaign Timeline */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-5">
                Campaign Timeline
              </h3>
              <div className="flex items-center justify-between relative">
                {/* Progress Line */}
                <div className="absolute top-5 left-5 right-5 h-1 bg-bg-tertiary rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full transition-all duration-700"
                    style={{ width: `${selectedCampaign.progress}%` }}
                  />
                </div>

                {[
                  "Matched",
                  "Briefed",
                  "Content Posted",
                  "Sales Generated",
                ].map((step, index) => {
                  const isCompleted =
                    selectedCampaign.progress >= (index + 1) * 25;
                  const isCurrent =
                    selectedCampaign.progress >= index * 25 &&
                    selectedCampaign.progress < (index + 1) * 25;
                  return (
                    <div
                      key={step}
                      className="flex flex-col items-center relative z-10"
                    >
                      <div
                        className={`
                          w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-500
                          ${
                            isCompleted
                              ? "bg-gradient-to-br from-success to-emerald-400 text-white shadow-lg shadow-success/30"
                              : isCurrent
                                ? "bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30 animate-pulse-soft"
                                : "bg-bg-tertiary text-text-muted"
                          }
                        `}
                      >
                        {isCompleted ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <span className="font-semibold">{index + 1}</span>
                        )}
                      </div>
                      <span
                        className={`text-xs text-center max-w-[80px] ${isCompleted || isCurrent ? "text-text-primary font-medium" : "text-text-muted"}`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content Brief */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-primary" />
                AI-Generated Content Brief
              </h3>
              <div className="p-5 rounded-xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 border border-accent-primary/20">
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedCampaign.brief}
                </p>
              </div>
            </div>

            {/* Sales Funnel */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-5 flex items-center gap-2">
                <Target className="w-4 h-4 text-accent-primary" />
                Sales Funnel
              </h3>
              <div className="space-y-4">
                {[
                  {
                    label: "Views",
                    value: selectedCampaign.views,
                    icon: Eye,
                    color: "#6366f1",
                  },
                  {
                    label: "Clicks",
                    value: selectedCampaign.clicks,
                    icon: TrendingUp,
                    color: "#8b5cf6",
                  },
                  {
                    label: "Inquiries",
                    value: selectedCampaign.inquiries,
                    icon: MessageSquare,
                    color: "#a855f7",
                  },
                  {
                    label: "Conversations",
                    value: selectedCampaign.conversations,
                    icon: MessageSquare,
                    color: "#c084fc",
                  },
                  {
                    label: "Sales",
                    value: selectedCampaign.salesCount,
                    icon: ShoppingCart,
                    color: "#10b981",
                  },
                ].map((item, index) => {
                  const maxValue = selectedCampaign.views;
                  const percentage = (item.value / maxValue) * 100;
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-32 flex items-center gap-2 text-sm text-text-secondary">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${item.color}20` }}
                        >
                          <Icon
                            className="w-4 h-4"
                            style={{ color: item.color }}
                          />
                        </div>
                        {item.label}
                      </div>
                      <div className="flex-1 h-10 bg-bg-tertiary rounded-xl overflow-hidden relative">
                        <div
                          className="h-full rounded-xl transition-all duration-700"
                          style={{
                            width: `${percentage}%`,
                            background: `linear-gradient(90deg, ${item.color}40, ${item.color}20)`,
                          }}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-white">
                          {item.value.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Card */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-success/10 to-emerald-500/5 border border-success/20 mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-success/20 flex items-center justify-center">
                    <DollarSign className="w-7 h-7 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary mb-1">
                      Total Revenue Generated
                    </p>
                    <p className="text-3xl font-bold text-success">
                      ₹{selectedCampaign.sales.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-text-secondary mb-1">
                    Conversion Rate
                  </p>
                  <p className="text-2xl font-bold text-white">
                    {(
                      (selectedCampaign.salesCount / selectedCampaign.views) *
                      100
                    ).toFixed(2)}
                    %
                  </p>
                </div>
              </div>
            </div>

            {/* AI Performance Analysis */}
            <div className="p-5 rounded-xl bg-bg-secondary border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-primary/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-accent-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-2">
                    AI Performance Analysis
                  </p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    This campaign outperformed average by{" "}
                    <span className="text-success font-semibold">34%</span> due
                    to creator&apos;s morning-routine content style matching
                    audience intent signals. Recommend continuing with similar
                    content themes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
