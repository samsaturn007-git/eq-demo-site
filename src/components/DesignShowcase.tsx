'use client';

import {
  Brain,
  Sparkles,
  TrendingUp,
  Users,
  MessageSquare,
  ShoppingBag,
  Zap,
  Target,
} from 'lucide-react';
import EnhancedStatCard, { StatCardGrid, MetricCard } from './EnhancedStatCard';
import HolographicCard, { NeuralCard, GradientMeshCard } from './HolographicCard';
import AIStatusIndicator, {
  AIConfidenceBar,
  AIBadge,
  TypingIndicator,
} from './AIStatusIndicator';
import NeuralLoader, {
  SkeletonLoader,
  LoadingDots,
  ProgressRing,
  PulseLoader,
  DataStreamLoader,
} from './NeuralLoader';

export default function DesignShowcase() {
  return (
    <div className="min-h-screen bg-black p-8 space-y-12 gradient-orb">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-5xl font-bold text-white font-display">
            <span className="gradient-text neon-glow">Agentic AI</span> Design System
          </h1>
          <p className="text-xl text-white/60">
            Next-generation UI components with neural network aesthetics
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <AIBadge>AI Powered</AIBadge>
            <AIBadge shimmer={false}>Neural Design</AIBadge>
          </div>
        </div>

        {/* AI Status Indicators */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">AI Status Indicators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NeuralCard>
              <AIStatusIndicator status="thinking" />
            </NeuralCard>
            <NeuralCard>
              <AIStatusIndicator status="active" />
            </NeuralCard>
            <NeuralCard>
              <AIStatusIndicator status="idle" />
            </NeuralCard>
          </div>
        </section>

        {/* Enhanced Stat Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Enhanced Statistics</h2>
          <StatCardGrid>
            <EnhancedStatCard
              title="Total Revenue"
              value="₹2.4L"
              icon={TrendingUp}
              trend={{ value: 12.5, isPositive: true }}
              aiPowered
              variant="holographic"
            />
            <EnhancedStatCard
              title="Active Creators"
              value="47"
              icon={Users}
              trend={{ value: 8.2, isPositive: true }}
              variant="gradient"
            />
            <EnhancedStatCard
              title="AI Conversations"
              value="1,234"
              icon={MessageSquare}
              subtitle="80% handled by AI"
              variant="neural"
              aiPowered
            />
            <EnhancedStatCard
              title="Campaigns"
              value="23"
              icon={Target}
              trend={{ value: 15.3, isPositive: true }}
              variant="default"
            />
          </StatCardGrid>
        </section>

        {/* Holographic Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Holographic Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <HolographicCard>
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-pink-400" />
                <h3 className="text-lg font-semibold text-white">AI Insights</h3>
              </div>
              <p className="text-white/70 mb-4">
                Our AI analyzed 1,234 conversations this week with 92% accuracy.
              </p>
              <AIConfidenceBar confidence={92} />
            </HolographicCard>

            <GradientMeshCard>
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">Smart Matching</h3>
              </div>
              <p className="text-white/70 mb-4">
                3 new creator matches with 85%+ compatibility scores.
              </p>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500" />
              </div>
            </GradientMeshCard>

            <NeuralCard>
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-8 h-8 text-yellow-400" />
                <h3 className="text-lg font-semibold text-white">Live Activity</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Orders</span>
                  <span className="text-sm font-semibold text-white">+12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Messages</span>
                  <span className="text-sm font-semibold text-white">+47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Visitors</span>
                  <span className="text-sm font-semibold text-white">+234</span>
                </div>
              </div>
            </NeuralCard>
          </div>
        </section>

        {/* Loading States */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Loading States</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NeuralCard>
              <h3 className="text-lg font-semibold text-white mb-4">Neural Loader</h3>
              <div className="flex justify-center">
                <NeuralLoader size="md" />
              </div>
            </NeuralCard>

            <NeuralCard>
              <h3 className="text-lg font-semibold text-white mb-4">Progress Ring</h3>
              <div className="flex justify-center">
                <ProgressRing progress={75} size={100} />
              </div>
            </NeuralCard>

            <NeuralCard>
              <h3 className="text-lg font-semibold text-white mb-4">Pulse Loader</h3>
              <div className="flex justify-center py-8">
                <PulseLoader />
              </div>
            </NeuralCard>
          </div>
        </section>

        {/* AI Conversation Example */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">AI Conversation UI</h2>
          <HolographicCard>
            <div className="space-y-4">
              {/* Customer Message */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-xs font-bold text-white">
                  A
                </div>
                <div className="flex-1">
                  <div className="glass-card rounded-2xl rounded-tl-none p-4">
                    <p className="text-white/90">
                      Kya silk kurta available hai? Price kya hai?
                    </p>
                  </div>
                  <p className="text-xs text-white/40 mt-1">2 mins ago</p>
                </div>
              </div>

              {/* AI Typing */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="glass-card rounded-2xl rounded-tl-none p-4">
                    <TypingIndicator />
                  </div>
                </div>
              </div>

              {/* AI Response */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="glass-card rounded-2xl rounded-tl-none p-4 border border-pink-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AIBadge>AI Response</AIBadge>
                    </div>
                    <p className="text-white/90 mb-3">
                      Haan! Handwoven Silk Kurta available hai. Price is ₹2,499 and we have 25 pieces in stock. Chahiye? 😊
                    </p>
                    <AIConfidenceBar confidence={94} />
                  </div>
                  <p className="text-xs text-white/40 mt-1">Just now • AI Powered</p>
                </div>
              </div>
            </div>
          </HolographicCard>
        </section>

        {/* Metric Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Compact Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              label="Conversion Rate"
              value="3.2%"
              change="+0.5%"
              icon={TrendingUp}
            />
            <MetricCard
              label="Avg. Order Value"
              value="₹1,847"
              change="+₹234"
              icon={ShoppingBag}
            />
            <MetricCard
              label="Response Time"
              value="1.2s"
              change="-0.3s"
            />
            <MetricCard
              label="AI Accuracy"
              value="94%"
              change="+2%"
              icon={Brain}
            />
          </div>
        </section>

        {/* Data Stream Example */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Data Stream Animation</h2>
          <HolographicCard>
            <DataStreamLoader />
          </HolographicCard>
        </section>

        {/* Skeleton Loaders */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Skeleton Loaders</h2>
          <div className="space-y-4">
            <SkeletonLoader className="h-20 w-full" />
            <div className="grid grid-cols-3 gap-4">
              <SkeletonLoader className="h-32" />
              <SkeletonLoader className="h-32" />
              <SkeletonLoader className="h-32" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
