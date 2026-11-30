import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from './Logo';

/* ── Approved SVG Icons (Preserved for legacy) ── */
const SolarShieldCheck: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const SolarAlertOctagon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const SolarArrowRight: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const SolarChevronDown: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const HomeLegacy: React.FC = () => {
  const navigate = useNavigate();

  // Mobile menu toggle state with animated hamburger transition
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active FAQ accordion state
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  /* ── Mandatory Tagline Reveal ── */
  const taglineWords = [
    'Attendance',
    'certified',
    'at',
    'your',
    'door,',
    'verified',
    'in',
    'client',
    'memory,',
    'with',
    'zero',
    'stored',
    'imagery.'
  ];

  const [activeWordIndex, setActiveWordIndex] = useState<number>(-1);
  const taglineSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = taglineSectionRef.current;
    if (!el) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const progress = Math.min(Math.max((windowHeight * 0.8 - rect.top) / (rect.height * 0.9), 0), 1);
          const currentWord = Math.floor(progress * taglineWords.length);
          setActiveWordIndex(currentWord);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [taglineWords.length]);

  const faqItems = [
    {
      q: 'Do student photos get uploaded or stored on your servers?',
      a: 'No student photos ever leave the client device. The browser extracts a mathematical 128 float descriptor vector in local memory and immediately clears the camera frame.'
    },
    {
      q: 'What stops a student from checking in for a friend from home?',
      a: 'AttendEase validates the outbound connection address against your registered campus gateway. Requests outside the designated network are rejected before face verification can start.'
    },
    {
      q: 'What equipment or hardware scanners are required?',
      a: 'None. AttendEase operates in standard modern web browsers on mobile phones, tablets, and laptops without dedicated hardware scanners or custom kiosks.'
    },
    {
      q: 'What if a student uses cellular data instead of campus Wi-Fi?',
      a: 'Attendance requires connection through the designated campus subnet. Cellular connections not routed through the institution gateway will be flagged and prevented from checking in.'
    },
    {
      q: 'How quickly does a class of 60 students check in?',
      a: 'Because verification executes in parallel on each student device, an entire lecture room can complete check in within two minutes without queueing at a door reader.'
    },
    {
      q: 'Can attendance records be exported to our existing grading system?',
      a: 'Yes. Instructors can stream or download clean CSV rosters with verified timestamps and network status tags at any point during or after class.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#000000] font-sans selection:bg-emerald-500/20 selection:text-emerald-800 antialiased overflow-x-hidden">
      
      {/* Skip to Content Link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-[#000000] focus:border focus:border-[#E5E7EB] focus:rounded-lg caption-1 shadow-md"
      >
        Skip to main content
      </a>

      {/* Floating Navigation */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4">
        <nav 
          aria-label="Main navigation"
          className="max-w-4xl mx-auto rounded-full bg-white/90 backdrop-blur-md border border-[#E5E7EB] px-4 py-2 flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm"
        >
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 rounded-full py-0.5 px-2"
          >
            <Logo size="sm" showText={true} showTagline={false} />
          </div>

          <div className="hidden md:flex items-center gap-6 title-4 text-[#5D6470]">
            <a href="#how-it-works" className="hover:text-[#000000] transition-colors duration-300">How it works</a>
            <a href="#faq" className="hover:text-[#000000] transition-colors duration-300">FAQ</a>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="button-sm text-[#5D6470] hover:text-[#000000] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 rounded-lg"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/register')}
              className="button-sm bg-[#000000] text-[#FFFFFF] hover:bg-[#272727] transition-all duration-300 rounded-full active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 shadow-sm"
            >
              Get started free
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="sm:hidden p-2 text-[#5D6470] hover:text-[#000000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 rounded-full"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-[#000000] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`h-0.5 w-full bg-[#000000] rounded-full transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`h-0.5 w-full bg-[#000000] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-30 bg-white/95 backdrop-blur-xl border-t border-[#E5E7EB] p-6 flex flex-col gap-6 sm:hidden animate-enter-1 shadow-lg">
            <div className="flex flex-col gap-4 title-2 text-[#000000]">
              <a 
                href="#how-it-works" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#E5E7EB] hover:text-emerald-600 transition-colors"
              >
                How it works
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#E5E7EB] hover:text-emerald-600 transition-colors"
              >
                FAQ
              </a>
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                className="button-md w-full bg-[#F3F4F6] text-[#000000] border border-[#E5E7EB] rounded-xl text-center"
              >
                Sign in
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/register'); }}
                className="button-md w-full bg-[#000000] text-white rounded-xl text-center"
              >
                Get started free
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="pt-28 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-8 pb-16">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F9FAFB] border border-[#E5E7EB] mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="caption-1 text-[#5D6470]">
                Dual layer premises lock and local client vectoring
              </span>
            </div>

            <h1 className="heading-1 max-w-[680px] hero-gradient-text-light mb-6">
              Eliminate proxy attendance with zero biometric storage
            </h1>

            <p className="body-2 text-[#5D6470] max-w-[680px] mb-8">
              AttendEase locks check in to your campus network and verifies identity locally in the student browser. No hardware scanners. No uploaded photos.
            </p>

            <div className="flex items-center justify-center mb-6">
              <button
                onClick={() => navigate('/register')}
                className="button-md bg-[#000000] text-[#FFFFFF] hover:bg-[#272727] transition-all duration-300 rounded-full flex items-center gap-2 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 shadow-sm font-semibold"
              >
                <span>Start attendance session</span>
                <SolarArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="caption-2 text-[#5D6470] max-w-[680px]">
              Over <span>50,000+</span> classroom sessions logged with zero server photo retention.
            </p>
          </div>
        </section>

        <section 
          ref={taglineSectionRef}
          aria-label="Core mission tagline"
          className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center"
        >
          <div className="caption-1 font-semibold text-emerald-700 tracking-wider uppercase mb-4">
            The verification commitment
          </div>
          <h2 className="heading-3 max-w-[680px] mx-auto leading-relaxed">
            {taglineWords.map((word, index) => {
              const isWordActive = index <= activeWordIndex;
              return (
                <span
                  key={index}
                  className={`inline-block mr-2.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isWordActive ? 'text-[#000000]' : 'text-[#D1D5DB]'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h2>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-3 text-[#000000] mb-4">
              Stop relying on paper rosters and static QR codes
            </h2>
            <p className="body-2 text-[#5D6470] max-w-2xl mx-auto">
              Traditional attendance invites buddy punching and remote QR sharing across group chats. AttendEase eliminates proxy check ins by requiring physical network presence and client face liveness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4 shadow-sm">
              <div className="caption-1 font-semibold text-rose-600 flex items-center gap-2">
                <SolarAlertOctagon className="w-4 h-4" />
                <span>The proxy problem</span>
              </div>
              <ul className="space-y-3 body-4 text-[#5D6470]">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500">•</span>
                  <span>Static QR codes get photographed and forwarded to students at home</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500">•</span>
                  <span>Paper sign in sheets waste class time and enable handwriting forgery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500">•</span>
                  <span>Proprietary hardware kiosks cost thousands to install and maintain</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4 shadow-sm">
              <div className="caption-1 font-semibold text-emerald-700 flex items-center gap-2">
                <SolarShieldCheck className="w-4 h-4" />
                <span>The AttendEase resolution</span>
              </div>
              <ul className="space-y-3 body-4 text-[#5D6470]">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>Network gateway checks block off campus attempts before verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>Browser based face descriptor extraction protects student data privacy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600">•</span>
                  <span>Zero extra hardware needed; works across existing phones and laptops</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="heading-3 text-[#000000] mb-4">
              How AttendEase operates in three steps
            </h2>
            <p className="body-2 text-[#5D6470] max-w-xl mx-auto">
              Deploy in seconds without IT installations or complex university configurations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 flex flex-col shadow-sm">
              <span className="caption-3 text-emerald-700 uppercase tracking-wider mb-2">
                Step 01
              </span>
              <h3 className="title-2 text-[#000000] mb-2">
                Set your perimeter
              </h3>
              <p className="body-5 text-[#5D6470]">
                Register your lecture hall or classroom subnet in one click to define authorized gateway IP ranges.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 flex flex-col shadow-sm">
              <span className="caption-3 text-emerald-700 uppercase tracking-wider mb-2">
                Step 02
              </span>
              <h3 className="title-2 text-[#000000] mb-2">
                Students scan and verify
              </h3>
              <p className="body-5 text-[#5D6470]">
                Students connect to campus Wi-Fi and complete a one second local face match directly on their device.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 flex flex-col shadow-sm">
              <span className="caption-3 text-emerald-700 uppercase tracking-wider mb-2">
                Step 03
              </span>
              <h3 className="title-2 text-[#000000] mb-2">
                Export verified records
              </h3>
              <p className="body-5 text-[#5D6470]">
                Watch your roster populate live in the faculty portal, then download timestamped audit logs or CSV files.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="heading-3 text-[#000000] mb-4">
              Frequently asked questions
            </h2>
            <p className="body-2 text-[#5D6470] max-w-lg mx-auto">
              Detailed answers on security architecture, student privacy, and network verification.
            </p>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-xl bg-white border border-[#E5E7EB] overflow-hidden transition-colors shadow-xs"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
                  >
                    <span className="title-3 text-[#000000] font-medium">
                      {item.q}
                    </span>
                    <span className={`text-[#5D6470] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'rotate-180 text-emerald-600' : ''}`}>
                      <SolarChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-[#F3F4F6]">
                      <p className="body-3 text-[#5D6470] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
          <div className="rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] p-8 sm:p-12 shadow-sm">
            <h2 className="heading-3 text-[#000000] mb-4">
              Ready to eliminate proxy attendance in your classrooms?
            </h2>
            <p className="body-2 text-[#5D6470] max-w-xl mx-auto mb-8">
              Launch your first verified session in two minutes. No hardware procurement, no credit card required, and cancel anytime.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate('/register')}
                className="button-md bg-[#000000] text-[#FFFFFF] hover:bg-[#272727] transition-all duration-300 rounded-full flex items-center gap-2 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 shadow-sm font-semibold"
              >
                <span>Start attendance session</span>
                <SolarArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="button-md bg-white text-[#000000] hover:bg-[#F3F4F6] border border-[#E5E7EB] transition-all duration-300 rounded-full active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
              >
                Sign in to existing portal
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 caption-2 text-[#5D6470]">
          <div className="flex items-center gap-2.5">
            <Logo size="xs" showText={true} showTagline={false} />
            <span className="text-[#9B9B9B]">·</span>
            <span>Verified on-premises attendance protocol</span>
          </div>

          <div className="flex items-center gap-6 text-[#5D6470]">
            <button onClick={() => navigate('/login')} className="hover:text-[#000000] transition-colors">
              Instructor login
            </button>
            <button onClick={() => navigate('/login')} className="hover:text-[#000000] transition-colors">
              Student portal
            </button>
            <a href="#faq" className="hover:text-[#000000] transition-colors">
              Privacy details
            </a>
          </div>

          <div>
            &copy; 2026 AttendEase. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeLegacy;
