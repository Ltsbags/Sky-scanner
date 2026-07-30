'use client';

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FARE_TRENDS_MONTHLY } from '@/lib/flight-data';
import { TrendingDown, Sparkles, Info } from 'lucide-react';

export function PriceTrendChart() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 rounded-xl">
              <TrendingDown className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">AI Airfare Price Trend Predictor</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical & predicted transatlantic flight fares (NYC to Europe)
          </p>
        </div>

        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          <span>Best Booking Window: Feb - Oct</span>
        </div>
      </div>

      <div className="w-full h-64 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={FARE_TRENDS_MONTHLY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
            <XAxis dataKey="monthOrDay" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v >= 1000 ? `${v/1000}k` : v}`} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-slate-900 text-white p-3 rounded-xl shadow-2xl text-xs space-y-1 border border-slate-700">
                      <p className="font-bold text-cyan-400">{data.monthOrDay} Airfare Stats</p>
                      <p>Average Fare: <strong>₹{data.avgPrice.toLocaleString('en-IN')}</strong></p>
                      <p className="text-emerald-400">Lowest Fare Found: <strong>₹{data.lowPrice.toLocaleString('en-IN')}</strong></p>
                      <p className="text-rose-400">Peak Season Fare: <strong>₹{data.highPrice.toLocaleString('en-IN')}</strong></p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area type="monotone" dataKey="avgPrice" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#priceGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
        <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
        <span>Prices based on millions of anonymized flight search queries on SkyScenar over the last 12 months.</span>
      </div>
    </div>
  );
}
