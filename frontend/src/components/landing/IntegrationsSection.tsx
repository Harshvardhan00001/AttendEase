import React from 'react';
import { Logo } from '../Logo';
import { useScrollReveal } from '../../hooks/useScrollReveal';

/* Crisp vector badges for connected workspace apps */
const SlackMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path fill="#E01E5A" d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z" />
    <path fill="#36C5F0" d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5z" />
    <path fill="#2EB67D" d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5z" />
    <path fill="#ECB22E" d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z" />
  </svg>
);

const TeamsMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <rect x="3" y="7" width="11" height="11" rx="2.5" fill="#5B5FC7" />
    <circle cx="17.5" cy="7.5" r="2.2" fill="#7B83EB" />
    <path fill="#7B83EB" d="M15 11h4.5A1.5 1.5 0 0 1 21 12.5v3.2a2.8 2.8 0 0 1-2.8 2.8H15V11z" />
    <path fill="#FFFFFF" d="M6.2 10.2h4.6v1.3H9.2v4.3H7.8v-4.3H6.2v-1.3z" />
  </svg>
);

const GoogleMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" />
    <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22z" />
    <path fill="#FBBC05" d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.3-2.6z" />
    <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.3 2.6C7.1 7.8 9.4 6 12 6z" />
  </svg>
);

const AsanaMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <circle cx="12" cy="7" r="3.2" fill="#F06A6A" />
    <circle cx="6.5" cy="16.2" r="3.2" fill="#F06A6A" />
    <circle cx="17.5" cy="16.2" r="3.2" fill="#F06A6A" />
  </svg>
);

const ZoomMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <rect x="2" y="6" width="14" height="12" rx="3" fill="#2D8CFF" />
    <path fill="#2D8CFF" d="M17.5 10.2 22 7.5v9l-4.5-2.7v-3.6z" />
  </svg>
);

const SheetsMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#10B981" />
    <path fill="#FFFFFF" d="M7.5 9h9v1.5h-9zm0 3h9v1.5h-9zm0 3h6v1.5h-6z" />
  </svg>
);

const CalendarMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <rect x="3" y="4" width="18" height="17" rx="3" fill="#7C3AED" />
    <rect x="3" y="4" width="18" height="5" rx="2" fill="#5B21B6" />
    <text x="12" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">31</text>
  </svg>
);

export const IntegrationsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const leftApps = [
    { name: 'Slack', icon: SlackMark },
    { name: 'Microsoft Teams', icon: TeamsMark },
    { name: 'Google Workspace', icon: GoogleMark },
    { name: 'Asana', icon: AsanaMark },
  ];

  const rightApps = [
    { name: 'Zoom', icon: ZoomMark },
    { name: 'Excel & CSV', icon: SheetsMark },
    { name: 'Calendar Sync', icon: CalendarMark },
    { name: 'Teams Roster', icon: TeamsMark },
  ];

  return (
    <section
      id="integrations"
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8FF] border-t border-violet-100/70 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645] text-center mb-14">
          Seamless Integrations
        </h2>

        {/* Desktop Hub-and-Spoke Diagram */}
        <div className="relative hidden md:grid grid-cols-12 items-center gap-4 py-4">
          {/* Connecting SVG Curves Layer */}
          <svg
            viewBox="0 0 900 300"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left to Center Curves */}
            <path d="M 240 48 C 330 48, 340 150, 395 150" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 250 116 C 325 116, 340 150, 395 150" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 250 184 C 325 184, 340 150, 395 150" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 240 252 C 330 252, 340 150, 395 150" fill="none" stroke="#DDD6FE" strokeWidth="2" />

            {/* Center to Right Curves */}
            <path d="M 505 150 C 560 150, 570 48, 660 48" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 505 150 C 560 150, 575 116, 650 116" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 505 150 C 560 150, 575 184, 650 184" fill="none" stroke="#DDD6FE" strokeWidth="2" />
            <path d="M 505 150 C 560 150, 570 252, 660 252" fill="none" stroke="#DDD6FE" strokeWidth="2" />
          </svg>

          {/* Left Cluster */}
          <div className="col-span-4 flex flex-col items-end gap-4 relative z-10">
            {leftApps.map((app, i) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.name}
                  className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-violet-100 shadow-[0_8px_24px_-8px_rgba(91,33,182,0.12)] hover:border-violet-300 transition-all duration-200 ${
                    i === 1 || i === 2 ? 'mr-4' : ''
                  }`}
                >
                  <Icon />
                  <span className="text-sm font-semibold text-[#1E1645]">{app.name}</span>
                </div>
              );
            })}
          </div>

          {/* Center AttendEase Hub */}
          <div className="col-span-4 flex justify-center relative z-10">
            <div className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-white border border-violet-200 shadow-[0_18px_45px_-10px_rgba(109,40,217,0.25)] ring-4 ring-violet-100/70">
              <Logo size="sm" />
              <span className="text-lg font-bold tracking-tight text-[#1E1645]">
                Attend<span className="text-violet-700">Ease</span>
              </span>
            </div>
          </div>

          {/* Right Cluster */}
          <div className="col-span-4 flex flex-col items-start gap-4 relative z-10">
            {rightApps.map((app, i) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.name}
                  className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-violet-100 shadow-[0_8px_24px_-8px_rgba(91,33,182,0.12)] hover:border-violet-300 transition-all duration-200 ${
                    i === 1 || i === 2 ? 'ml-4' : ''
                  }`}
                >
                  <Icon />
                  <span className="text-sm font-semibold text-[#1E1645]">{app.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Clean Grid Fallback */}
        <div className="md:hidden space-y-6">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white border border-violet-200 shadow-md ring-4 ring-violet-100/70">
              <Logo size="sm" />
              <span className="text-base font-bold text-[#1E1645]">
                Attend<span className="text-violet-700">Ease</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[...leftApps, ...rightApps].map((app) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.name}
                  className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-white border border-violet-100 shadow-sm"
                >
                  <Icon />
                  <span className="text-xs font-semibold text-[#1E1645] truncate">{app.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
