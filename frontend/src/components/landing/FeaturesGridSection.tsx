import React, { useEffect, useState } from 'react';
import { ScanFace, Wifi, LineChart, MailCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface FeatureCardItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FEATURES: FeatureCardItem[] = [
  {
    id: 'face-recognition',
    title: 'Face Recognition',
    subtitle: 'Biometric attendance tracking',
    icon: ScanFace,
  },
  {
    id: 'wifi-verification',
    title: 'Classroom Wi-Fi Verification',
    subtitle: 'Secure network access',
    icon: Wifi,
  },
  {
    id: 'live-dashboard',
    title: 'Live Dashboard',
    subtitle: 'Real-time analytics & insights',
    icon: LineChart,
  },
  {
    id: 'email-verification',
    title: 'College Email Verification',
    subtitle: 'Institutional domain check',
    icon: MailCheck,
  },
];

export const FeaturesGridSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [pulseIndex, setPulseIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Sequential card reveal & border highlight matching the video sequence
  useEffect(() => {
    if (!isVisible) return;

    const timers: number[] = [];
    FEATURES.forEach((_, idx) => {
      const revealTimer = window.setTimeout(() => {
        setRevealedCount((prev) => Math.max(prev, idx + 1));
        setPulseIndex(idx);
      }, idx * 180);
      timers.push(revealTimer);
    });

    const clearPulse = window.setTimeout(() => {
      setPulseIndex(null);
    }, FEATURES.length * 180 + 450);
    timers.push(clearPulse);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [isVisible]);

  return (
    <section
      id="features"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8FF] border-y border-violet-100/80"
    >
      <div className="max-w-4xl mx-auto">
        {/* Centered Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 reveal-init ${
            isVisible ? 'reveal-active' : ''
          }`}
        >
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide text-violet-700 bg-violet-100/80 border border-violet-200/80 mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#1E1645] leading-tight mb-3.5">
            Everything you need in one platform.
          </h2>
          <p className="text-base text-[#5B5575] leading-relaxed">
            Real-time biometric check-ins, classroom network verification, and live analytics built for modern campuses and teams.
          </p>
        </div>

        {/* 2x2 Interactive Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const isRevealed = idx < revealedCount;
            const isPulsing = pulseIndex === idx;
            const isHovered = hoveredId === feature.id;
            const isHighlighted = isHovered || isPulsing;

            return (
              <div
                key={feature.id}
                onMouseEnter={() => setHoveredId(feature.id)}
                onMouseLeave={() => setHoveredId(null)}
                tabIndex={0}
                onFocus={() => setHoveredId(feature.id)}
                onBlur={() => setHoveredId(null)}
                className={`group relative overflow-hidden rounded-2xl border px-7 py-10 text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                  isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } ${
                  isHighlighted
                    ? 'border-violet-500 bg-gradient-to-b from-[#EDE9FE] via-[#F7F5FF] to-white shadow-[0_22px_50px_-12px_rgba(109,40,217,0.28)] -translate-y-1'
                    : 'border-violet-200/75 bg-white shadow-[0_10px_30px_-14px_rgba(91,33,182,0.12)]'
                }`}
              >
                {/* Top Soft Radiant Violet Highlight Glow */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 transition-opacity duration-300 ${
                    isHighlighted ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.18), transparent 70%)',
                  }}
                  aria-hidden="true"
                />

                {/* Icon Container */}
                <div className="relative z-10 flex justify-center mb-5">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white border-violet-500 shadow-[0_10px_28px_-4px_rgba(109,40,217,0.5)] scale-105'
                        : 'bg-violet-50/90 text-violet-700 border-violet-200/80'
                    }`}
                  >
                    <Icon className="w-7 h-7 stroke-[1.75]" />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-[#1E1645] mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#5B5575]">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGridSection;
