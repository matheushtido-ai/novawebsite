import React from 'react';
import { ArrowRight, ClipboardList, FileCheck, CalendarCheck } from 'lucide-react';

interface OurProcessProps {
  onGetStarted: () => void;
}

export const OurProcess: React.FC<OurProcessProps> = ({ onGetStarted }) => {
  const steps = [
    {
      step: '01',
      title: 'Tell Us What You Need',
      description: 'Complete a short form describing your property and cleaning needs.',
      icon: ClipboardList,
    },
    {
      step: '02',
      title: 'Receive a Personalized Quote',
      description: 'Our team reviews your request and discusses the details of your service.',
      icon: FileCheck,
    },
    {
      step: '03',
      title: 'Schedule Your Service',
      description: 'Coordinate a convenient cleaning schedule based on availability.',
      icon: CalendarCheck,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-2 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-4 font-display">
            Simple. Professional. Convenient.
          </h2>
          <p className="text-base text-slate-600">
            A straightforward process from initial inquiry to scheduled service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-lg p-8 border border-slate-200/80 shadow-xs relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold text-[#168AC1] font-display">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-md bg-[#EAF5FB] flex items-center justify-center text-[#06284B]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#06284B] mb-3 font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="text-xs font-mono text-slate-400">
                  Step {idx + 1} of 3
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onGetStarted}
            className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-[#06284B] hover:bg-[#103A63] active:bg-[#06284B] rounded-md transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#168AC1] cursor-pointer"
          >
            <span>Get Started Today</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
