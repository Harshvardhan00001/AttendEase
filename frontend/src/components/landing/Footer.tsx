import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="border-t border-slate-200 bg-white py-14 px-4 sm:px-6 lg:px-8 text-xs text-slate-600">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div
              onClick={() => navigate('/')}
              className="cursor-pointer inline-flex items-center gap-2"
            >
              <Logo size="sm" showText={true} showTagline={false} versionBadge="v2.4" />
            </div>
            <p className="text-slate-500 max-w-xs leading-relaxed">
              Smart attendance verification combining on-premises network gateway validation and ephemeral client-side biometric matching.
            </p>
          </div>

          {/* Architecture */}
          <div className="space-y-2.5">
            <div className="font-semibold text-slate-900 uppercase font-mono tracking-wider text-[11px]">
              Architecture
            </div>
            <ul className="space-y-1.5 text-slate-600">
              <li>
                <a href="#console" className="hover:text-slate-950 transition-colors">
                  Telemetry Console
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-slate-950 transition-colors">
                  System Data Flow
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-slate-950 transition-colors">
                  Subnet CIDR Gatekeeper
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-slate-950 transition-colors">
                  Client Biometric Vault
                </a>
              </li>
            </ul>
          </div>

          {/* Access */}
          <div className="space-y-2.5">
            <div className="font-semibold text-slate-900 uppercase font-mono tracking-wider text-[11px]">
              Portals
            </div>
            <ul className="space-y-1.5 text-slate-600">
              <li>
                <button
                  onClick={() => navigate('/login')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Instructor Sign In
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/login')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Student Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/demo')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Demo Credentials
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance */}
          <div className="space-y-2.5">
            <div className="font-semibold text-slate-900 uppercase font-mono tracking-wider text-[11px]">
              Compliance & Legal
            </div>
            <ul className="space-y-1.5 text-slate-600">
              <li>
                <a href="#security" className="hover:text-slate-950 transition-colors">
                  FERPA Compliance
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-slate-950 transition-colors">
                  GDPR Article 9 Standard
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-slate-950 transition-colors">
                  Zero Photo Retention Policy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-slate-950 transition-colors">
                  Privacy FAQ
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} AttendEase. Cryptographically certified on-premises attendance.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Verification Gateway Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
