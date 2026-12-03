import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PricingModalProps {
  open: boolean;
  onClose: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();

  if (!open) return null;

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      period: 'free forever',
      desc: 'For small classrooms and pilot teams.',
      features: ['Up to 100 members', 'Browser face-scan verification', 'CSV attendance export'],
      highlight: false,
    },
    {
      name: 'Pro Team',
      price: '$14',
      period: 'per month',
      desc: 'For growing teams and academic departments.',
      features: ['Up to 1,000 members', 'Real-time analytics & webhooks', 'Smart geofencing & payroll sync'],
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: '$59',
      period: 'per month',
      desc: 'For multi-campus organizations.',
      features: ['Unlimited rosters & sites', 'SSO (Google, Okta, SAML)', 'Dedicated deployment support'],
      highlight: false,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1645]/40 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white border border-violet-100 shadow-[0_24px_70px_-12px_rgba(30,22,69,0.28)] p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close pricing dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-violet-50 hover:bg-violet-100 text-[#1E1645] flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-100 mb-3">
            Simple, Transparent Pricing
          </span>
          <h2 id="pricing-modal-title" className="text-2xl sm:text-3xl font-bold text-[#1E1645]">
            Choose the right plan for your team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 flex flex-col justify-between border transition-all ${
                plan.highlight
                  ? 'bg-[#FAF8FF] border-violet-400 shadow-[0_14px_35px_-10px_rgba(109,40,217,0.2)]'
                  : 'bg-white border-violet-100'
              }`}
            >
              <div>
                <h3 className="text-base font-semibold text-[#1E1645]">{plan.name}</h3>
                <p className="text-xs text-[#645E80] mt-1 mb-4">{plan.desc}</p>
                <div className="flex items-baseline gap-1.5 mb-5">
                  <span className="text-3xl font-bold text-[#1E1645] tabular-nums">{plan.price}</span>
                  <span className="text-xs text-[#645E80]">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-[#4C4766]">
                      <Check className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  onClose();
                  navigate('/register');
                }}
                className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-violet-700 hover:bg-violet-800 text-white shadow-sm'
                    : 'bg-violet-50 hover:bg-violet-100 text-violet-900'
                }`}
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingModal;
