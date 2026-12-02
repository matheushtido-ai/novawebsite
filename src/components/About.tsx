import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import aboutLobbyImg from '../assets/images/about_commercial_lobby_1795394699632.jpg';

interface AboutProps {
  onDiscoverServices: () => void;
}

export const About: React.FC<AboutProps> = ({ onDiscoverServices }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with architectural framing */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] bg-white">
                <img
                  src={aboutLobbyImg}
                  alt="Sunlit modern commercial building atrium and glass corridor maintained by NOVA Facility Solutions"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Quiet commitment callout */}
              <div className="mt-4 p-4 bg-white rounded-lg border border-slate-200/90 shadow-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#168AC1] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-[#06284B] font-semibold">Client-Centric Service:</strong> We customize cleaning protocols to match your operational schedule and specific property requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Description */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-3 block">
              About NOVA Facility Solutions
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight leading-tight mb-6 font-display">
              Elevating Cleanliness. Enhancing Every Space.
            </h2>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                At NOVA Facility Solutions, we believe that a clean environment makes a meaningful difference in the way people work, live, and experience a property.
              </p>
              <p>
                We provide professional cleaning solutions tailored to the needs of commercial businesses, vacation rentals, residential properties, and newly constructed spaces.
              </p>
              <p>
                Our approach focuses on understanding the cleaning requirements of each property and developing service plans that fit its needs.
              </p>
              <p>
                Serving Portsmouth, Newport, Middletown, and surrounding Rhode Island communities, NOVA Facility Solutions is committed to helping properties look their best.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <button
                type="button"
                onClick={onDiscoverServices}
                className="inline-flex items-center text-sm font-semibold text-[#06284B] hover:text-[#168AC1] group transition-colors cursor-pointer"
              >
                <span>Discover Our Services</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 text-[#168AC1]" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
