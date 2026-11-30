import React from 'react';
import { Zap, Radio, FileSpreadsheet } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const BentoFeatures: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-3xl mb-12">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
          Engineered for institutional scale and rapid classroom flow.
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Built to eliminate door queues, manual roll calls, and tedious LMS transcript entry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Capability 1 */}
        <div className="p-7 rounded-xl border border-slate-200 bg-white flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-slate-300 group">
          <div>
            <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-indigo-50 text-slate-800 group-hover:text-indigo-600 flex items-center justify-center mb-5 transition-colors">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
              Concurrent Client Verification
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Because identity verification and vector matching execute concurrently on each student’s device, an entire 200-seat lecture auditorium completes check-in within two minutes without bottlenecks.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-mono text-slate-500">
            Average check-in latency: 1.14s
          </div>
        </div>

        {/* Capability 2 */}
        <div className="p-7 rounded-xl border border-slate-200 bg-white flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-slate-300 group">
          <div>
            <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-indigo-50 text-slate-800 group-hover:text-indigo-600 flex items-center justify-center mb-5 transition-colors">
              <Radio className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
              Real-Time WebSocket Stream
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The faculty portal updates live as students verify. Instructors see real-time attendance counts, flagged off-campus connection attempts, and manual override controls in one cohesive view.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-mono text-slate-500">
            Socket latency: &lt; 25ms round-trip
          </div>
        </div>

        {/* Capability 3 */}
        <div className="p-7 rounded-xl border border-slate-200 bg-white flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-slate-300 group">
          <div>
            <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-indigo-50 text-slate-800 group-hover:text-indigo-600 flex items-center justify-center mb-5 transition-colors">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
              Instant LMS & CSV Export
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Attendance records format automatically for direct gradebook import into Canvas, Blackboard, or Moodle. Download cryptographically timestamped CSV rosters in one click.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-mono text-slate-500">
            Export formats: CSV, JSON, Canvas LMS
          </div>
        </div>

      </div>
    </section>
  );
};

export default BentoFeatures;
