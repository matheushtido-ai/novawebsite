import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CalendarCheck2 } from 'lucide-react';
import heroCommercialImg from '../assets/images/hero_commercial_interior_1794313528812.jpg';

interface HeroProps {
  onGetQuote: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetQuote, onExploreServices }) => {
  return (
    <section id="home" className="relative bg-white overflow-hidden border-b border-slate-100">
      {/* Subtle architectural background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#EAF5FB]/40 via-white to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Official Headline & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Location & Status Kicker (unboxed clean text) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#168AC1] mb-4">
              <span>Newport County, Rhode Island</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Commercial & Facility Services</span>
            </div>

            {/* MANDATORY OFFICIAL HEADLINE */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#06284B] tracking-tight leading-[1.08] mb-6 font-display">
              A Cleaner Space.
              <br />
              <span className="text-[#103A63]">A Better Business.</span>
            </h1>

            {/* Official Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8">
              Professional cleaning and facility solutions for businesses, commercial properties, and vacation rentals throughout Newport County and surrounding Rhode Island communities.
            </p>

            {/* Primary & Secondary Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                type="button"
                onClick={onGetQuote}
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-white bg-[#06284B] hover:bg-[#103A63] active:bg-[#06284B] rounded-md transition-all shadow-md hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168AC1] cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="ml-2.5 w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-[#06284B] bg-[#EAF5FB] hover:bg-[#d8eef9] active:bg-[#c9e6f5] rounded-md transition-colors border border-[#168AC1]/20 cursor-pointer"
              >
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Trust Information Below Buttons */}
            <div className="pt-6 border-t border-slate-200/80">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm font-medium text-slate-700">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#168AC1] shrink-0" />
                  <span>Commercially Insured</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#168AC1] shrink-0" />
                  <span>Professional Solutions</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CalendarCheck2 className="w-5 h-5 text-[#168AC1] shrink-0" />
                  <span>Flexible Schedules</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Resolution Commercial Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-200/90 aspect-[4/3] lg:aspect-[5/4] bg-slate-100">
              <img
                src={heroCommercialImg}
                alt="Spotless modern corporate office workspace cleaned by NOVA Facility Solutions"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
                loading="eager"
              />
              {/* Subtle glass overlay highlight badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-lg border border-slate-200/80 shadow-md">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-[#06284B]">Tailored Facility Care</span>
                  <span className="text-[#168AC1] font-medium">Portsmouth · Newport · Middletown</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
