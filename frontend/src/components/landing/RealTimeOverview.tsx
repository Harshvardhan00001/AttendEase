import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const RealTimeOverview: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="overview"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 bg-white reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645] text-center mb-12">
          Real-Time Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Present Today */}
          <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-7 shadow-[0_10px_35px_-12px_rgba(91,33,182,0.1)] hover:shadow-[0_18px_45px_-12px_rgba(91,33,182,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#645E80] mb-2">Present Today</p>
                <p className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1645] tabular-nums">
                  94%
                </p>
              </div>
              <div className="w-28 h-16 shrink-0">
                <svg viewBox="0 0 120 64" className="w-full h-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="presentSparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 54 C18 52, 24 40, 42 42 C58 44, 68 24, 86 22 C98 20, 108 10, 120 8 L120 64 L0 64 Z"
                    fill="url(#presentSparkFill)"
                  />
                  <path
                    d="M0 54 C18 52, 24 40, 42 42 C58 44, 68 24, 86 22 C98 20, 108 10, 120 8"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: On-Time Rate */}
          <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-7 shadow-[0_10px_35px_-12px_rgba(91,33,182,0.1)] hover:shadow-[0_18px_45px_-12px_rgba(91,33,182,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#645E80] mb-2">On-Time Rate</p>
                <p className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1645] tabular-nums">
                  98%
                </p>
              </div>
              <div className="w-28 h-16 shrink-0">
                <svg viewBox="0 0 120 64" className="w-full h-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="onTimeSparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 52 C20 50, 32 45, 48 36 C64 28, 76 32, 92 18 C102 10, 112 9, 120 6 L120 64 L0 64 Z"
                    fill="url(#onTimeSparkFill)"
                  />
                  <path
                    d="M0 52 C20 50, 32 45, 48 36 C64 28, 76 32, 92 18 C102 10, 112 9, 120 6"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 3: Total Employees */}
          <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-7 shadow-[0_10px_35px_-12px_rgba(91,33,182,0.1)] hover:shadow-[0_18px_45px_-12px_rgba(91,33,182,0.18)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#645E80] mb-2">Total Employees</p>
              <p className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1645] tabular-nums">
                1,240
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-100">
                Active Roster
              </span>
              <span className="text-xs text-[#645E80]">Verified daily</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealTimeOverview;
