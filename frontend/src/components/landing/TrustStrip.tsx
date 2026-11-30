import React from 'react';
import { Lock, Wifi, Zap, ShieldCheck, Database, Globe } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const TrustStrip: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const specs = [
    {
      icon: Lock,
      title: '0 Bytes Stored',
      detail: 'Raw camera pixels never leave browser memory; purged within 20ms.',
    },
    {
      icon: Wifi,
      title: 'Subnet CIDR Gate',
      detail: 'Off-campus cellular or residential IP connections rejected at perimeter.',
    },
    {
      icon: Zap,
      title: '128-d Vector Math',
      detail: 'Euclidean distance matching calculated client-side via WebAssembly.',
    },
    {
      icon: ShieldCheck,
      title: 'FERPA & GDPR Compliant',
      detail: 'Zero biometric database liability under student privacy statutes.',
    },
    {
      icon: Database,
      title: 'Live CSV & SIS Sync',
      detail: 'Millisecond-timestamped audit trails ready for Canvas or Blackboard.',
    },
    {
      icon: Globe,
      title: 'Zero App Installs',
      detail: 'Runs directly in standard mobile Safari, Chrome, Edge, and Firefox.',
    },
  ];

  return (
    <section
      ref={ref}
      className={`border-y border-slate-200 bg-slate-50/70 py-10 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {specs.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <div
                key={index}
                className="flex flex-col transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2 mb-1.5 text-slate-900 font-semibold text-xs">
                  <Icon className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{spec.title}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  {spec.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
