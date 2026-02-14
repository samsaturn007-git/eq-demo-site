'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Skeleton } from '@/components/Skeleton';
import { renderProductIcon, type ProductIconKey } from '@/lib/domain-icons';
import { Check, Clock, AlertCircle, FileText, Calendar, DollarSign } from "@/lib/icons";

interface Brief {
  id: number;
  campaignId: number;
  businessName: string;
  product: string;
  productIcon: ProductIconKey;
  brief: string;
  dos: string[];
  donts: string[];
  estimatedEarning: number;
  deadline: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'approved';
}

const briefs: Brief[] = [
  {
    id: 1,
    campaignId: 51,
    businessName: 'Mumbai Ethnic Wear',
    product: 'Printed Cotton Kurti',
    productIcon: 'fashion',
    brief: 'Create a 30-second reel showing 3 ways to style our Printed Cotton Kurti for college and casual outings. Showcase the fabric quality and comfort. Focus on relatable, everyday styling that resonates with college students and young working professionals.',
    dos: [
      'Show the kurti in natural daylight',
      'Include close-up shots of the fabric texture',
      'Demonstrate styling with different accessories',
      'Use trending audio that fits the vibe',
    ],
    donts: [
      'No direct competitor mentions',
      'Avoid overly edited filters',
      'Don\'t use copyrighted music',
    ],
    estimatedEarning: 3200,
    deadline: 'Feb 8, 2025',
    status: 'in_progress',
  },
  {
    id: 2,
    campaignId: 48,
    businessName: 'Home Essentials',
    product: 'Handwoven Table Runner',
    productIcon: 'home_living',
    brief: 'Create a home styling video showcasing our Handwoven Table Runner in a dining setup. Highlight the artisan craftsmanship and traditional patterns. Show how it transforms a regular dining table into something special.',
    dos: [
      'Feature the table runner in a well-lit dining area',
      'Show styling with plates, flowers, or candles',
      'Mention the handcrafted, artisan nature',
      'Include a \"before and after\" transformation',
    ],
    donts: [
      'Don\'t place heavy items directly on the runner',
      'Avoid cluttered backgrounds',
      'No harsh artificial lighting',
    ],
    estimatedEarning: 1800,
    deadline: 'Feb 12, 2025',
    status: 'pending',
  },
  {
    id: 3,
    campaignId: 45,
    businessName: 'Kerala Spices',
    product: 'Organic Spice Kit',
    productIcon: 'food_bev',
    brief: 'Create a cooking video using spices from our Organic Spice Kit. Make a traditional Kerala dish and highlight the freshness and aroma. Show the packaging and individual spices before using them.',
    dos: [
      'Start with unboxing the spice kit',
      'Show close-ups of the spice colors and textures',
      'Cook a simple but authentic dish',
      'Mention the organic certification',
    ],
    donts: [
      'Don\'t rush through the cooking process',
      'Avoid using additional store-bought spices',
      'No negative comparisons to other brands',
    ],
    estimatedEarning: 2100,
    deadline: 'Feb 5, 2025',
    status: 'submitted',
  },
];

const statusConfig = {
  pending: { label: 'Not Started', color: '#f59e0b', icon: Clock },
  in_progress: { label: 'In Progress', color: '#6366f1', icon: FileText },
  submitted: { label: 'Submitted', color: '#8b5cf6', icon: Check },
  approved: { label: 'Approved', color: '#10b981', icon: Check },
};

export function CreatorBriefs() {
  const { addToast } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [briefsList, setBriefsList] = useState(briefs);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleMarkDone = (id: number) => {
    setBriefsList(prev =>
      prev.map(b => b.id === id ? { ...b, status: 'submitted' as const } : b)
    );
    addToast('Content marked as submitted! Awaiting brand approval.', 'success');
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white heading-tight mb-2">Content Briefs</h1>
        <p className="text-gray-400">AI-generated briefs for your active collaborations</p>
      </div>

      <div className="space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-4 mb-4">
                <Skeleton className="w-14 h-14 rounded-xl" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-48 mb-2" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <Skeleton className="h-24 w-full rounded-lg mb-4" />
              <Skeleton className="h-10 w-32" />
            </div>
          ))
        ) : (
          briefsList.map((brief, index) => {
            const StatusIcon = statusConfig[brief.status].icon;
            return (
              <div
                key={brief.id}
                className="card p-6 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center">
                      {renderProductIcon(brief.productIcon, 'w-8 h-8 text-text-secondary')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-indigo-400">Campaign #{brief.campaignId}</span>
                        <span
                          className="px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1"
                          style={{
                            backgroundColor: `${statusConfig[brief.status].color}20`,
                            color: statusConfig[brief.status].color
                          }}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[brief.status].label}
                        </span>
                      </div>
                      <h3 className="font-semibold text-white">{brief.product}</h3>
                      <p className="text-sm text-gray-400">{brief.businessName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-green-400 mb-1">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold">₹{brief.estimatedEarning.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>Due: {brief.deadline}</span>
                    </div>
                  </div>
                </div>

                {/* Brief Content */}
                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 mb-6">
                  <h4 className="text-sm font-medium text-indigo-300 mb-2">Content Brief</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">{brief.brief}</p>
                </div>

                {/* Dos and Don'ts */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-green-500/10 rounded-xl p-4">
                    <h4 className="text-sm font-medium text-green-400 mb-3 flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Do&apos;s
                    </h4>
                    <ul className="space-y-2">
                      {brief.dos.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-green-400 mt-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-500/10 rounded-xl p-4">
                    <h4 className="text-sm font-medium text-red-400 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Don&apos;ts
                    </h4>
                    <ul className="space-y-2">
                      {brief.donts.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-red-400 mt-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Button */}
                {brief.status !== 'submitted' && brief.status !== 'approved' && (
                  <button
                    onClick={() => handleMarkDone(brief.id)}
                    className="btn btn-primary"
                  >
                    <Check className="w-4 h-4" />
                    Mark as Done
                  </button>
                )}
                {brief.status === 'submitted' && (
                  <p className="text-sm text-gray-400">
                    Content submitted. Awaiting brand review and approval.
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
