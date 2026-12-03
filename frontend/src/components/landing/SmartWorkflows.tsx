import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from '../Logo';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const SmartWorkflows: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const highlights = [
    {
      title: 'Smart Geofencing',
      description:
        'Automatically validate check-ins against approved campus Wi-Fi subnets and physical location perimeters.',
    },
    {
      title: 'Mobile App Integration',
      description:
        'Seamless mobile browser and companion workflows so members can check in from any phone in seconds.',
    },
    {
      title: 'Automated Payroll Sync',
      description:
        'Export verified attendance and hours straight to payroll, HRIS, or institutional rosters with one click.',
    },
  ];

  return (
    <section
      id="workflows"
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-white reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Weekly Schedule / Calendar UI Mockup Card */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-violet-100 bg-white shadow-[0_20px_50px_-14px_rgba(91,33,182,0.16)] overflow-hidden">
            {/* Window Top Bar */}
            <div className="px-5 py-3.5 border-b border-violet-100 bg-[#FAF8FF] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Logo size="xs" />
                <span className="text-xs font-semibold text-[#1E1645]">AttendEase · Weekly Roster</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-violet-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              </div>
            </div>

            {/* Schedule Matrix Body */}
            <div className="p-5">
              {/* Days Header */}
              <div className="grid grid-cols-6 gap-2 text-[11px] font-semibold text-[#645E80] pb-3 border-b border-violet-100/80">
                <span>Time</span>
                <span className="text-center">Mon</span>
                <span className="text-center">Tue</span>
                <span className="text-center">Wed</span>
                <span className="text-center">Thu</span>
                <span className="text-center">Fri</span>
              </div>

              {/* Time Rows */}
              <div className="divide-y divide-violet-50 text-[11px]">
                {/* 09:00 AM Row */}
                <div className="grid grid-cols-6 gap-2 py-3 items-center">
                  <span className="font-mono text-[#645E80]">09:00</span>
                  <div className="col-span-2 rounded-lg bg-violet-100/80 border border-violet-200/80 px-2.5 py-2 text-violet-900 font-medium">
                    Morning Check-In
                    <div className="text-[10px] text-violet-600 mt-0.5">98% Verified</div>
                  </div>
                  <div />
                  <div className="col-span-2 rounded-lg bg-emerald-50 border border-emerald-200/80 px-2.5 py-2 text-emerald-900 font-medium">
                    Engineering Standup
                    <div className="text-[10px] text-emerald-600 mt-0.5">On-Time</div>
                  </div>
                </div>

                {/* 11:00 AM Row */}
                <div className="grid grid-cols-6 gap-2 py-3 items-center">
                  <span className="font-mono text-[#645E80]">11:00</span>
                  <div />
                  <div className="col-span-2 rounded-lg bg-[#F3E8FF] border border-violet-200 px-2.5 py-2 text-violet-950 font-medium">
                    CS 301 Lecture
                    <div className="text-[10px] text-violet-700 mt-0.5">Room 4B · Subnet</div>
                  </div>
                  <div className="col-span-2 rounded-lg bg-violet-50 border border-violet-100 px-2.5 py-2 text-[#1E1645] font-medium">
                    Design Review
                    <div className="text-[10px] text-[#645E80] mt-0.5">Synced</div>
                  </div>
                </div>

                {/* 02:00 PM Row */}
                <div className="grid grid-cols-6 gap-2 py-3 items-center">
                  <span className="font-mono text-[#645E80]">14:00</span>
                  <div className="col-span-3 rounded-lg bg-emerald-50/80 border border-emerald-200/70 px-2.5 py-2 text-emerald-900 font-medium">
                    Afternoon Lab &amp; Shift Block
                    <div className="text-[10px] text-emerald-700 mt-0.5">Auto-Timesheet Enabled</div>
                  </div>
                  <div className="col-span-2 rounded-lg bg-violet-700 px-2.5 py-2 text-white font-medium shadow-sm">
                    Payroll Export
                    <div className="text-[10px] text-violet-200 mt-0.5">Ready · CSV</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Heading & Checklist */}
        <div className="lg:col-span-6 lg:pl-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645] leading-tight mb-8">
            Smart Workflows for Every Team
          </h2>

          <div className="space-y-6">
            {highlights.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="mt-0.5 w-7 h-7 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#1E1645] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5B5575] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartWorkflows;
