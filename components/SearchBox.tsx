'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Hotel, Sparkles, ArrowRightLeft, Calendar, Users, MapPin, Search, ChevronDown } from 'lucide-react';
import { AIRPORT_SUGGESTIONS } from '@/lib/flight-data';
import { TripType, TravelClass } from '@/lib/types';

interface SearchBoxProps {
  defaultTab?: 'flights' | 'hotels' | 'ai';
  className?: string;
}

export function SearchBox({ defaultTab = 'flights', className = '' }: SearchBoxProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'flights' | 'hotels' | 'ai'>(defaultTab);

  // Flight search states
  const [tripType, setTripType] = useState<TripType>('roundTrip');
  const [fromCity, setFromCity] = useState('New York (JFK)');
  const [toCity, setToCity] = useState('London (LHR)');
  const [departDate, setDepartDate] = useState('2026-10-12');
  const [returnDate, setReturnDate] = useState('2026-10-19');
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState<TravelClass>('economy');
  const [passengersDropdownOpen, setPassengersDropdownOpen] = useState(false);

  // Hotel search states
  const [hotelCity, setHotelCity] = useState('Paris');
  const [checkIn, setCheckIn] = useState('2026-10-12');
  const [checkOut, setCheckOut] = useState('2026-10-16');
  const [guests, setGuests] = useState(2);

  // Autocomplete dropdown toggles
  const [fromDropdown, setFromDropdown] = useState(false);
  const [toDropdown, setToDropdown] = useState(false);

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      from: fromCity,
      to: toCity,
      depart: departDate,
      ...(tripType === 'roundTrip' ? { return: returnDate } : {}),
      passengers: passengers.toString(),
      class: travelClass,
      tripType,
    });
    router.push(`/flights?${query.toString()}`);
  };

  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      city: hotelCity,
      checkIn,
      checkOut,
      guests: guests.toString(),
    });
    router.push(`/hotels?${query.toString()}`);
  };

  return (
    <div className={`bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-2xl p-4 sm:p-6 transition-all ${className}`}>
      {/* Top Main Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200/60 dark:border-slate-800 pb-4 mb-5">
        <button
          onClick={() => setActiveTab('flights')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'flights'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Plane className="w-4 h-4 transform -rotate-45" />
          <span>Flights</span>
        </button>

        <button
          onClick={() => setActiveTab('hotels')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'hotels'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Hotel className="w-4 h-4" />
          <span>Hotels</span>
        </button>

        <button
          onClick={() => setActiveTab('ai')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'ai'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>AI Smart Planner</span>
        </button>
      </div>

      {/* FLIGHT SEARCH FORM */}
      {activeTab === 'flights' && (
        <form onSubmit={handleFlightSearch} className="space-y-4">
          {/* Trip Type & Class Sub-Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
            <div className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setTripType('roundTrip')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  tripType === 'roundTrip' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white font-bold shadow-sm' : ''
                }`}
              >
                Round Trip
              </button>
              <button
                type="button"
                onClick={() => setTripType('oneWay')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  tripType === 'oneWay' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white font-bold shadow-sm' : ''
                }`}
              >
                One Way
              </button>
            </div>

            {/* Passengers & Cabin Class dropdown button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setPassengersDropdownOpen(!passengersDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Users className="w-3.5 h-3.5 text-blue-500" />
                <span>{passengers} Passenger{passengers > 1 ? 's' : ''}, {travelClass}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {passengersDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-4 z-30 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Passengers</label>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Adults (12+ yrs)</span>
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setPassengers(Math.max(1, passengers - 1))}
                          className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 font-bold"
                        >
                          -
                        </button>
                        <span className="font-semibold text-sm">{passengers}</span>
                        <button
                          type="button"
                          onClick={() => setPassengers(Math.min(9, passengers + 1))}
                          className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Cabin Class</label>
                    <select
                      value={travelClass}
                      onChange={(e) => setTravelClass(e.target.value as TravelClass)}
                      className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    >
                      <option value="economy">Economy</option>
                      <option value="premiumEconomy">Premium Economy</option>
                      <option value="business">Business Class</option>
                      <option value="first">First Class</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* From Input */}
            <div className="md:col-span-3 relative">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">From</label>
              <div
                onClick={() => setFromDropdown(!fromDropdown)}
                className="flex items-center space-x-2.5 p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl cursor-pointer hover:border-blue-500 transition-all"
              >
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">{fromCity}</span>
              </div>

              {fromDropdown && (
                <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl z-30 max-h-56 overflow-y-auto p-2">
                  {AIRPORT_SUGGESTIONS.map((ap) => (
                    <div
                      key={ap.code}
                      onClick={() => {
                        setFromCity(`${ap.city} (${ap.code})`);
                        setFromDropdown(false);
                      }}
                      className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl cursor-pointer text-xs transition-colors"
                    >
                      <div className="font-bold text-slate-800 dark:text-white">{ap.city} ({ap.code})</div>
                      <div className="text-slate-400 text-[10px]">{ap.name} • {ap.country}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={handleSwapCities}
                className="p-2.5 rounded-full bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-all transform hover:rotate-180"
                title="Swap departure and destination"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>

            {/* To Input */}
            <div className="md:col-span-3 relative">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">To</label>
              <div
                onClick={() => setToDropdown(!toDropdown)}
                className="flex items-center space-x-2.5 p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl cursor-pointer hover:border-blue-500 transition-all"
              >
                <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
                <span className="font-semibold text-sm text-slate-800 dark:text-slate-100 truncate">{toCity}</span>
              </div>

              {toDropdown && (
                <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl z-30 max-h-56 overflow-y-auto p-2">
                  {AIRPORT_SUGGESTIONS.map((ap) => (
                    <div
                      key={ap.code}
                      onClick={() => {
                        setToCity(`${ap.city} (${ap.code})`);
                        setToDropdown(false);
                      }}
                      className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl cursor-pointer text-xs transition-colors"
                    >
                      <div className="font-bold text-slate-800 dark:text-white">{ap.city} ({ap.code})</div>
                      <div className="text-slate-400 text-[10px]">{ap.name} • {ap.country}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Depart Date */}
            <div className={tripType === 'roundTrip' ? 'md:col-span-2' : 'md:col-span-3'}>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Depart</label>
              <div className="relative">
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Return Date if Roundtrip */}
            {tripType === 'roundTrip' && (
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Return</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold outline-none focus:border-blue-500"
                />
              </div>
            )}

            {/* Submit Search Button */}
            <div className="md:col-span-12 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 text-base transition-all hover:scale-[1.01] active:scale-95"
              >
                <Search className="w-5 h-5" />
                <span>Search Flights on SkyScenar</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* HOTEL SEARCH FORM */}
      {activeTab === 'hotels' && (
        <form onSubmit={handleHotelSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-4">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">City or Destination</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={hotelCity}
                  onChange={(e) => setHotelCity(e.target.value)}
                  placeholder="e.g. Paris, Tokyo, London"
                  className="w-full pl-10 pr-3 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-semibold outline-none focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Check-In</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Check-Out</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold outline-none focus:border-blue-500"
              >
                <option value={1}>1 Adult</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4+ Family</option>
              </select>
            </div>

            <div className="md:col-span-12 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 text-base transition-all"
              >
                <Search className="w-5 h-5" />
                <span>Find Best Hotel Deals</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* AI TRIP ASSISTANT QUICK PROMPT FORM */}
      {activeTab === 'ai' && (
        <div className="py-4 space-y-4 text-center md:text-left">
          <div className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 justify-center md:justify-start">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Ask SkyScenar AI Anything</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Get custom flight recommendations, daily travel itineraries, visa rules, and hidden local gems powered by Gemini 3.6.
              </p>
            </div>
            <button
              onClick={() => {
                const event = new CustomEvent('open-ai-modal');
                window.dispatchEvent(event);
              }}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-500/20 transition-all shrink-0"
            >
              Open AI Smart Assistant
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
