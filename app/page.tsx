import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SearchBox } from '@/components/SearchBox';
import { PriceTrendChart } from '@/components/PriceTrendChart';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { POPULAR_DESTINATIONS, FEATURED_DEALS } from '@/lib/destination-data';
import { BLOG_POSTS } from '@/lib/blog-data';
import {
  Plane,
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  Globe,
  Tag,
  Clock,
  CheckCircle2,
  TrendingUp,
  Award,
  ChevronRight,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-16 pb-12">
      {/* 1. LARGE LUXURY HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative Luxury Background Gradients */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-indigo-600/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-400/20 rounded-full blur-[90px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full space-y-10">
          {/* Eyebrow & Hero Copy */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-cyan-300 text-xs font-bold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Next-Gen Metasearch & AI Fare Prediction</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Smart Travel <br />
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              Compare millions of flight fares and 5-star hotel deals across 500+ airlines & booking providers in seconds. Zero hidden markups. Pure transparency.
            </p>
          </div>

          {/* Search Box Component */}
          <div className="max-w-5xl mx-auto">
            <SearchBox />
          </div>

          {/* Value Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center pt-4">
            <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 backdrop-blur-md">
              <span className="text-xl font-black text-blue-600 dark:text-cyan-400 block">500+</span>
              <span className="text-xs text-slate-500 font-medium">Airlines Compared</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 backdrop-blur-md">
              <span className="text-xl font-black text-blue-600 dark:text-cyan-400 block">₹0</span>
              <span className="text-xs text-slate-500 font-medium">Added Booking Fees</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 backdrop-blur-md">
              <span className="text-xl font-black text-blue-600 dark:text-cyan-400 block">Real-Time</span>
              <span className="text-xs text-slate-500 font-medium">AI Price Insights</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 backdrop-blur-md">
              <span className="text-xl font-black text-blue-600 dark:text-cyan-400 block">100%</span>
              <span className="text-xs text-slate-500 font-medium">Verified Deals</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Banner Reserved AdSpace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseSlot position="top-banner" />
      </section>

      {/* 2. POPULAR DESTINATIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-1">
              Top Flight Routes
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Popular Destinations Worldwide
            </h2>
          </div>
          <Link
            href="/flights"
            className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline"
          >
            <span>View All Destinations</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.id}
              href={`/flights?to=${encodeURIComponent(dest.name)}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                {dest.tag && (
                  <span className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {dest.tag}
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black">{dest.name}</h3>
                      <p className="text-xs text-slate-300 font-medium">{dest.country} • {dest.code}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-300 block">From</span>
                      <span className="text-xl font-black text-cyan-300">₹{dest.startingPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-blue-500" /> Avg {dest.flightDuration}
                </span>
                <span className="font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Search Fares <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED DEALS & METASEARCH PROMOTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                  Hand-Picked Metasearch Bargains
                </span>
                <h2 className="text-2xl sm:text-4xl font-black">Featured Travel Deals Today</h2>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified Metasearch Price Floor</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURED_DEALS.map((deal) => (
                <div
                  key={deal.id}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-2xl overflow-hidden shadow-lg hover:border-cyan-400/60 transition-all flex flex-col justify-between"
                >
                  <div className="relative h-40 w-full">
                    <Image src={deal.image} alt={deal.title} fill referrerPolicy="no-referrer" className="object-cover" />
                    <span className="absolute top-3 right-3 bg-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase">
                      {deal.discountPercent}% OFF
                    </span>
                  </div>

                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
                        {deal.badge}
                      </span>
                      <h4 className="font-bold text-sm text-white leading-snug">{deal.title}</h4>
                      {deal.fromCity && (
                        <p className="text-xs text-slate-400 mt-1">From {deal.fromCity}</p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-700 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-slate-400 line-through block">₹{deal.originalPrice.toLocaleString('en-IN')}</span>
                        <span className="text-lg font-black text-cyan-300">₹{deal.discountedPrice.toLocaleString('en-IN')}</span>
                      </div>
                      <a
                        href={deal.type === 'hotel' ? `/hotels?city=${encodeURIComponent(deal.destination)}` : `/flights?to=${encodeURIComponent(deal.destination)}`}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors"
                      >
                        Claim Deal
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. AI PRICE TREND CHART & METASEARCH INSIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <PriceTrendChart />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center space-x-2 text-blue-600 dark:text-cyan-400 font-bold text-sm">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Why Use SkyScenar Metasearch?</span>
            </div>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">Metasearch Price Comparison</strong>
                  We query 500+ airlines and top travel agencies in parallel to show you who really has the cheapest ticket.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">AI Fare Predictions</strong>
                  Know whether to book today or wait for price drops based on Gemini 3.6 predictive analytics.
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">Zero Added Markup</strong>
                  You pay the exact price listed by the provider with no hidden booking fees.
                </div>
              </div>
            </div>
          </div>

          {/* Reserved Sidebar Ad */}
          <AdSenseSlot position="sidebar" />
        </div>
      </section>

      {/* 5. LATEST TRAVEL BLOGS & GUIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-1">
              Smart Travel Intelligence
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Latest Articles & Guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.slice(0, 4).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase">
                  {post.category}
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 block mb-1">
                    {post.publishedAt} • {post.readTime}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{post.author.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
