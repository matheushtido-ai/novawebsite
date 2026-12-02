import React from 'react';
import { MapPin, Navigation, Info, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ServiceAreasProps {
  onContactLocation: (location: string) => void;
}

export const ServiceAreas: React.FC<ServiceAreasProps> = ({ onContactLocation }) => {
  return (
    <section id="service-areas" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-2 block">
            Local Rhode Island Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-4 font-display">
            Proudly Serving Newport County & Surrounding Communities
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Delivering dedicated commercial and property cleaning solutions across Aquidneck Island and neighboring Rhode Island areas.
          </p>
        </div>

        {/* Primary Service Areas: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {siteConfig.primaryLocations.map((loc) => (
            <div
              key={loc.name}
              className="bg-[#F5F7FA] rounded-lg border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-md bg-[#06284B] text-white flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-[#168AC1]" />
                  </div>
                  <span className="text-xs font-medium text-[#168AC1] bg-[#EAF5FB] px-2.5 py-1 rounded">
                    Primary Service Area
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-[#06284B] mb-2 font-display">
                  {loc.name}, Rhode Island
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {loc.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onContactLocation(`${loc.name}, RI`)}
                className="inline-flex items-center text-xs font-semibold text-[#06284B] hover:text-[#168AC1] transition-colors cursor-pointer group"
              >
                <span>Request service in {loc.name}</span>
                <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#168AC1]" />
              </button>
            </div>
          ))}
        </div>

        {/* Additional Areas We May Serve */}
        <div className="bg-[#EAF5FB]/60 border border-[#168AC1]/20 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06284B]">
                <Navigation className="w-4 h-4 text-[#168AC1]" />
                <span>Additional Areas We May Serve</span>
              </div>
              <h4 className="text-lg font-bold text-[#06284B]">
                Jamestown, Rhode Island & Tiverton, Rhode Island
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#168AC1] shrink-0" />
                <span>Contact us to confirm service availability in your location.</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onContactLocation('Jamestown or Tiverton, RI')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#06284B] bg-white hover:bg-slate-50 border border-slate-200 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Check Availability</span>
              <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
