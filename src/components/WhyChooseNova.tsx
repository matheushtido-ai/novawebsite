import React from 'react';
import { Building2, ShieldCheck, Sliders, Calendar, Briefcase, MapPin } from 'lucide-react';

export const WhyChooseNova: React.FC = () => {
  const standards = [
    {
      title: 'Registered Business',
      description: 'A formally established cleaning company.',
      icon: Building2,
    },
    {
      title: 'Business Insurance',
      description: 'Commercial insurance coverage.',
      icon: ShieldCheck,
    },
    {
      title: 'Customized Solutions',
      description: 'Cleaning plans tailored to different property requirements.',
      icon: Sliders,
    },
    {
      title: 'Flexible Scheduling',
      description: 'Scheduling options based on service and availability.',
      icon: Calendar,
    },
    {
      title: 'Commercial Focus',
      description: 'Cleaning solutions designed around business needs.',
      icon: Briefcase,
    },
    {
      title: 'Local Rhode Island Coverage',
      description: 'Focused service throughout Newport County and surrounding communities.',
      icon: MapPin,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-2 block">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-4 font-display">
            The NOVA Standard
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A structured, reliable approach to property care built on accountability and commercial standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {standards.map((standard, index) => {
            const Icon = standard.icon;
            return (
              <div
                key={standard.title}
                className="p-6 bg-[#F5F7FA] rounded-lg border border-slate-200/80 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#168AC1] shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-[#06284B] mb-2 font-display">
                  {standard.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {standard.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
