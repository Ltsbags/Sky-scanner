'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SAMPLE_HOTELS } from '@/lib/hotel-data';
import { HotelCard } from '@/components/HotelCard';
import { SearchBox } from '@/components/SearchBox';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { SlidersHorizontal, Hotel as HotelIcon, Star, ArrowUpDown } from 'lucide-react';

function HotelsContent() {
  const searchParams = useSearchParams();
  const cityQuery = searchParams.get('city') || 'Paris';

  // Filters
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [starRatings, setStarRatings] = useState<number[]>([4, 5]);
  const [minRating, setMinRating] = useState<number>(9.0);
  const [sortBy, setSortBy] = useState<'recommended' | 'priceLow' | 'rating'>('recommended');

  const toggleStar = (star: number) => {
    if (starRatings.includes(star)) {
      setStarRatings(starRatings.filter((s) => s !== star));
    } else {
      setStarRatings([...starRatings, star]);
    }
  };

  const filteredHotels = useMemo(() => {
    let list = SAMPLE_HOTELS.filter((hotel) => {
      if (hotel.pricePerNight > maxPrice) return false;
      if (starRatings.length > 0 && !starRatings.includes(hotel.starRating)) return false;
      if (hotel.guestRating < minRating) return false;
      return true;
    });

    if (sortBy === 'priceLow') {
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.guestRating - a.guestRating);
    }

    return list;
  }, [maxPrice, starRatings, minRating, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Search Bar Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">
              SkyScenar Hotel Metasearch
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Hotels & Luxury Resorts in {cityQuery}
            </h1>
          </div>
          <span className="bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full">
            {filteredHotels.length} Properties Compared
          </span>
        </div>

        <SearchBox defaultTab="hotels" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white text-base">
              <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
              <span>Hotel Filters</span>
            </div>
            <button
              onClick={() => {
                setMaxPrice(50000);
                setStarRatings([4, 5]);
                setMinRating(9.0);
              }}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Reset
            </button>
          </div>

          {/* Max Price Per Night Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Max Price Per Night</span>
              <span className="text-blue-600 dark:text-cyan-400">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={10000}
              max={60000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹10,000</span>
              <span>₹60,000</span>
            </div>
          </div>

          {/* Star Rating Checkboxes */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Star Rating
            </label>
            <div className="space-y-2 text-xs">
              {[5, 4, 3].map((stars) => (
                <label key={stars} className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={starRatings.includes(stars)}
                    onChange={() => toggleStar(stars)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:border-slate-700"
                  />
                  <div className="flex items-center text-amber-400">
                    <span>{stars} Stars</span>
                    <Star className="w-3.5 h-3.5 fill-current ml-1" />
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Min Guest Rating */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Minimum Guest Rating
            </label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
            >
              <option value={9.5}>9.5+ Superb</option>
              <option value={9.0}>9.0+ Exceptional</option>
              <option value={8.5}>8.5+ Very Good</option>
            </select>
          </div>

          <AdSenseSlot position="sidebar" />
        </div>

        {/* Right Hotel Results List */}
        <div className="lg:col-span-8 space-y-6">
          {/* Sorting Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-500 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSortBy('recommended')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                  sortBy === 'recommended' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Recommended
              </button>
              <button
                onClick={() => setSortBy('priceLow')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                  sortBy === 'priceLow' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Cheapest First
              </button>
              <button
                onClick={() => setSortBy('rating')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                  sortBy === 'rating' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Highest Rated
              </button>
            </div>
          </div>

          {/* Hotel Cards List */}
          {filteredHotels.length > 0 ? (
            <div className="space-y-6">
              {filteredHotels.map((hotel, idx) => (
                <React.Fragment key={hotel.id}>
                  <HotelCard hotel={hotel} />
                  {(idx + 1) % 2 === 0 && <AdSenseSlot position="between-posts" />}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center space-y-3">
              <HotelIcon className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold">No Hotels Match Your Filters</h3>
              <p className="text-xs text-slate-500">Try lowering minimum guest rating or adjusting your price slider.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HotelsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading SkyScenar hotel deals...</div>}>
      <HotelsContent />
    </Suspense>
  );
}
