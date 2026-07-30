import React from 'react';
import Link from 'next/link';
import { Compass, Home, Search, Plane } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center mx-auto text-2xl font-black">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">
            Error 404 • Lost in Route
          </span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Destination Not Found</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            The page or flight itinerary you are looking for has been moved or doesn&apos;t exist. Let&apos;s get you back on track!
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <Link
            href="/"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to SkyScenar Home</span>
          </Link>

          <Link
            href="/flights"
            className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold rounded-2xl text-xs flex items-center justify-center space-x-2 transition-colors block"
          >
            <Plane className="w-4 h-4" />
            <span>Search Flights</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
