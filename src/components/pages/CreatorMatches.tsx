"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { creators, avatarColors, type Creator } from "@/data/creators";
import { CreatorCardSkeleton } from "@/components/Skeleton";
import { Modal } from "@/components/Modal";
import { ProgressRing } from "@/components/ProgressRing";
import { Confetti } from "@/components/Confetti";
import { useApp } from "@/context/AppContext";
import {
  Check,
  X,
  Eye,
  Users,
  TrendingUp,
  MapPin,
  Sparkles,
  Filter,
  Star,
  Heart,
  ArrowUpRight,
  Instagram,
  Play,
  Zap,
  Target,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type FilterStatus = "all" | "pending" | "active" | "completed";

export function CreatorMatches() {
  const { addToast } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [creatorsData, setCreatorsData] = useState(creators);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoveredCreator, setHoveredCreator] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredCreators = creatorsData.filter(
    (c) => filter === "all" || c.status === filter,
  );

  const pendingCount = creatorsData.filter(
    (c) => c.status === "pending",
  ).length;
  const activeCount = creatorsData.filter((c) => c.status === "active").length;

  const handleApprove = (creatorId: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCreatorsData((prev) =>
      prev.map((c) =>
        c.id === creatorId ? { ...c, status: "active" as const } : c,
      ),
    );
    setShowConfetti(true);
    addToast(
      "Creator approved! Campaign will start within 24 hours",
      "success",
    );
    setTimeout(() => setShowConfetti(false), 100);
  };

  const handleSkip = (creatorId: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCreatorsData((prev) => prev.filter((c) => c.id !== creatorId));
    addToast("Creator skipped", "info");
  };

  const filterTabs = [
    { id: "all" as const, label: "All Matches", count: creatorsData.length },
    { id: "pending" as const, label: "Pending", count: pendingCount },
    { id: "active" as const, label: "Active", count: activeCount },
    {
      id: "completed" as const,
      label: "Completed",
      count: creatorsData.filter((c) => c.status === "completed").length,
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
      <Confetti trigger={showConfetti} />

      {/* Header */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary font-display heading-tight">
              AI-Matched Creators
            </h1>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">
                AI Powered
              </span>
            </div>
          </div>
          <p className="text-text-secondary flex items-center gap-1">
            <Image
              src="/images/eq_long_logo.jpeg"
              alt="Equator"
              width={60}
              height={18}
              className="object-contain"
            />
            <span>AI found these creators based on your products and audience behavior</span>
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Target className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">{pendingCount}</p>
                <p className="text-xs text-text-muted">Awaiting Review</p>
              </div>
            </div>
          </div>
          <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">{activeCount}</p>
                <p className="text-xs text-text-muted">Active Collabs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        className={`flex flex-wrap gap-2 mb-8 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`
              relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
              ${
                filter === tab.id
                  ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30"
                  : "bg-bg-secondary text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
              }
            `}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${filter === tab.id ? "bg-white/20" : "bg-bg-tertiary"}`}
              >
                {tab.count}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Creators Grid */}
      <div
        className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <CreatorCardSkeleton key={i} />
            ))
          : filteredCreators.map((creator, index) => (
              <div
                key={creator.id}
                onClick={() => setSelectedCreator(creator)}
                onMouseEnter={() => setHoveredCreator(creator.id)}
                onMouseLeave={() => setHoveredCreator(null)}
                className={`
                group relative glass-card rounded-2xl p-6 cursor-pointer
                transition-all duration-500 hover:scale-[1.02]
                animate-fade-up
                ${creator.status === "active" ? "border-emerald-500/30 shadow-emerald-500/10" : ""}
              `}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Active Badge */}
                {creator.status === "active" && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-medium text-emerald-400">
                      Active
                    </span>
                  </div>
                )}

                {/* Avatar & Info */}
                <div className="relative flex items-center gap-4 mb-5">
                  <div className="relative">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: avatarColors[creator.avatar] }}
                    >
                      {creator.avatar}
                    </div>
                    {creator.status === "active" && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate group-hover:text-accent-primary transition-colors">
                      {creator.name}
                    </h3>
                    <p className="text-sm text-text-muted flex items-center gap-1">
                      <Instagram className="w-3.5 h-3.5" />
                      {creator.handle}
                    </p>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="relative flex items-center justify-between px-4 py-3 rounded-xl bg-bg-secondary/80 mb-5">
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">
                      {creator.followers}
                    </p>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider">
                      Followers
                    </p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="text-lg font-bold text-accent-primary">
                      {creator.engagement}%
                    </p>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider">
                      Engagement
                    </p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="text-lg font-bold text-success">
                      {creator.predictedConversion}%
                    </p>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider">
                      Est. Conv.
                    </p>
                  </div>
                </div>

                {/* Match Score Ring */}
                <div className="relative flex justify-center mb-5">
                  <div className="relative">
                    <ProgressRing
                      progress={creator.matchScore}
                      size={90}
                      color="#6366f1"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-xs text-text-muted">Match</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Styles */}
                <div className="relative flex flex-wrap gap-1.5 justify-center mb-5">
                  {creator.styles.slice(0, 3).map((style) => (
                    <span
                      key={style}
                      className="px-2.5 py-1 bg-bg-tertiary rounded-lg text-xs text-text-secondary border border-border"
                    >
                      {style}
                    </span>
                  ))}
                  {creator.styles.length > 3 && (
                    <span className="px-2.5 py-1 bg-bg-tertiary rounded-lg text-xs text-text-muted">
                      +{creator.styles.length - 3}
                    </span>
                  )}
                </div>

                {/* Matched Products */}
                <p className="relative text-center text-xs text-text-muted mb-5">
                  Matched to:{" "}
                  <span className="text-text-secondary">
                    {creator.matchedProducts.slice(0, 2).join(", ")}
                  </span>
                </p>

                {/* Actions */}
                {creator.status === "pending" ? (
                  <div className="relative flex gap-2">
                    <button
                      onClick={(e) => handleApprove(creator.id, e)}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-medium text-sm hover:shadow-lg hover:shadow-accent-primary/30 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={(e) => setSelectedCreator(creator)}
                      className="p-3 rounded-xl bg-bg-tertiary text-text-secondary hover:text-white hover:bg-bg-elevated transition-all duration-300"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleSkip(creator.id, e)}
                      className="p-3 rounded-xl bg-bg-tertiary text-text-muted hover:text-error hover:bg-error/10 transition-all duration-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative flex justify-center">
                    <span className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-sm font-medium border border-emerald-500/20">
                      <Check className="w-4 h-4" />
                      {creator.status === "active"
                        ? "Active Collaboration"
                        : "Completed"}
                    </span>
                  </div>
                )}
              </div>
            ))}
      </div>

      {/* Empty State */}
      {!isLoading && filteredCreators.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-2xl bg-bg-secondary flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No creators found
          </h3>
          <p className="text-text-secondary mb-6">
            Try a different filter to see more matches
          </p>
          <button
            onClick={() => setFilter("all")}
            className="btn btn-secondary"
          >
            View all matches
          </button>
        </div>
      )}

      {/* Creator Profile Modal */}
      <Modal
        isOpen={!!selectedCreator}
        onClose={() => setSelectedCreator(null)}
        title={selectedCreator?.name}
        size="xl"
      >
        {selectedCreator && (
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start gap-6 mb-8">
              <div className="relative">
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-2xl"
                  style={{
                    backgroundColor: avatarColors[selectedCreator.avatar],
                  }}
                >
                  {selectedCreator.avatar}
                </div>
                {selectedCreator.status === "active" && (
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 border-4 border-bg-primary flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-white font-display">
                    {selectedCreator.name}
                  </h2>
                  <span className="text-text-muted">
                    {selectedCreator.handle}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-text-muted" />
                    <span className="text-white font-semibold">
                      {selectedCreator.followers}
                    </span>
                    <span className="text-text-muted">Followers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-text-muted" />
                    <span className="text-white font-semibold">
                      {selectedCreator.engagement}%
                    </span>
                    <span className="text-text-muted">Engagement</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-text-muted" />
                    <span className="text-success font-semibold">
                      ₹{selectedCreator.salesDriven.toLocaleString()}
                    </span>
                    <span className="text-text-muted">Sales Driven</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`badge ${selectedCreator.status === "active" ? "badge-success" : selectedCreator.status === "pending" ? "badge-warning" : "badge-info"}`}
                  >
                    {selectedCreator.status}
                  </span>
                </div>
              </div>
              <div className="text-center">
                <ProgressRing
                  progress={selectedCreator.creatorScore}
                  size={80}
                  color="#8b5cf6"
                />
                <p className="text-xs text-text-muted mt-2">Creator Score</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Age Demographics */}
              <div className="p-5 rounded-xl bg-bg-secondary border border-border">
                <h3 className="text-sm font-semibold text-text-secondary mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-accent-primary" />
                  Audience Age
                </h3>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={selectedCreator.audienceAge}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {selectedCreator.audienceAge.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd"][
                                index
                              ]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0f172a",
                          border: "1px solid rgba(148,163,184,0.2)",
                          borderRadius: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {selectedCreator.audienceAge.map((item, index) => (
                    <span
                      key={item.name}
                      className="text-xs text-text-tertiary flex items-center gap-1.5"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: [
                            "#6366f1",
                            "#8b5cf6",
                            "#a78bfa",
                            "#c4b5fd",
                          ][index],
                        }}
                      />
                      {item.name}: {item.value}%
                    </span>
                  ))}
                </div>
              </div>

              {/* Location Demographics */}
              <div className="p-5 rounded-xl bg-bg-secondary border border-border">
                <h3 className="text-sm font-semibold text-text-secondary mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent-primary" />
                  Audience Location
                </h3>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={selectedCreator.audienceLocation}
                      layout="vertical"
                    >
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={70}
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0f172a",
                          border: "1px solid rgba(148,163,184,0.2)",
                          borderRadius: "12px",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        fill="#6366f1"
                        radius={[0, 6, 6, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Content Styles */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-4 flex items-center gap-2">
                <Play className="w-4 h-4 text-accent-primary" />
                Content Styles
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedCreator.styles.map((style) => (
                  <span
                    key={style}
                    className="px-4 py-2.5 bg-accent-primary/10 text-accent-primary rounded-xl text-sm font-medium border border-accent-primary/20"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </div>

            {/* Matched Products */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent-primary" />
                Matched Products
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedCreator.matchedProducts.map((product) => (
                  <span
                    key={product}
                    className="px-4 py-2.5 bg-bg-tertiary text-text-secondary rounded-xl text-sm border border-border"
                  >
                    {product}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            {selectedCreator.status === "pending" && (
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    handleApprove(selectedCreator.id);
                    setSelectedCreator(null);
                  }}
                  className="flex-1 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/30 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Approve for Campaign
                </button>
                <button
                  onClick={() => {
                    handleSkip(selectedCreator.id);
                    setSelectedCreator(null);
                  }}
                  className="px-8 py-4 rounded-xl bg-bg-tertiary text-text-secondary font-semibold hover:text-error hover:bg-error/10 border border-border transition-all duration-300 flex items-center gap-2"
                >
                  <X className="w-5 h-5" />
                  Skip
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
