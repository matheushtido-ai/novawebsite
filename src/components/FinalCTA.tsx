import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onGetQuote: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onGetQuote }) => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#06284B] text-white overflow-hidden border-b border-slate-800">
      {/* Subtle architectural geometric background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#06284B] via-[#103A63] to-[#06284B] opacity-90" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#168AC1]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#168AC1] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Rhode Island Facility Services</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 font-display">
          Clean Spaces. Stronger Impressions.
        </h2>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover professional cleaning solutions for your business, property, or vacation rental.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onGetQuote}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#06284B] bg-white hover:bg-slate-100 active:bg-slate-200 rounded-md transition-all shadow-lg hover:shadow-xl focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
          >
            <span>Get Your Free Quote</span>
            <ArrowRight className="ml-2 w-5 h-5 text-[#168AC1]" />
          </button>
        </div>
      </div>
    </section>
  );
};
