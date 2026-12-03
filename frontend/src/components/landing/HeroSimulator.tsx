import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  CalendarCheck,
  Users,
  Layers,
  Download,
  HelpCircle,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Logo } from '../Logo';

export const HeroSimulator: React.FC = () => {
  const navigate = useNavigate();
  const { ref, isVisible } = useScrollReveal();
  const [activeTab, setActiveTab] = useState<'Home' | 'Attendance' | 'Employees'>('Home');

  const rosterRows = [
    { name: 'Rachel Ortiz', status: 'Present', rate: '98%', time: '09:00 AM', initials: 'RO' },
    { name: 'Rachel Hernandez', status: 'Present', rate: '96%', time: '09:02 AM', initials: 'RH' },
    { name: 'Alex Carter', status: 'Present', rate: '100%', time: '08:57 AM', initials: 'AC' },
    { name: 'Maya Lin', status: 'Present', rate: '97%', time: '09:01 AM', initials: 'ML' },
    { name: 'Jordan Lee', status: 'Present', rate: '95%', time: '09:04 AM', initials: 'JL' },
  ];

  const sidebarItems = [
    { label: 'Home' as const, icon: Home },
    { label: 'Attendance' as const, icon: CalendarCheck },
    { label: 'Employees' as const, icon: Users },
    { label: 'Compartments' as const, icon: Layers },
    { label: 'Export Data' as const, icon: Download },
    { label: 'User Guidance' as const, icon: HelpCircle },
  ];

  return (
    <section
      id="console"
      ref={ref}
      className={`relative overflow-hidden bg-gradient-to-b from-white via-[#FAF8FF] to-white pt-14 pb-24 px-4 sm:px-6 lg:px-8 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      {/* Subtle Light Violet Ambient Aura */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[540px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(167, 139, 250, 0.22), rgba(237, 233, 254, 0.38) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Headline, Subcopy, Dual CTAs */}
        <div className="lg:col-span-5 max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#1E1645] leading-[1.08] mb-5">
            Attendance Management Made Effortless
          </h1>
          <p className="text-lg text-[#5B5575] leading-relaxed mb-8">
            Track time, manage schedules, and automate attendance with real-time analytics.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="inline-flex items-center justify-center rounded-xl bg-[#2D1B69] hover:bg-violet-800 active:scale-[0.98] text-white text-sm font-semibold px-6 py-3.5 shadow-[0_12px_28px_-6px_rgba(45,27,105,0.42)] transition-all duration-200"
            >
              Start Free Trial
            </button>
            <button
              type="button"
              onClick={() => navigate('/demo')}
              className="inline-flex items-center justify-center rounded-xl bg-white hover:bg-violet-50/70 active:scale-[0.98] text-[#1E1645] border border-violet-200 text-sm font-semibold px-6 py-3.5 shadow-sm transition-all duration-200"
            >
              Book a Demo
            </button>
          </div>
        </div>

        {/* Right Column: Dashboard Mockup + Floating Face-Scan Popover */}
        <div className="lg:col-span-7 relative pb-8 sm:pb-4">
          {/* Main Dashboard Mockup Card */}
          <div className="rounded-2xl border border-violet-100 bg-white shadow-[0_24px_65px_-16px_rgba(76,29,149,0.16)] overflow-hidden">
            <div className="grid grid-cols-12 min-h-[340px]">
              {/* Miniature App Sidebar */}
              <aside className="hidden sm:flex sm:col-span-4 flex-col justify-between bg-[#FAF9FE] border-r border-violet-100/80 p-3.5">
                <div>
                  <div className="flex items-center gap-2 px-2 py-1.5 mb-4">
                    <Logo size="xs" />
                    <span className="text-xs font-bold text-[#1E1645]">AttendEase</span>
                  </div>

                  <div className="space-y-1">
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.label;
                      const clickable =
                        item.label === 'Home' ||
                        item.label === 'Attendance' ||
                        item.label === 'Employees';
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            if (clickable) {
                              setActiveTab(item.label as 'Home' | 'Attendance' | 'Employees');
                            }
                          }}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] font-medium transition-colors ${
                            isActive
                              ? 'bg-violet-100/90 text-violet-800 font-semibold'
                              : 'text-[#645E80] hover:bg-violet-50/70'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom User Chip */}
                <div className="pt-3 border-t border-violet-100/80 flex items-center gap-2 px-1">
                  <div className="w-6 h-6 rounded-full bg-violet-200 text-violet-900 text-[10px] font-bold flex items-center justify-center">
                    AR
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-[#1E1645] truncate">
                      Alex Rivera
                    </div>
                    <div className="text-[9px] text-[#645E80]">Administrator</div>
                  </div>
                </div>
              </aside>

              {/* Main Workspace Panel */}
              <div className="col-span-12 sm:col-span-8 p-4 sm:p-5 flex flex-col justify-between bg-white">
                <div>
                  {/* Mini Top Bar */}
                  <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-violet-100/70">
                    <div>
                      <div className="text-sm font-bold text-[#1E1645]">
                        AttendEase <span className="font-normal text-[#645E80]">· {activeTab === 'Home' ? 'Rosters' : activeTab}</span>
                      </div>
                      <div className="text-[10px] text-[#645E80]">Live session check-in stream</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-violet-50 text-[10px] font-medium text-violet-700 border border-violet-100">
                        Log in
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] text-[10px] font-medium text-[#645E80] border border-violet-100">
                        Log out
                      </span>
                    </div>
                  </div>

                  {/* Roster Rows + Right Mini Trend Chart */}
                  <div className="grid grid-cols-12 gap-3 items-start">
                    <div className="col-span-12 xl:col-span-8 space-y-2">
                      {rosterRows.map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-[#FAF9FE] border border-violet-100/70 text-[11px]"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-violet-100 text-violet-800 text-[9px] font-bold flex items-center justify-center shrink-0">
                              {row.initials}
                            </span>
                            <span className="font-medium text-[#1E1645] truncate">{row.name}</span>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200/60">
                              {row.status}
                            </span>
                            <span className="font-mono text-[10px] text-[#645E80] hidden sm:inline">
                              {row.rate}
                            </span>
                            <span className="font-mono text-[10px] text-[#645E80]">
                              {row.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mini Violet Area Chart */}
                    <div className="hidden xl:flex xl:col-span-4 flex-col justify-between rounded-xl border border-violet-100 bg-[#FAF8FF] p-3 h-full min-h-[195px]">
                      <div>
                        <div className="text-[10px] font-semibold text-[#1E1645]">Class A</div>
                        <div className="text-[9px] text-[#645E80]">Attendance rate</div>
                      </div>
                      <svg viewBox="0 0 120 80" className="w-full h-24 my-2" aria-hidden="true">
                        <defs>
                          <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 64 C20 58, 34 62, 50 48 C66 35, 82 42, 98 22 C106 14, 114 16, 120 12 L120 80 L0 80 Z"
                          fill="url(#heroChartFill)"
                        />
                        <path
                          d="M0 64 C20 58, 34 62, 50 48 C66 35, 82 42, 98 22 C106 14, 114 16, 120 12"
                          fill="none"
                          stroke="#6D28D9"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-violet-700">96.4%</span>
                        <span className="text-emerald-600 font-medium">+4.2%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Face-Scan Verification Card (Matches Video Overlay) */}
          <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-4 lg:-right-3 z-20 mx-auto w-[225px] rounded-2xl bg-white border border-violet-100 shadow-[0_24px_55px_-12px_rgba(30,22,69,0.22)] p-4">
            {/* Portrait Frame + Green Scan Reticle */}
            <div className="relative mx-auto w-36 h-36 rounded-xl bg-gradient-to-b from-[#F4F3F8] to-[#E9E6F5] overflow-hidden flex items-center justify-center mb-3">
              {/* Clean Editorial Portrait Vector */}
              <svg viewBox="0 0 140 140" className="w-full h-full" aria-label="Verified student portrait">
                <defs>
                  <linearGradient id="bgStudio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F5F3FF" />
                    <stop offset="100%" stopColor="#E4E1F0" />
                  </linearGradient>
                  <linearGradient id="skinTone" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F4C7A5" />
                    <stop offset="100%" stopColor="#E3AC84" />
                  </linearGradient>
                </defs>
                <rect width="140" height="140" fill="url(#bgStudio)" />
                {/* Shoulders & Sweater */}
                <path
                  d="M24 140 C26 112, 46 102, 70 102 C94 102, 114 112, 116 140 Z"
                  fill="#2D1B69"
                />
                <path d="M58 102 L70 116 L82 102 Z" fill="#FFFFFF" opacity="0.92" />
                {/* Neck */}
                <rect x="61" y="88" width="18" height="18" rx="6" fill="#E3AC84" />
                {/* Head */}
                <ellipse cx="70" cy="64" rx="23" ry="29" fill="url(#skinTone)" />
                {/* Ears */}
                <ellipse cx="46" cy="66" rx="4" ry="7" fill="#E3AC84" />
                <ellipse cx="94" cy="66" rx="4" ry="7" fill="#E3AC84" />
                {/* Hair */}
                <path
                  d="M46 56 C46 34, 62 28, 74 29 C88 30, 95 40, 94 56 C91 45, 82 41, 70 42 C58 43, 50 47, 46 56 Z"
                  fill="#261D3A"
                />
                {/* Eyes & Brows */}
                <path d="M56 56 Q61 53 66 55" stroke="#261D3A" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M74 55 Q79 53 84 56" stroke="#261D3A" strokeWidth="2" fill="none" strokeLinecap="round" />
                <circle cx="61" cy="62" r="2.3" fill="#1E1645" />
                <circle cx="79" cy="62" r="2.3" fill="#1E1645" />
                {/* Nose & Friendly Smile */}
                <path d="M70 63 L69 72 L72 73" stroke="#C98D67" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M62 79 Q70 85 78 79" stroke="#9C5B44" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>

              {/* Emerald Corner Scan Brackets */}
              <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-emerald-500 rounded-tl-sm" />
              <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-emerald-500 rounded-tr-sm" />
              <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-emerald-500 rounded-bl-sm" />
              <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-emerald-500 rounded-br-sm" />

              {/* Subtle Animated Biometric Scan Line */}
              <div className="absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_#10B981] animate-scanline pointer-events-none" />
            </div>

            {/* Verified Status Readout */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-lg font-bold text-[#1E1645]">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>Present</span>
              </div>
              <div className="mt-0.5 flex items-center justify-center gap-1 text-xs font-medium text-[#5B5575]">
                <span>Verified: 09:00 AM</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSimulator;
