import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const ConversionBanner: React.FC = () => {
  const navigate = useNavigate();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-gradient-to-b from-[#231957] via-[#1E154B] to-[#19113F] py-20 px-4 sm:px-6 lg:px-8 text-center text-white reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      {/* Flowing Translucent Violet Wave Background */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,192 C240,120 480,260 720,180 C960,100 1200,220 1440,140"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="1.5"
        />
        <path
          d="M0,224 C280,140 520,280 760,196 C1000,112 1220,240 1440,164"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M0,256 C320,170 560,295 820,210 C1060,130 1260,250 1440,188"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1"
          opacity="0.45"
        />
      </svg>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3.5">
          Take Control of Your Classroom
        </h2>
        <p className="text-base text-violet-200/90 leading-relaxed mb-8">
          Experience real-time attendance tracking today.
        </p>
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="inline-flex items-center justify-center rounded-full bg-white hover:bg-violet-50 active:scale-[0.98] text-[#1E1645] text-sm font-semibold px-8 py-3.5 shadow-[0_14px_35px_-8px_rgba(167,139,250,0.45)] transition-all duration-200"
        >
          Get Started for Free
        </button>
      </div>
    </section>
  );
};

export default ConversionBanner;
