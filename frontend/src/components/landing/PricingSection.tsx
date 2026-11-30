import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const PricingSection: React.FC = () => {
  const navigate = useNavigate();
  const [isAnnual, setIsAnnual] = useState<boolean>(true);
  const { ref, isVisible } = useScrollReveal();

  const tiers = [
    {
      name: 'Individual Educator',
      desc: 'For instructors running small-to-medium lecture sections.',
      priceMonthly: 0,
      priceAnnual: 0,
      period: 'free forever',
      highlighted: false,
      features: [
        'Up to 2 active classrooms',
        'Up to 100 registered students',
        'Campus subnet gateway enforcement',
        'Client-side face descriptor verification',
        'Standard CSV roster export',
        'Runs natively in all mobile browsers',
      ],
      cta: 'Start free',
      ctaStyle: 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-300',
    },
    {
      name: 'Department Pro',
      desc: 'For academic departments needing live socket streams and multi-subnet CIDR rules.',
      priceMonthly: 19,
      priceAnnual: 14,
      period: 'per month',
      highlighted: true,
      features: [
        'Unlimited classrooms & sections',
        'Up to 1,000 registered students',
        'Live WebSocket real-time attendance streaming',
        'Multi-subnet CIDR & BSSID configuration',
        'Cellular & VPN tamper anomaly logging',
        'Direct Canvas & Blackboard LMS export format',
        'Faculty override & manual check-in tools',
        'Priority technical support',
      ],
      cta: 'Start 14-day trial',
      ctaStyle: 'bg-slate-950 hover:bg-slate-800 text-white shadow-sm',
    },
    {
      name: 'Campus Enterprise',
      desc: 'For multi-building colleges, institutions, and training academies.',
      priceMonthly: 79,
      priceAnnual: 59,
      period: 'per month',
      highlighted: false,
      features: [
        'Unlimited campuses, buildings & classrooms',
        'Unlimited registered student roster',
        'Multi-gateway mesh & reverse-DNS integration',
        'Automated SIS API webhooks & gradebook push',
        'SAML 2.0 / Okta / Google Workspace SSO',
        'FERPA & institutional privacy audit package',
        'Dedicated deployment architect & 99.9% SLA',
      ],
      cta: 'Deploy campus-wide',
      ctaStyle: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200',
    },
  ];

  return (
    <section
      id="pricing"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
            Transparent pricing for educators and institutions.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            No hardware purchases, no long-term vendor lock-in, and cancel anytime.
          </p>
        </div>

        {/* Smooth Sliding Pill Toggle */}
        <div className="relative inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-medium select-none">
          <div
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-xs transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isAnnual ? 'left-[calc(50%+2px)]' : 'left-1'
            }`}
          />
          <button
            onClick={() => setIsAnnual(false)}
            className={`relative z-10 px-4 py-1.5 transition-colors duration-200 ${
              !isAnnual ? 'text-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`relative z-10 px-4 py-1.5 transition-colors duration-200 ${
              isAnnual ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual (Save 30%)
          </button>
        </div>
      </div>

      {/* Tiers Grid with Hover Elevations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {tiers.map((tier, idx) => {
          const price = isAnnual ? tier.priceAnnual : tier.priceMonthly;

          return (
            <div
              key={idx}
              className={`p-8 rounded-xl border flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg ${
                tier.highlighted
                  ? 'border-indigo-600 bg-white shadow-md ring-1 ring-indigo-600/30'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-slate-950">{tier.name}</h3>
                  {tier.highlighted && (
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-600 text-white shadow-xs">
                      Recommended
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500 min-h-[32px] mb-6 leading-relaxed">
                  {tier.desc}
                </p>

                <div className="flex items-baseline gap-1.5 mb-6 pb-6 border-b border-slate-100">
                  <span
                    key={price}
                    className="text-4xl font-bold tracking-tight text-slate-950 animate-enter-1 inline-block"
                  >
                    ${price}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    /{tier.period}
                  </span>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">
                    Included capabilities
                  </div>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate('/register')}
                className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 ${tier.ctaStyle}`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PricingSection;
