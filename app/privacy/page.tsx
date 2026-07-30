import React from 'react';

export const metadata = {
  title: 'Privacy Policy | SkyScenar Metasearch',
  description: 'SkyScenar Privacy Policy details how we protect traveler data and handle search queries transparently.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-slate-800 dark:text-slate-200">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-500 mt-2">Last Updated: July 2026 • SkyScenar Metasearch Inc.</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Introduction</h2>
          <p>
            SkyScenar (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the SkyScenar travel metasearch platform. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, store, and process search information when you use our website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Data We Collect</h2>
          <p>
            Because SkyScenar is an independent metasearch engine, we do not process payment or store credit card details directly. We collect non-personally identifiable search queries (such as origin airport, destination city, travel dates, and cabin class) to aggregate airfare quotes from airline APIs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Third-Party Provider Links</h2>
          <p>
            When you select a flight or hotel deal on SkyScenar, you are redirected via deep links to the respective airline, hotel, or online travel agency (OTA). Their privacy policies govern the actual ticket purchasing process.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">4. Cookies & Analytics</h2>
          <p>
            We use essential cookies to maintain user theme preferences (dark mode) and anonymous analytics to monitor Core Web Vitals and search response speeds. You can disable non-essential cookies in your browser settings at any time.
          </p>
        </section>
      </div>
    </div>
  );
}
