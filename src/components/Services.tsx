import React from 'react';
import { Building2, Home, Sparkles, Truck, HardHat, ArrowRight } from 'lucide-react';
import commOfficeImg from '../assets/images/service_commercial_office_1794313530176.jpg';
import airbnbImg from '../assets/images/service_airbnb_coastal_1794313530843.jpg';
import deepCleanImg from '../assets/images/service_deep_clean_1794313531219.jpg';
import moveInOutImg from '../assets/images/service_move_in_out_1795394681737.jpg';
import postConstImg from '../assets/images/service_post_construction_1794313530711.jpg';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const serviceList = [
    {
      id: 'Commercial Cleaning',
      title: 'Commercial Cleaning',
      icon: Building2,
      image: commOfficeImg,
      summary:
        'Professional cleaning solutions for offices, commercial properties, and business facilities.',
      highlights: [
        'Customized cleaning schedules',
        'Routine maintenance protocols',
        'Professional business presentation',
      ],
      buttonLabel: 'Request Commercial Cleaning',
    },
    {
      id: 'Airbnb Cleaning',
      title: 'Airbnb & Vacation Rental Cleaning',
      icon: Home,
      image: airbnbImg,
      summary:
        'Cleaning solutions designed for Airbnb properties, short-term rentals, and vacation accommodations.',
      highlights: [
        'Thorough turnover cleaning',
        'Guest-ready immaculate presentation',
        'Flexible turnover scheduling',
      ],
      buttonLabel: 'Request Airbnb Cleaning',
    },
    {
      id: 'Deep Cleaning',
      title: 'Deep Cleaning',
      icon: Sparkles,
      image: deepCleanImg,
      summary:
        'Detailed cleaning services for spaces requiring additional attention beyond routine cleaning.',
      highlights: [
        'Comprehensive surface detailing',
        'Intensive sanitation focus',
        'Scheduled or periodic care',
      ],
      buttonLabel: 'Request Deep Cleaning',
    },
    {
      id: 'Move-In / Move-Out Cleaning',
      title: 'Move-In / Move-Out Cleaning',
      icon: Truck,
      image: moveInOutImg,
      summary:
        'Professional cleaning for homes, apartments, rental properties, and occupancy transitions.',
      highlights: [
        'Tenancy turnover preparation',
        'Deep cabinet and fixture detailing',
        'Smooth property transitions',
      ],
      buttonLabel: 'Request Move-In / Move-Out Cleaning',
    },
    {
      id: 'Post-Construction Cleaning',
      title: 'Post-Construction Cleaning',
      icon: HardHat,
      image: postConstImg,
      summary:
        'Cleaning solutions for newly constructed and renovated properties.',
      highlights: [
        'Post-project handover preparation',
        'Fine dust removal & glass detailing',
        'Ready for new occupancy',
      ],
      buttonLabel: 'Request Post-Construction Cleaning',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-2 block">
            Our Professional Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-4 font-display">
            Cleaning Solutions Tailored to Your Property
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            From commercial environments to vacation rentals, we provide flexible solutions designed around your needs.
          </p>
        </div>

        {/* 5 Premium Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            // First 2 cards can span nicely on desktop or layout as 3 + 2 grid
            return (
              <div
                key={service.id}
                className="group flex flex-col bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-md shadow-sm border border-slate-200/60">
                    <Icon className="w-4 h-4 text-[#06284B]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-slate-400 block mb-1">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#06284B] mb-2 font-display">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.summary}
                    </p>

                    <ul className="space-y-1.5 mb-6 text-xs text-slate-600 border-t border-slate-100 pt-3">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#168AC1]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pre-selecting CTA button */}
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#06284B] bg-[#EAF5FB] hover:bg-[#06284B] hover:text-white rounded-md transition-colors border border-[#168AC1]/20 cursor-pointer group/btn"
                  >
                    <span>{service.buttonLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#168AC1] group-hover/btn:text-white transition-colors" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
