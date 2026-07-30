'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SAMPLE_FLIGHTS } from '@/lib/flight-data';
import { FlightCard } from '@/components/FlightCard';
import { SearchBox } from '@/components/SearchBox';
import { PriceTrendChart } from '@/components/PriceTrendChart';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { Filter, SlidersHorizontal, ArrowUpDown, ShieldCheck, Plane, Check } from 'lucide-react';

function FlightsContent() {
  const searchParams = useSearchParams();

  const fromQuery = searchParams.get('from') || 'New York';
  const toQuery = searchParams.get('to') || 'London';

  // Filter States
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [selectedStops, setSelectedStops] = useState<number[]>([0, 1]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'best'>('cheapest');

  // Available unique airlines
  const allAirlines = useMemo(() => {
    return Array.from(new Set(SAMPLE_FLIGHTS.map((f) => f.airline)));
  }, []);

  const toggleStop = (stop: number) => {
    if (selectedStops.includes(stop)) {
      setSelectedStops(selectedStops.filter((s) => s !== stop));
    } else {
      setSelectedStops([...selectedStops, stop]);
    }
  };

  const toggleAirline = (airline: string) => {
    if (selectedAirlines.includes(airline)) {
      setSelectedAirlines(selectedAirlines.filter((a) => a !== airline));
    } else {
      setSelectedAirlines([...selectedAirlines, airline]);
    }
  };

  // Filtered and sorted flights
  const filteredFlights = useMemo(() => {
    let list = SAMPLE_FLIGHTS.filter((flight) => {
      if (flight.price > maxPrice) return false;
      if (selectedStops.length > 0 && !selectedStops.includes(flight.stops)) return false;
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(flight.airline)) return false;
      return true;
    });

    if (sortBy === 'cheapest') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'best') {
      list.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'fastest') {
      list.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    }

    return list;
  }, [maxPrice, selectedStops, selectedAirlines, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Search Bar Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">
              SkyScenar Flight Search
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Flights from {fromQuery} to {toQuery}
            </h1>
          </div>
          <span className="bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full">
            {filteredFlights.length} Flight Deals Compared
          </span>
        </div>

        <SearchBox defaultTab="flights" />
      </div>

      {/* Main Grid: Filters Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white text-base">
              <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
              <span>Filter Results</span>
            </div>
            <button
              onClick={() => {
                setMaxPrice(100000);
                setSelectedStops([0, 1]);
                setSelectedAirlines([]);
              }}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Max Ticket Price</span>
              <span className="text-blue-600 dark:text-cyan-400">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={25000}
              max={120000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹25,000</span>
              <span>₹1,20,000</span>
            </div>
          </div>

          {/* Stops Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Stops
            </label>
            <div className="space-y-2 text-xs">
              {[
                { label: 'Direct Flights Only', value: 0 },
                { label: '1 Stop max', value: 1 },
                { label: '2+ Stops', value: 2 },
              ].map((stop) => (
                <label key={stop.value} className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedStops.includes(stop.value)}
                    onChange={() => toggleStop(stop.value)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:border-slate-700"
                  />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{stop.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Airlines Multi-Select */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Airlines
            </label>
            <div className="space-y-2 text-xs max-h-48 overflow-y-auto pr-1">
              {allAirlines.map((airline) => (
                <label key={airline} className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedAirlines.includes(airline)}
                    onChange={() => toggleAirline(airline)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:border-slate-700"
                  />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{airline}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reserved Sidebar Ad */}
          <AdSenseSlot position="sidebar" />
        </div>

        {/* Right Flight Results List */}
        <div className="lg:col-span-8 space-y-6">
          {/* Sorting Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3 flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-500 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
            </span>
            <div className="flex items-center space-x-1 sm:space-x-2">
              {[
                { id: 'cheapest', label: 'Cheapest' },
                { id: 'fastest', label: 'Fastest' },
                { id: 'best', label: 'Best Rating' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSortBy(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    sortBy === tab.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Flight Cards List */}
          {filteredFlights.length > 0 ? (
            <div className="space-y-4">
              {filteredFlights.map((flight, idx) => (
                <React.Fragment key={flight.id}>
                  <FlightCard flight={flight} />
                  {/* Insert AdSense Slot after every 3rd card */}
                  {(idx + 1) % 3 === 0 && <AdSenseSlot position="between-posts" />}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center space-y-3">
              <Plane className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold">No Flights Found Matching Filters</h3>
              <p className="text-xs text-slate-500">Try adjusting your price slider or stop selections.</p>
            </div>
          )}

          {/* Route Price Trend Chart below results */}
          <PriceTrendChart />
        </div>
      </div>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading SkyScenar flight deals...</div>}>
      <FlightsContent />
    </Suspense>
  );
}
