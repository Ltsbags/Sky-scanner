'use client';

import React from 'react';
import { Sparkles, Info } from 'lucide-react';

interface AdSenseSlotProps {
  position: 'top-banner' | 'sidebar' | 'between-posts' | 'footer-banner';
  className?: string;
}

export function AdSenseSlot({ position, className = '' }: AdSenseSlotProps) {
  const getSlotDetails = () => {
    switch (position) {
      case 'top-banner':
        return {
          height: 'h-20 md:h-24',
          label: 'Sponsored Travel Partners',
          badge: 'Featured Deals',
          description: 'Special seasonal flight & hotel discounts powered by verified travel partners',
        };
      case 'sidebar':
        return {
          height: 'h-64 md:h-80',
          label: 'Travel Deals Spotlight',
          badge: 'Sponsored',
          description: 'Exclusive airline pass sales and credit card travel rewards',
        };
      case 'between-posts':
        return {
          height: 'h-28 md:h-32',
          label: 'Promoted Travel Partner',
          badge: 'Ad',
          description: 'Get $50 off your next hotel booking with SkyScenar Member Club',
        };
      case 'footer-banner':
        return {
          height: 'h-24 md:h-28',
          label: 'Official Travel Affiliates',
          badge: 'AdSense Space',
          description: 'Verified flight insurance, baggage protection, and airport lounge access',
        };
      default:
        return {
          height: 'h-24',
          label: 'Advertisement',
          badge: 'Sponsored',
          description: 'Relevant travel offers',
        };
    }
  };

  const details = getSlotDetails();

  return (
    <div
      className={`w-full bg-slate-100/80 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-4 transition-all hover:border-blue-400/50 flex flex-col justify-between overflow-hidden relative ${details.height} ${className}`}
      aria-label={`Advertisement: ${details.label}`}
    >
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center space-x-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          <span>{details.label}</span>
        </div>
        <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold">
          {details.badge}
        </span>
      </div>

      <div className="my-auto flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {details.description}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
            <Info className="w-3 h-3" /> Reserved Google AdSense Placement (Maintains 100% Core Web Vitals)
          </p>
        </div>
        <button
          className="hidden sm:inline-flex items-center px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600 text-blue-600 hover:text-white dark:bg-blue-500/20 dark:text-blue-400 text-xs font-medium rounded-lg transition-colors shrink-0 ml-4"
          onClick={() => alert('This is a reserved AdSense placement space.')}
        >
          Explore Deal
        </button>
      </div>
    </div>
  );
}
