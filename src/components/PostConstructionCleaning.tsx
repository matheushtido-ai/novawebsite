import React from 'react';
import { ArrowRight, Check, Hammer } from 'lucide-react';
import postRenovationImg from '../assets/images/post_construction_renovation_1795394681025.jpg';

interface PostConstructionCleaningProps {
  onRequestEstimate: () => void;
}

export const PostConstructionCleaning: React.FC<PostConstructionCleaningProps> = ({ onRequestEstimate }) => {
  const features = [
    'General Construction Dust Removal',
    'Interior Surface Cleaning',
    'Floor Cleaning',
    'Window & Glass Cleaning',
    'Kitchen & Bathroom Cleaning',
    'Final Detail Cleaning',
    'Newly Renovated Property Cleaning',
  ];

  return (
    <section id="post-construction" className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Feature Grid */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-3">
              <Hammer className="w-3.5 h-3.5" />
              <span>Post-Construction & Renovation Cleaning</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-5 font-display leading-[1.15]">
              The Final Touch Your Project Deserves.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
              From renovations to newly completed properties, NOVA Facility Solutions offers post-construction cleaning solutions to help prepare spaces for their next chapter.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {features.map((feat) => (
                <div key={feat} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#168AC1]/10 text-[#168AC1] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm text-slate-700">{feat}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 italic mb-8">
              All services are subject to the agreed project scope.
            </p>

            <div>
              <button
                type="button"
                onClick={onRequestEstimate}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#06284B] hover:bg-[#103A63] active:bg-[#06284B] rounded-md transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#168AC1] cursor-pointer"
              >
                <span>Get a Post-Construction Estimate</span>
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Newly Completed Architectural Space Image */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] bg-white">
              <img
                src={postRenovationImg}
                alt="Newly renovated modern property interior with marble island and spotless hardwood floors after post-construction cleaning"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-lg border border-slate-200/80 shadow-md">
                <span className="text-xs font-semibold text-[#06284B] block">Turnkey Handover Readiness</span>
                <span className="text-[11px] text-slate-500">Fine drywall dust mitigation & window detailing</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
