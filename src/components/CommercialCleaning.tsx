import React from 'react';
import { Building, Briefcase, Landmark, Stethoscope, Store, ArrowRight, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import commBoardroomImg from '../assets/images/commercial_boardroom_lobby_1795394681516.jpg';

interface CommercialCleaningProps {
  onRequestProposal: (industry?: string) => void;
}

export const CommercialCleaning: React.FC<CommercialCleaningProps> = ({ onRequestProposal }) => {
  const industries = [
    {
      title: 'Offices & Corporate Spaces',
      icon: Briefcase,
      description: 'Cleaning solutions for offices and shared workplaces.',
      features: ['Reception & lobby detailing', 'Workstation sanitation', 'Conference room readiness'],
    },
    {
      title: 'Commercial Buildings',
      icon: Building,
      description: 'Cleaning services for business properties and commercial facilities.',
      features: ['Multi-tenant common areas', 'Hallways & stairwells', 'Restroom maintenance'],
    },
    {
      title: 'Property Management Companies',
      icon: Landmark,
      description: 'Cleaning solutions for managed properties, common areas, and turnover projects.',
      features: ['Portfolio scheduled maintenance', 'Common area sanitizing', 'Turnover transitions'],
    },
    {
      title: 'Professional Offices & Clinics',
      icon: Stethoscope,
      description:
        'Cleaning services for professional workplaces, with any specialized sanitation requirements subject to qualification and agreement.',
      features: ['Hygienic surface protocols', 'Discreet off-hours scheduling', 'Compliant care plans'],
    },
    {
      title: 'Retail & Business Facilities',
      icon: Store,
      description: 'Cleaning for commercial establishments and customer-facing environments.',
      features: ['High-traffic floor cleaning', 'Display & entryway glass', 'Spotless customer impression'],
    },
  ];

  return (
    <section id="commercial" className="py-16 sm:py-24 bg-[#06284B] text-white relative overflow-hidden">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#168AC1]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#103A63]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Top Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-3 block">
              Primary Focus · Commercial Cleaning
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5 font-display leading-[1.15]">
              A Professional Environment Starts With a Professional Clean.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Your business deserves a clean, welcoming environment. NOVA Facility Solutions offers flexible commercial cleaning solutions designed to support your daily operations and help maintain a polished professional space.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:items-start lg:items-end justify-end">
            <button
              type="button"
              onClick={() => onRequestProposal()}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#06284B] bg-white hover:bg-slate-100 active:bg-slate-200 rounded-md transition-all shadow-md hover:shadow-lg focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
            >
              <span>Request a Commercial Cleaning Proposal</span>
              <ArrowRight className="ml-2 w-4 h-4 text-[#168AC1]" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-3">
              <ShieldCheck className="w-4 h-4 text-[#168AC1]" />
              <span>Tailored proposal based on square footage & frequency</span>
            </div>
          </div>
        </div>

        {/* Feature Image & Value Banner */}
        <div className="relative rounded-xl overflow-hidden border border-slate-700/60 bg-[#103A63]/50 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 lg:p-10 space-y-5">
              <span className="text-xs font-semibold text-[#168AC1] tracking-wider uppercase block">
                Commercial Accountability
              </span>
              <h3 className="text-2xl font-bold text-white font-display">
                Engineered for Corporate & Commercial Standards
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether you oversee single executive suites, multi-tenant facilities, or professional clinics in Newport County, our service plans maintain pristine environments without disrupting day-to-day operations.
              </p>
              <div className="pt-2 space-y-2.5 text-xs text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#168AC1] shrink-0" />
                  <span>Flexible shifts: Evening, early morning, or customized recurring hours</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#168AC1] shrink-0" />
                  <span>Routine quality checkpoints and dedicated account communication</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 h-64 lg:h-80 relative overflow-hidden">
              <img
                src={commBoardroomImg}
                alt="Immaculate executive corporate boardroom and glass hallway serviced by NOVA Facility Solutions"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06284B] via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </div>

        {/* 5 Industry-Specific Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.title}
                className="bg-[#103A63]/40 border border-slate-700/60 rounded-lg p-6 hover:border-[#168AC1]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-[#06284B] border border-slate-700 flex items-center justify-center text-[#168AC1] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 font-display">
                    {ind.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {ind.description}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-400 mb-6">
                    {ind.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#168AC1]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestProposal(ind.title)}
                  className="inline-flex items-center text-xs font-semibold text-[#168AC1] hover:text-white transition-colors cursor-pointer group"
                >
                  <span>Inquire for this facility</span>
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
