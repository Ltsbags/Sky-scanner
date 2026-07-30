import React from 'react';
import { generateFAQSchema } from '@/lib/schema';
import { AdSenseSlot } from '@/components/ui/AdSenseSlot';
import { Plane, ShieldCheck, Sparkles, Globe, Heart, CheckCircle2, Cpu, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: 'How does SkyScanner compare flight and hotel prices?',
    answer: 'SkyScanner is a pure metasearch engine. We query over 500+ airlines, hotel chains, and verified online travel agencies in real-time. We display the lowest price without adding any markups or hidden booking fees.',
  },
  {
    question: 'Is booking on SkyScanner safe?',
    answer: 'Yes! SkyScanner redirects you directly to the official airline, hotel, or certified booking partner to complete your reservation securely with standard SSL encryption.',
  },
  {
    question: 'How does the AI Price Trend predictor work?',
    answer: 'Our AI model analyzes millions of historical fare data points, seasonality, route seat occupancy, and fuel index trends to predict whether flight prices are likely to rise or fall over the next 7 days.',
  },
  {
    question: 'Does SkyScanner charge any user fees?',
    answer: 'Never. SkyScanner is 100% free for travelers. We earn a small affiliate referral commission from airlines and hotel partners when you complete a booking.',
  },
];

export const metadata = {
  title: 'About SkyScanner — The Next-Gen Travel Metasearch Engine',
  description: 'Learn how SkyScanner uses AI predictive algorithms and metasearch technology to deliver transparent, fee-free flight and hotel price comparison.',
};

export default function AboutPage() {
  const faqSchema = generateFAQSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">
            Our Mission & Technology
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Redefining Travel Metasearch for the Modern Traveler
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            SkyScanner was founded on a simple principle: travel booking should be fast, transparent, and completely free of hidden markup fees.
          </p>
        </div>

        {/* Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-cyan-400 flex items-center justify-center font-bold text-xl">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Global Metasearch Engine</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We aggregate data from 500+ commercial airlines, budget carriers, and 1M+ hotels in milliseconds so you never miss a deal.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-100 dark:bg-cyan-900/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-xl">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Gemini AI Fare Predictor</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Our AI evaluates fare volatility and seasonality curves to tell you whether to book immediately or set a price drop alert.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Zero Added Fees</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              What you see is what you pay. We never charge booking fees, credit card surcharges, or hidden service costs.
            </p>
          </div>
        </div>

        {/* AdSpace Banner */}
        <AdSenseSlot position="top-banner" />

        {/* FAQ Accordion Section */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
              <span>Frequently Asked Questions</span>
            </h2>
            <p className="text-xs text-slate-500">Everything you need to know about SkyScanner metasearch.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-2"
              >
                <h4 className="font-bold text-base text-slate-900 dark:text-white">{faq.question}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
