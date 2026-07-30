'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/blog-data';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { Search, BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Travel Tips', 'Visa', 'Airport Guides', 'Destination Guides'];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Blog Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">
          SkyScenar Travel Intelligence
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Travel Blog & Smart Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Expert insights on booking cheap flights, visa application guides, airport transits, and destination itineraries.
        </p>

        {/* Search & Category Filter Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides or tips..."
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Featured Article Card */}
      {selectedCategory === 'All' && !searchQuery && featuredPost && (
        <section>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group bg-gradient-to-br from-slate-900 to-blue-950 text-white border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row hover:border-cyan-400/50 transition-all duration-300"
          >
            <div className="lg:w-1/2 h-72 lg:h-auto relative shrink-0 overflow-hidden">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                fill
                referrerPolicy="no-referrer"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Featured Guide
              </span>
            </div>

            <div className="p-8 lg:w-1/2 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-xs text-cyan-300 font-semibold">
                  <span>{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.publishedAt}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black leading-tight group-hover:text-cyan-300 transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden">
                    <Image src={featuredPost.author.avatar} alt={featuredPost.author.name} fill referrerPolicy="no-referrer" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">{featuredPost.author.name}</span>
                </div>

                <span className="text-xs font-bold text-cyan-300 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* AdSpace Banner */}
      <AdSenseSlot position="top-banner" />

      {/* Articles Grid */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {selectedCategory === 'All' ? 'All Travel Guides' : `${selectedCategory} Guides`} ({filteredPosts.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  {post.category}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-[10px] font-semibold text-slate-400">
                    <Clock className="w-3 h-3 text-blue-500" />
                    <span>{post.publishedAt} • {post.readTime}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">{post.author.name}</span>
                  <span className="font-bold text-blue-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
