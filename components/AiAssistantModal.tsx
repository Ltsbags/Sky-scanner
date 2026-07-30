'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, Compass, Plane, Hotel, Lightbulb } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDestination?: string;
}

export function AiAssistantModal({ isOpen, onClose, initialDestination = '' }: AiAssistantModalProps) {
  const [destination, setDestination] = useState(initialDestination);
  const [origin, setOrigin] = useState('New York');
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState('Moderate');
  const [interests, setInterests] = useState('Food & Culture');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/ai/trip-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: destination || 'Paris',
          origin,
          days,
          budget,
          interests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI recommendation');
      }

      setResult(data.text);
    } catch (err: any) {
      setError(err?.message || 'Error connecting to SkyScenar AI service');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">SkyScenar AI Smart Assistant</h3>
                <p className="text-xs text-blue-100/90 font-medium">Personalized flight, hotel & itinerary intelligence</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 dark:text-slate-200">
            {!result ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Flying From (Origin)
                    </label>
                    <div className="relative">
                      <Plane className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="e.g. New York (JFK)"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Destination City / Country
                    </label>
                    <div className="relative">
                      <Compass className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Tokyo, Paris, Bali"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Trip Duration
                    </label>
                    <select
                      value={days}
                      onChange={(e) => setDays(Number(e.target.value))}
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value={3}>3 Days Weekend</option>
                      <option value={5}>5 Days Getaway</option>
                      <option value={7}>1 Week Trip</option>
                      <option value={10}>10 Days Vacation</option>
                      <option value={14}>2 Weeks Expedition</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Budget Level
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="Budget Backpacker">Budget Friendly</option>
                      <option value="Moderate">Moderate / Value</option>
                      <option value="Luxury 5-Star">Luxury 5-Star</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                      Primary Style
                    </label>
                    <input
                      type="text"
                      value={interests}
                      onChange={(e) => setInterests(e.target.value)}
                      placeholder="e.g. Gastronomy, Art, Beaches"
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Quick Prompts */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Popular AI Travel Prompts:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: '✈️ Best flights to Tokyo in Autumn', dest: 'Tokyo', orig: 'Los Angeles' },
                      { label: '🥖 5-day Paris Luxury & Fine Dining', dest: 'Paris', orig: 'New York' },
                      { label: '🏖️ Bali Budget Resort & Visa Guide', dest: 'Bali', orig: 'San Francisco' },
                    ].map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setDestination(p.dest);
                          setOrigin(p.orig);
                        }}
                        className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 transition-colors"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Analyzing Airfare Data & Crafting Plan...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>Generate AI Travel Recommendations</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="font-semibold text-sm">SkyScenar AI Travel Report for {destination}</span>
                  </div>
                  <button
                    onClick={() => setResult(null)}
                    className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    ← Modify Search
                  </button>
                </div>

                <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                  {result}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={`/flights?from=${encodeURIComponent(origin)}&to=${encodeURIComponent(destination)}`}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-center rounded-xl text-xs sm:text-sm transition-colors shadow-md flex items-center justify-center space-x-2"
                  >
                    <Plane className="w-4 h-4" />
                    <span>Search Flights to {destination}</span>
                  </a>
                  <a
                    href={`/hotels?city=${encodeURIComponent(destination)}`}
                    className="flex-1 py-3 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white font-semibold text-center rounded-xl text-xs sm:text-sm transition-colors shadow-md flex items-center justify-center space-x-2"
                  >
                    <Hotel className="w-4 h-4" />
                    <span>Search Hotels in {destination}</span>
                  </a>
                </div>
              </div>
            )}

            {error && (
              <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs rounded-xl flex items-center space-x-2">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
