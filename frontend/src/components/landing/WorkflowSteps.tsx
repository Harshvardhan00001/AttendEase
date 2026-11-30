import React from 'react';
import { Wifi, Cpu, ShieldCheck, Database } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const WorkflowSteps: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const steps = [
    {
      stage: 'Phase 01',
      title: 'Perimeter Boundary Definition',
      icon: Wifi,
      description:
        'Instructors specify their authorized classroom network via subnet CIDR (e.g. 192.168.1.0/24) or Wi-Fi gateway BSSID. Incoming requests outside this physical network are terminated at the gateway before camera feeds can be initialized.',
    },
    {
      stage: 'Phase 02',
      title: 'Client WebAssembly Vector Extraction',
      icon: Cpu,
      description:
        'The student’s mobile or laptop browser loads the face-api WebAssembly engine. A single camera frame is sampled to compute a 128-dimensional floating point descriptor vector. The raw frame buffer is purged immediately from device memory.',
    },
    {
      stage: 'Phase 03',
      title: 'Euclidean Liveness Comparison',
      icon: ShieldCheck,
      description:
        'The client calculates Euclidean distance against the student’s enrolled biometric template. A distance below 0.40 certifies identity with 99.4% statistical confidence, completely rejecting photo printouts or buddy-punch attempts.',
    },
    {
      stage: 'Phase 04',
      title: 'Real-Time WebSocket State Sync',
      icon: Database,
      description:
        'A cryptographically signed attendance token is transmitted over an active WebSocket connection. The instructor dashboard updates instantaneously, appending verified timestamps and network telemetry to the class roster.',
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-3xl mb-14">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
          Architecture: How verification executes end-to-end.
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Four automated phases execute concurrently on student devices without central server image processing or dedicated hardware gateways.
        </p>
      </div>

      {/* Clean 4-Column Technical Flow Grid with Staggered Hover Elevation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-md hover:border-slate-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-slate-400 font-semibold group-hover:text-indigo-600 transition-colors">
                    {step.stage}
                  </span>
                  <span className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-all duration-300">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2 group-hover:text-slate-950 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>0{idx + 1}/04</span>
                <span className="text-emerald-700 font-semibold">AUTOMATED</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WorkflowSteps;
