'use client';

import React, { useState } from 'react';
import { Flight } from '@/lib/types';
import { Plane, Luggage, Leaf, ExternalLink, ChevronDown, ChevronUp, ShieldCheck, Tag } from 'lucide-react';

interface FlightCardProps {
  flight: Flight;
}

export function FlightCard({ flight }: FlightCardProps) {
  const [expanded, setExpanded] = useState(false);
  const cheapestProvider = flight.providers[0];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Top summary row */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Airline & Flight Info */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-center text-2xl shrink-0 shadow-inner">
            {flight.airlineLogo}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">{flight.airline}</h4>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md uppercase">
                {flight.flightCode}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              <span>Score: <strong className="text-emerald-600 dark:text-emerald-400">{flight.score}/10</strong></span>
              <span>•</span>
              <span className="capitalize">{flight.cabinClass}</span>
            </div>
          </div>
        </div>

        {/* Flight Route & Duration Visualizer */}
        <div className="flex-1 max-w-md w-full my-2 lg:my-0">
          <div className="flex items-center justify-between text-slate-900 dark:text-white">
            <div className="text-left">
              <span className="text-xl font-black">{flight.departureTime}</span>
              <span className="block text-xs font-semibold text-slate-500">{flight.departureCode}</span>
            </div>

            <div className="flex-1 mx-4 flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{flight.duration}</span>
              <div className="w-full flex items-center my-1 relative">
                <div className="h-[2px] bg-slate-200 dark:bg-slate-700 w-full" />
                <Plane className="w-4 h-4 text-blue-600 dark:text-blue-400 absolute left-1/2 -translate-x-1/2 transform rotate-90" />
              </div>
              <span className={`text-[10px] font-bold ${flight.stops === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}`}>
                {flight.stops === 0 ? 'Direct Flight' : flight.stopDetails || `${flight.stops} Stop`}
              </span>
            </div>

            <div className="text-right">
              <span className="text-xl font-black">{flight.arrivalTime}</span>
              <span className="block text-xs font-semibold text-slate-500">{flight.arrivalCode}</span>
            </div>
          </div>
        </div>

        {/* Metasearch Pricing & Action CTA */}
        <div className="flex items-center justify-between lg:justify-end w-full lg:w-auto gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
          <div className="text-left lg:text-right">
            {flight.originalPrice && (
              <span className="text-xs text-slate-400 line-through block">{flight.currency}{flight.originalPrice.toLocaleString('en-IN')}</span>
            )}
            <div className="text-2xl font-black text-blue-600 dark:text-cyan-400">
              {flight.currency}{flight.price.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-slate-500 block">via {cheapestProvider.name}</span>
          </div>

          <a
            href={cheapestProvider.deepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-lg shadow-blue-500/20 flex items-center space-x-1.5 transition-transform hover:scale-105"
          >
            <span>Select Flight</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Badges and features bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
        <div className="flex flex-wrap items-center gap-3">
          {flight.baggageIncluded && (
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <Luggage className="w-3.5 h-3.5" /> Checked bag included
            </span>
          )}
          <span className="flex items-center gap-1 text-slate-500">
            <Leaf className="w-3.5 h-3.5 text-emerald-500" /> {flight.carbonKg} kg CO₂
          </span>
          <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
            <Tag className="w-3.5 h-3.5" /> {flight.providers.length} provider deals compared
          </span>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center space-x-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          <span>{expanded ? 'Hide Details' : 'Flight Details & All Deals'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Segment & Provider Metasearch Grid */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-5 animate-fadeIn">
          {/* Flight Segment details */}
          {flight.outboundSegment && (
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Outbound Segment Details
              </h5>
              <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>Flight:</strong> {flight.outboundSegment.flightNumber} ({flight.outboundSegment.aircraft})</p>
                <p><strong>Departure:</strong> {flight.outboundSegment.departureAirport} ({flight.outboundSegment.departureCode}) at {flight.outboundSegment.departureTime}</p>
                <p><strong>Arrival:</strong> {flight.outboundSegment.arrivalAirport} ({flight.outboundSegment.arrivalCode}) at {flight.outboundSegment.arrivalTime}</p>
              </div>
            </div>
          )}

          {/* All Metasearch Deals Comparison */}
          <div>
            <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Metasearch Provider Price Comparison
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {flight.providers.map((p, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>{p.name}</span>
                      {p.badge && (
                        <span className="text-[9px] bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300 px-1.5 py-0.5 rounded font-semibold">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">Rating: {p.rating}/5</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="font-black text-sm text-slate-900 dark:text-white">{flight.currency}{p.price.toLocaleString('en-IN')}</span>
                    <a
                      href={p.deepLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-slate-200 hover:bg-blue-600 hover:text-white dark:bg-slate-700 dark:hover:bg-blue-500 rounded-lg font-semibold transition-colors"
                    >
                      Book
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
