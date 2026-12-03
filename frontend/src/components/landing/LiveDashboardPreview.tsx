import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface StudentRow {
  name: string;
  initials: string;
  avatarBg: string;
  time: string;
  status: 'Present' | 'Absent';
  progressWidth: string;
  detailLabel: string;
}

const STUDENTS: StudentRow[] = [
  {
    name: 'Alex Johnson',
    initials: 'AJ',
    avatarBg: 'bg-violet-100 text-violet-800',
    time: '09:00 AM',
    status: 'Present',
    progressWidth: '92%',
    detailLabel: 'Subnet + Face Verified',
  },
  {
    name: 'Sarah Smith',
    initials: 'SS',
    avatarBg: 'bg-rose-100 text-rose-700',
    time: '09:01 AM',
    status: 'Absent',
    progressWidth: '28%',
    detailLabel: 'No Check-In Recorded',
  },
  {
    name: 'Liam Chen',
    initials: 'LC',
    avatarBg: 'bg-indigo-100 text-indigo-800',
    time: '09:01 AM',
    status: 'Present',
    progressWidth: '88%',
    detailLabel: 'Subnet + Face Verified',
  },
  {
    name: 'Elena Rostova',
    initials: 'ER',
    avatarBg: 'bg-amber-100 text-amber-800',
    time: '09:01 AM',
    status: 'Absent',
    progressWidth: '34%',
    detailLabel: 'Outside Campus Perimeter',
  },
  {
    name: 'Marcus Vance',
    initials: 'MV',
    avatarBg: 'bg-emerald-100 text-emerald-800',
    time: '09:01 AM',
    status: 'Present',
    progressWidth: '96%',
    detailLabel: 'Subnet + Face Verified',
  },
];

export const LiveDashboardPreview: React.FC = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [verifiedCount, setVerifiedCount] = useState<number>(2);
  const [replaying, setReplaying] = useState<boolean>(false);

  const runSequence = () => {
    setReplaying(true);
    setVerifiedCount(2);
    const t1 = window.setTimeout(() => setVerifiedCount(3), 420);
    const t2 = window.setTimeout(() => setVerifiedCount(4), 840);
    const t3 = window.setTimeout(() => {
      setVerifiedCount(5);
      setReplaying(false);
    }, 1260);

    return [t1, t2, t3];
  };

  useEffect(() => {
    if (!isVisible) return;
    const timers = runSequence();
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [isVisible]);

  return (
    <section
      id="live-dashboard"
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8FF] border-y border-violet-100/80 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="text-center sm:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E1645]">
              Live Attendance Dashboard
            </h2>
            <p className="text-sm text-[#5B5575] mt-1.5">
              Real-time check-in stream synchronized across every active classroom roster.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              runSequence();
            }}
            disabled={replaying}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-violet-50 border border-violet-200 text-xs font-semibold text-[#1E1645] shadow-sm transition-all disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-violet-700 ${replaying ? 'animate-spin' : ''}`} />
            <span>Replay Check-Ins</span>
          </button>
        </div>

        {/* Elevated Light White & Violet Attendance Table Card */}
        <div className="rounded-2xl border border-violet-200/80 bg-white shadow-[0_22px_55px_-16px_rgba(91,33,182,0.16)] overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-3 px-6 py-4 bg-[#F7F5FF] border-b border-violet-100 text-xs font-semibold text-[#4C4766]">
            <div className="col-span-5 sm:col-span-4">Student Name</div>
            <div className="col-span-3 sm:col-span-2 text-center">Time</div>
            <div className="col-span-4 sm:col-span-3 text-center">Status</div>
            <div className="hidden sm:block sm:col-span-3 text-right">Details</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-violet-100/70">
            {STUDENTS.map((student, idx) => {
              const isResolved = idx < verifiedCount;
              const isPresent = student.status === 'Present';

              return (
                <div
                  key={student.name}
                  className="grid grid-cols-12 gap-3 px-6 py-4 items-center hover:bg-[#FAF8FF]/80 transition-colors"
                >
                  {/* Avatar + Name */}
                  <div className="col-span-5 sm:col-span-4 flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${student.avatarBg}`}
                    >
                      {student.initials}
                    </span>
                    <span className="text-sm font-semibold text-[#1E1645] truncate">
                      {student.name}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="col-span-3 sm:col-span-2 text-center text-xs sm:text-sm font-mono text-[#5B5575]">
                    {student.time}
                  </div>

                  {/* Animated Status Pill */}
                  <div className="col-span-4 sm:col-span-3 flex justify-center">
                    {isResolved ? (
                      <span
                        className={`inline-flex items-center justify-center min-w-[78px] px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-300 ${
                          isPresent
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-[0_0_16px_-4px_rgba(16,185,129,0.4)]'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {student.status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center min-w-[78px] h-7 px-3 rounded-lg border border-violet-200 bg-violet-50/40 text-[11px] font-medium text-violet-400 animate-pulse">
                        Checking…
                      </span>
                    )}
                  </div>

                  {/* Details Progress Bar */}
                  <div className="hidden sm:flex sm:col-span-3 flex-col items-end gap-1.5">
                    <div className="w-28 h-2 rounded-full bg-violet-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          !isResolved
                            ? 'w-1/3 bg-violet-300'
                            : isPresent
                            ? 'bg-violet-600'
                            : 'bg-rose-300'
                        }`}
                        style={{ width: isResolved ? student.progressWidth : '30%' }}
                      />
                    </div>
                    <span className="text-[10px] text-[#645E80]">
                      {isResolved ? student.detailLabel : 'Verifying vector…'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDashboardPreview;
