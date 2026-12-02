import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import airbnbBedroomImg from '../assets/images/airbnb_coastal_bedroom_1795394680649.jpg';

interface AirbnbCleaningProps {
  onRequestAirbnbQuote: () => void;
}

export const AirbnbCleaning: React.FC<AirbnbCleaningProps> = ({ onRequestAirbnbQuote }) => {
  const highlights = [
    'Vacation Rental Turnover Cleaning',
    'Kitchens & Bathrooms',
    'Bedrooms & Living Areas',
    'Detailed Surface Cleaning',
    'Flexible Turnover Scheduling',
    'Property-Specific Cleaning Requirements',
  ];

  return (
    <section id="airbnb" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Coastal Newport Vacation Rental Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] bg-slate-50">
                <img
                  src={airbnbBedroomImg}
                  alt="Immaculate coastal Newport Rhode Island vacation rental primary bedroom suite prepared for arriving guests"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Informational reassurance notice */}
              <div className="mt-4 p-3.5 bg-[#EAF5FB] border border-[#168AC1]/20 rounded-md">
                <p className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-[#06284B]">Guest-Ready Standards:</span> Reliable turnover cleaning tailored for vacation homes across Newport, Middletown, and Portsmouth.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Checklist */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-3 block">
              Airbnb & Vacation Rental Cleaning
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-5 font-display leading-[1.15]">
              Every Stay Deserves a Fresh Start.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              Make a great first impression with professional cleaning solutions for Airbnb properties and vacation rentals throughout Newport County. NOVA Facility Solutions helps hosts and property managers prepare welcoming spaces for incoming guests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-9">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#EAF5FB] text-[#168AC1] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onRequestAirbnbQuote}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#06284B] hover:bg-[#103A63] active:bg-[#06284B] rounded-md transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#168AC1] cursor-pointer"
            >
              <span>Request Vacation Rental Cleaning</span>
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
