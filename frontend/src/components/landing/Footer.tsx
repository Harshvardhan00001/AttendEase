import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#18103D] border-t border-white/10 text-violet-200/80 py-14 px-4 sm:px-6 lg:px-8 text-xs">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">
          {/* Product */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Product</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features &amp; Face Scan
                </a>
              </li>
              <li>
                <a href="#overview" className="hover:text-white transition-colors">
                  Real-Time Overview
                </a>
              </li>
              <li>
                <a href="#workflows" className="hover:text-white transition-colors">
                  Smart Workflows
                </a>
              </li>
              <li>
                <a href="#integrations" className="hover:text-white transition-colors">
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/demo')}
                  className="hover:text-white transition-colors"
                >
                  Book a Demo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="hover:text-white transition-colors"
                >
                  Instructor &amp; Admin Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="hover:text-white transition-colors"
                >
                  Student Check-In
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="hover:text-white transition-colors"
                >
                  Create Free Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/demo')}
                  className="hover:text-white transition-colors"
                >
                  Demo Credentials
                </button>
              </li>
              <li>
                <a href="#console" className="hover:text-white transition-colors">
                  Verification Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-violet-300/70 text-[11px]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white font-semibold hover:opacity-90 transition-opacity"
          >
            <img
              src="/dark mode logo.png"
              alt="AttendEase Logo"
              className="w-7 h-7 rounded-xl object-contain"
            />
            <span className="text-sm font-bold tracking-tight">AttendEase</span>
          </button>
          <div>
            &copy; {new Date().getFullYear()} AttendEase. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
