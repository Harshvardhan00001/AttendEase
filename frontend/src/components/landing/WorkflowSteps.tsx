import React, { useEffect, useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface StepItem {
  num: string;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    num: '01.',
    title: '01. Enroll',
    description:
      'Students verify their institutional email and generate a local 128-d face descriptor once in browser memory.',
  },
  {
    num: '02.',
    title: '02. Track',
    description:
      'Classroom Wi-Fi subnet gating and instant biometric matching confirm presence in under a second.',
  },
  {
    num: '03.',
    title: '03. Report',
    description:
      'Verified check-ins stream straight to your live roster with instant analytics and one-click CSV export.',
  },
];

export const WorkflowSteps: React.FC = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [activeStep, setActiveStep] = useState<number>(0);

  // Sequential timeline sweep animation when scrolled into view
  useEffect(() => {
    if (!isVisible) return;

    const t1 = window.setTimeout(() => setActiveStep(1), 150);
    const t2 = window.setTimeout(() => setActiveStep(2), 750);
    const t3 = window.setTimeout(() => setActiveStep(3), 1350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isVisible]);

  // Progress bar width across the 3 centered nodes (0% -> 50% -> 100%)
  const progressPercent = activeStep <= 1 ? 0 : activeStep === 2 ? 50 : 100;

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-white reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645] mb-3">
            Streamlined Workflow
          </h2>
          <p className="text-base text-[#5B5575] leading-relaxed">
            Three steps from enrollment to real-time biometric verification and reporting.
          </p>
        </div>

        {/* 3-Step Horizontal Timeline */}
        <div className="relative">
          {/* Desktop Connecting Track + Animated Violet Beam */}
          <div
            className="hidden md:block absolute top-7 left-[16.666%] right-[16.666%] h-0.5 bg-violet-100 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-violet-500 via-violet-600 to-indigo-600 shadow-[0_0_12px_rgba(124,58,237,0.65)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
            {STEPS.map((step, idx) => {
              const stepNumber = idx + 1;
              const isReached = activeStep >= stepNumber;
              const isCurrent = activeStep === stepNumber;

              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(stepNumber)}
                  className="flex flex-col items-center text-center group focus-visible:outline-none"
                >
                  {/* Numbered Circle Node */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold tracking-tight border-2 transition-all duration-500 mb-6 ${
                      isReached
                        ? 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white border-violet-500 shadow-[0_10px_28px_-4px_rgba(109,40,217,0.48)]'
                        : 'bg-white text-[#645E80] border-violet-200 group-hover:border-violet-400'
                    } ${isCurrent ? 'ring-4 ring-violet-200/80 scale-105' : ''}`}
                  >
                    {step.num}
                  </div>

                  {/* Step Title & Copy */}
                  <h3 className="text-lg font-semibold text-[#1E1645] mb-2 group-hover:text-violet-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#5B5575] leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSteps;
