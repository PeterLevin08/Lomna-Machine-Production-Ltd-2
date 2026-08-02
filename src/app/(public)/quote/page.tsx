import type { Metadata } from 'next';
import { QuoteForm } from '@/components/quote/quote-form';

export const metadata: Metadata = {
  title: 'Request a Quote',
  description:
    'Get a quote from Lomna Machine Products — precision machining, TSSA-certified fittings, and custom parts for industrial and commercial projects across the GTA.',
};

export default function QuotePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0e1a2c] blueprint-grid-dark pt-28 pb-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="label-mono text-[#1e6fd9] mb-4">Get a Quote</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
            Tell us about your project
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl">
            Fill in as much or as little as you know — we&apos;ll follow up with questions and a price
            within one business day.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="flex-1 bg-[#f2f5f9] py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
