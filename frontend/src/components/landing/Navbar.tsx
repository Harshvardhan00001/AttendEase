import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '../Logo';
import { PricingModal } from './PricingModal';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-violet-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-lg"
            >
              <Logo size="sm" />
              <span className="text-xl font-bold tracking-tight text-[#1E1645]">
                Attend<span className="text-violet-700">Ease</span>
              </span>
            </button>

            {/* Desktop Center-Right Links + CTA */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex items-center gap-7 text-sm font-medium text-[#4C4766]">
                <a
                  href="#features"
                  className="hover:text-violet-700 transition-colors"
                >
                  Features
                </a>
                <button
                  type="button"
                  onClick={() => setPricingOpen(true)}
                  className="hover:text-violet-700 transition-colors"
                >
                  Pricing
                </button>
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setResourcesOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-violet-700 transition-colors"
                    aria-expanded={resourcesOpen}
                  >
                    <span>Resources</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        resourcesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {resourcesOpen && (
                    <div className="absolute right-0 mt-3 w-52 rounded-2xl bg-white border border-violet-100 shadow-[0_18px_40px_-10px_rgba(30,22,69,0.16)] py-2 z-50">
                      <a
                        href="#overview"
                        onClick={() => setResourcesOpen(false)}
                        className="block px-4 py-2 text-sm text-[#4C4766] hover:bg-violet-50 hover:text-violet-800 transition-colors"
                      >
                        Real-Time Overview
                      </a>
                      <a
                        href="#workflows"
                        onClick={() => setResourcesOpen(false)}
                        className="block px-4 py-2 text-sm text-[#4C4766] hover:bg-violet-50 hover:text-violet-800 transition-colors"
                      >
                        Smart Workflows
                      </a>
                      <a
                        href="#integrations"
                        onClick={() => setResourcesOpen(false)}
                        className="block px-4 py-2 text-sm text-[#4C4766] hover:bg-violet-50 hover:text-violet-800 transition-colors"
                      >
                        Integrations
                      </a>
                      <div className="my-1.5 border-t border-violet-100" />
                      <button
                        type="button"
                        onClick={() => {
                          setResourcesOpen(false);
                          navigate('/demo');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-[#4C4766] hover:bg-violet-50 hover:text-violet-800 transition-colors"
                      >
                        Demo Credentials
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setResourcesOpen(false);
                          navigate('/login');
                        }}
                        className="w-full text-left px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50 transition-colors"
                      >
                        Sign In to Portal
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <button
                type="button"
                onClick={() => navigate('/register')}
                className="inline-flex items-center justify-center rounded-full bg-[#2D1B69] hover:bg-violet-800 active:scale-[0.98] text-white text-sm font-semibold px-6 py-2.5 shadow-[0_8px_20px_-6px_rgba(45,27,105,0.45)] transition-all duration-200"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              className="md:hidden p-2 rounded-lg text-[#1E1645] hover:bg-violet-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-violet-100 bg-white px-4 pt-3 pb-6 space-y-2">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C4766] hover:text-violet-700"
            >
              Features
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setPricingOpen(true);
              }}
              className="block w-full text-left py-2 text-sm font-medium text-[#4C4766] hover:text-violet-700"
            >
              Pricing
            </button>
            <a
              href="#workflows"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C4766] hover:text-violet-700"
            >
              Smart Workflows
            </a>
            <a
              href="#integrations"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#4C4766] hover:text-violet-700"
            >
              Integrations
            </a>
            <div className="pt-3 border-t border-violet-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login');
                }}
                className="w-full py-2.5 text-sm font-medium text-[#1E1645] bg-violet-50 rounded-full"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/register');
                }}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#2D1B69] rounded-full"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      <PricingModal open={pricingOpen} onClose={() => setPricingOpen(false)} />
    </>
  );
};

export default Navbar;
