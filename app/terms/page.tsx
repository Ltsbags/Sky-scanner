import React from 'react';

export const metadata = {
  title: 'Terms & Conditions | SkyScenar Metasearch',
  description: 'Terms and conditions for using the SkyScenar flight and hotel price comparison platform.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-slate-800 dark:text-slate-200">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Terms & Conditions</h1>
        <p className="text-xs text-slate-500 mt-2">Effective Date: July 2026 • SkyScenar Metasearch</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed space-y-6">
        <section className="space-y-2">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">1. Metasearch Service Scope</h1>
          <p>
            SkyScenar is a metasearch price comparison tool. We do not sell airline tickets, issue hotel vouchers, or operate transport services. All travel bookings are executed directly with third-party providers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Price Accuracy & Volatility</h2>
          <p>
            Airfares and hotel rates fluctuate rapidly based on airline revenue management algorithms. While SkyScenar displays real-time price quotes, final prices are verified and confirmed on the provider&apos;s checkout page.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Cancellations & Refunds</h2>
          <p>
            Changes, cancellations, baggage policies, and refund requests must be handled directly with the booking provider or airline where the ticket was issued.
          </p>
        </section>
      </div>
    </div>
  );
}
