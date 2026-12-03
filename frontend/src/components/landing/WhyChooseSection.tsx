import React from 'react';
import { ScanFace, Clock3, BarChart3 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const WhyChooseSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const pillars = [
    {
      icon: ScanFace,
      title: 'Face-Scan Check-In',
      description:
        'Fast, contactless biometric verification inside the browser with zero raw photo storage and instant liveness confirmation.',
    },
    {
      icon: Clock3,
      title: 'Automated Timesheets',
      description:
        'Eliminate manual roll calls and spreadsheets. Every verified check-in compiles automatically into accurate, audit-ready logs.',
    },
    {
      icon: BarChart3,
      title: 'Instant Analytics Reports',
      description:
        'Monitor daily attendance rates, punctuality metrics, and department trends in real time from a single clean workspace.',
    },
  ];

  return (
    <section
      id="features"
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8FF] border-y border-violet-100/70 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645] text-center mb-14">
          Why Choose AttendEase?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-violet-200/80 shadow-[0_8px_24px_-6px_rgba(109,40,217,0.16)] flex items-center justify-center text-violet-700 mb-5 group-hover:-translate-y-1 group-hover:bg-violet-700 group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6 stroke-[1.9]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E1645] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5B5575] leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
