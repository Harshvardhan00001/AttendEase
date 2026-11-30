import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';
import { ArrowRight, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand */}
          <div className="flex items-center gap-6">
            <div
              onClick={() => navigate('/')}
              className="cursor-pointer flex items-center gap-2.5 focus-visible:outline-none"
            >
              <Logo size="sm" showText={true} showTagline={false} versionBadge="v2.4" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600 font-medium">
              <a href="#console" className="hover:text-slate-900 transition-colors">
                Live Console
              </a>
              <a href="#comparison" className="hover:text-slate-900 transition-colors">
                Protocol Comparison
              </a>
              <a href="#how-it-works" className="hover:text-slate-900 transition-colors">
                Architecture
              </a>
              <a href="#security" className="hover:text-slate-900 transition-colors">
                Privacy & Cryptography
              </a>
              <a href="#faq" className="hover:text-slate-900 transition-colors">
                FAQ
              </a>
            </nav>
          </div>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-lg transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/register')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-slate-950 hover:bg-slate-800 active:bg-slate-900 px-4 py-2 rounded-lg transition-colors"
            >
              <span>Start session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <a
            href="#console"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Live Console
          </a>
          <a
            href="#comparison"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Protocol Comparison
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Architecture
          </a>
          <a
            href="#security"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Privacy & Cryptography
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            FAQ
          </a>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/login');
              }}
              className="w-full text-center py-2 text-sm font-medium text-slate-800 bg-slate-100 rounded-lg"
            >
              Sign in
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/register');
              }}
              className="w-full text-center py-2 text-sm font-medium text-white bg-slate-950 rounded-lg"
            >
              Start session
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
