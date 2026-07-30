'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plane, Mail, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { AdSenseSlot } from './ui/AdSenseSlot';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Decorative gradient blur background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Top AdSense Slot */}
        <AdSenseSlot position="footer-banner" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <Plane className="w-5 h-5 transform -rotate-45" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">SkyScanner</span>
                <span className="block text-[10px] font-semibold text-cyan-400 tracking-wider uppercase -mt-1">
                  Smart Travel Starts Here
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              SkyScanner is an independent travel metasearch engine comparing millions of real-time airfares, hotel deals, and travel packages from 500+ airlines and top travel providers globally. Zero hidden markup. 100% transparent.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Metasearch Engine • Zero Added Booking Fees</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/flights" className="hover:text-cyan-400 transition-colors">Flight Search</Link>
              </li>
              <li>
                <Link href="/hotels" className="hover:text-cyan-400 transition-colors">Hotel Deals</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors">Travel Blog & Tips</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">About SkyScanner</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Top Destinations</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/flights?to=London" className="hover:text-cyan-400 transition-colors">Flights to London</Link>
              </li>
              <li>
                <Link href="/flights?to=Paris" className="hover:text-cyan-400 transition-colors">Flights to Paris</Link>
              </li>
              <li>
                <Link href="/flights?to=Tokyo" className="hover:text-cyan-400 transition-colors">Flights to Tokyo</Link>
              </li>
              <li>
                <Link href="/flights?to=Dubai" className="hover:text-cyan-400 transition-colors">Flights to Dubai</Link>
              </li>
              <li>
                <Link href="/hotels?city=Singapore" className="hover:text-cyan-400 transition-colors">Hotels in Singapore</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Secret Fare Alerts</h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Subscribe to get secret mistake fares, low fare predictions, and AI travel guides delivered weekly.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>You are subscribed! Check your inbox for secret fare alerts.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-9 pr-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-1 transition-all"
                >
                  <span>Subscribe for Free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} SkyScanner Inc. All rights reserved. Built for travelers worldwide.</p>

          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
