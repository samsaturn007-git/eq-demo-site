'use client';

import { useState, useEffect } from 'react';
import { StatCard } from '@/components/StatCard';
import { StatCardSkeleton, ChartSkeleton } from '@/components/Skeleton';
import { ProgressRing } from '@/components/ProgressRing';
import { Modal } from '@/components/Modal';
import { useApp } from '@/context/AppContext';
import { creatorEarnings } from '@/data/analytics';
import { campaigns } from '@/data/campaigns';
import { renderProductIcon, type ProductIconKey } from '@/lib/domain-icons';
import { Wallet, Briefcase, CheckCircle, Star, TrendingUp, Calendar, ArrowRight, Check, X } from "@/lib/icons";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Opportunity {
  id: number;
  businessName: string;
  product: string;
  productIcon: ProductIconKey;
  category: string;
  estimatedEarning: number;
  matchScore: number;
  deadline: string;
}

interface ActiveCollab {
  id: number;
  businessName: string;
  product: string;
  productIcon: ProductIconKey;
  progress: number;
  earning: number;
  status: string;
}

const opportunities: Opportunity[] = [
  { id: 1, businessName: 'Mumbai Ethnic Wear', product: 'Printed Cotton Kurti', productIcon: 'fashion', category: 'Fashion', estimatedEarning: 2500, matchScore: 94, deadline: '5 days left' },
  { id: 2, businessName: 'Brew Masters', product: 'Artisan Coffee Blend', productIcon: 'food_bev', category: 'Food & Bev', estimatedEarning: 1800, matchScore: 88, deadline: '3 days left' },
];

const activeCollabs: ActiveCollab[] = [
  { id: 51, businessName: 'Mumbai Ethnic Wear', product: 'Ethnic Fusion Dress', productIcon: 'fashion', progress: 65, earning: 3200, status: 'Content Posted' },
  { id: 48, businessName: 'Home Essentials', product: 'Handwoven Table Runner', productIcon: 'home_living', progress: 42, earning: 1800, status: 'Creating Content' },
  { id: 45, businessName: 'Kerala Spices', product: 'Organic Spice Kit', productIcon: 'food_bev', progress: 78, earning: 2100, status: 'Content Posted' },
];

export function CreatorDashboard() {
  const { addToast, setCurrentPage } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [opportunitiesList, setOpportunitiesList] = useState(opportunities);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = (id: number) => {
    setOpportunitiesList(prev => prev.filter(o => o.id !== id));
    addToast('Opportunity accepted! Check your briefs.', 'success');
    setSelectedOpportunity(null);
  };

  const handlePass = (id: number) => {
    setOpportunitiesList(prev => prev.filter(o => o.id !== id));
    addToast('Opportunity passed', 'info');
    setSelectedOpportunity(null);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
              title="Monthly Earnings"
              value={28400}
              format="currency"
              trend={18}
              trendLabel="vs last month"
              icon={Wallet}
              iconColor="#10b981"
              delay={0}
            />
            <StatCard
              title="Active Collabs"
              value={3}
              trendLabel="2 content pending"
              icon={Briefcase}
              iconColor="#6366f1"
              delay={100}
            />
            <StatCard
              title="Completed This Month"
              value={5}
              trend={25}
              icon={CheckCircle}
              iconColor="#8b5cf6"
              delay={200}
            />
            <StatCard
              title="Creator Score"
              value={87}
              trendLabel="Top 15% creators"
              icon={Star}
              iconColor="#f59e0b"
              delay={300}
            />
          </>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* New Opportunities */}
        <div className="lg:col-span-2">
          <div className="card p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">New Opportunities</h2>
              {opportunitiesList.length > 0 && (
                <span className="badge badge-info">{opportunitiesList.length} new</span>
              )}
            </div>

            {isLoading ? (
              <div className="space-y-4">
                <div className="h-24 animate-shimmer rounded-xl" />
                <div className="h-24 animate-shimmer rounded-xl" />
              </div>
            ) : opportunitiesList.length > 0 ? (
              <div className="space-y-4">
                {opportunitiesList.map((opp, index) => (
                  <div
                    key={opp.id}
                    className="p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        {renderProductIcon(opp.productIcon, 'w-6 h-6 text-text-secondary')}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-white">{opp.product}</h3>
                        <p className="text-sm text-gray-400">{opp.businessName} • {opp.category}</p>
                      </div>
                      <div className="text-center">
                        <ProgressRing progress={opp.matchScore} size={50} strokeWidth={4} />
                        <p className="text-xs text-gray-500 mt-1">Match</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-400">₹{opp.estimatedEarning.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">{opp.deadline}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAccept(opp.id)}
                          className="btn btn-primary py-2 px-4"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handlePass(opp.id)}
                          className="btn btn-ghost py-2 px-3"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400">No new opportunities at the moment</p>
                <p className="text-sm text-gray-500 mt-1">Check back later for new brand matches</p>
              </div>
            )}
          </div>

          {/* Active Collaborations */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">Active Collaborations</h2>
              <button
                onClick={() => setCurrentPage('creator-collaborations')}
                className="text-sm text-indigo-400 hover:text-indigo-300"
              >
                View All →
              </button>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                <div className="h-20 animate-shimmer rounded-xl" />
                <div className="h-20 animate-shimmer rounded-xl" />
              </div>
            ) : (
              <div className="space-y-4">
                {activeCollabs.map((collab, index) => (
                  <div
                    key={collab.id}
                    className="p-4 bg-white/5 rounded-xl animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        {renderProductIcon(collab.productIcon, 'w-5 h-5 text-text-secondary')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-indigo-400">#{collab.id}</span>
                          <h3 className="font-medium text-white text-sm">{collab.product}</h3>
                        </div>
                        <p className="text-xs text-gray-500">{collab.businessName}</p>
                      </div>
                      <div className="w-24">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-gray-400">{collab.status}</span>
                          <span className="text-white">{collab.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${collab.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-400">₹{collab.earning.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Est. earning</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Earnings Chart */}
        <div className="lg:col-span-1">
          {isLoading ? (
            <ChartSkeleton />
          ) : (
            <div className="card p-6 animate-fade-up">
              <h2 className="text-lg font-semibold text-white mb-6">Earnings (Last 6 Months)</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={creatorEarnings}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                      dataKey="month"
                      stroke="#64748b"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickFormatter={(value) => `₹${value / 1000}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a2035',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px'
                      }}
                      formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Earnings']}
                    />
                    <Bar dataKey="earnings" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 p-4 bg-green-500/10 rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Lifetime Earnings</p>
                    <p className="text-2xl font-bold text-green-400">₹1,64,200</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-400 opacity-50" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
