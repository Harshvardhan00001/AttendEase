import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Lock,
  RefreshCw,
  Scan,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type Scenario = 'valid' | 'proxy' | 'spoof';

export const HeroSimulator: React.FC = () => {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<Scenario>('valid');
  const [evaluating, setEvaluating] = useState<boolean>(false);
  const { ref, isVisible } = useScrollReveal();

  const triggerScenario = (s: Scenario) => {
    setScenario(s);
    setEvaluating(true);
    setTimeout(() => {
      setEvaluating(false);
    }, 600);
  };

  // Recent attendance stream records
  const recentEvents = [
    { name: 'Marcus Vance', id: 'CS-8812', ip: '192.168.1.108', time: '10:04:18 AM', distance: '0.241', status: 'VERIFIED' },
    { name: 'Elena Rostova', id: 'CS-8814', ip: '192.168.1.114', time: '10:04:22 AM', distance: '0.288', status: 'VERIFIED' },
    { name: 'Devon Miller', id: 'CS-8819', ip: '192.168.1.102', time: '10:04:31 AM', distance: '0.312', status: 'VERIFIED' },
  ];

  return (
    <section
      id="console"
      ref={ref}
      className={`pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      {/* ── Top Hero Heading ── */}
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-950 leading-[1.08] mb-5">
          Cryptographically certified attendance. Zero stored biometrics.
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
          AttendEase locks session check-ins to your campus subnet perimeter and evaluates face liveness directly in client RAM. No hardware door readers. Zero student photo retention.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center gap-2 text-sm font-medium text-white bg-slate-950 hover:bg-slate-800 active:bg-slate-900 active:scale-[0.98] px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm"
          >
            <span>Start attendance session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#comparison"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-lg transition-all duration-200"
          >
            Protocol comparison
          </a>
        </div>
      </div>

      {/* ── High-Density Real Operational Console ── */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
        
        {/* Console Header Bar */}
        <div className="px-5 py-3 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-slate-200">SESSION TELEMETRY & VERIFICATION CONSOLE</span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-400 hidden sm:inline">CS 301 · AUDITORIUM 4B</span>
          </div>

          {/* Scenario Trigger Bar */}
          <div className="flex items-center gap-1.5 self-stretch sm:self-auto">
            <span className="text-xs text-slate-400 font-mono mr-1 hidden sm:inline">Simulate:</span>
            <button
              onClick={() => triggerScenario('valid')}
              className={`text-xs px-2.5 py-1 rounded font-mono transition-all duration-200 active:scale-95 ${
                scenario === 'valid'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Valid Student
            </button>
            <button
              onClick={() => triggerScenario('proxy')}
              className={`text-xs px-2.5 py-1 rounded font-mono transition-all duration-200 active:scale-95 ${
                scenario === 'proxy'
                  ? 'bg-rose-500 text-white font-bold shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Off-Campus Proxy
            </button>
            <button
              onClick={() => triggerScenario('spoof')}
              className={`text-xs px-2.5 py-1 rounded font-mono transition-all duration-200 active:scale-95 ${
                scenario === 'spoof'
                  ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Spoof Attempt
            </button>
          </div>
        </div>

        {/* Console Main Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 relative">
          
          {/* Laser Sweep Animation Bar across console during evaluation */}
          {evaluating && (
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee] animate-pulse z-30 pointer-events-none" />
          )}

          {/* Left Column: Live Verification Evaluation (7 Cols) */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between">
            <div>
              {/* Active Evaluation Panel */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Scan className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Target Evaluation Candidate</span>
                  </div>
                  <div className="text-base font-semibold text-slate-900 mt-0.5 transition-all duration-300">
                    {scenario === 'valid'
                      ? 'Alexander Chen · STU-9482'
                      : scenario === 'proxy'
                      ? 'Jordan Diaz (Remote Attempt) · STU-1029'
                      : 'Unregistered Candidate · NO_RECORD'}
                  </div>
                </div>

                <button
                  onClick={() => triggerScenario(scenario)}
                  disabled={evaluating}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 px-2.5 py-1.5 rounded transition-all duration-200 active:scale-95 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${evaluating ? 'animate-spin text-indigo-600' : ''}`} />
                  <span>Re-test</span>
                </button>
              </div>

              {/* Telemetry Data Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 transition-all duration-300 hover:bg-slate-100/70">
                  <div className="text-[11px] text-slate-500 font-mono">Originating IP</div>
                  <div className="text-sm font-mono font-semibold text-slate-900 mt-0.5 transition-all">
                    {scenario === 'proxy' ? '172.56.21.90' : '192.168.1.104'}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {scenario === 'proxy' ? 'Cellular Gateway' : 'Campus Wi-Fi (BSSID 00:1A)'}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 transition-all duration-300 hover:bg-slate-100/70">
                  <div className="text-[11px] text-slate-500 font-mono">Subnet Match</div>
                  <div
                    className={`text-sm font-mono font-semibold mt-0.5 transition-colors duration-300 ${
                      scenario === 'proxy' ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {scenario === 'proxy' ? 'REJECTED' : 'AUTHORIZED'}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    192.168.1.0/24 Perimeter
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1 transition-all duration-300 hover:bg-slate-100/70">
                  <div className="text-[11px] text-slate-500 font-mono">Euclidean Distance</div>
                  <div
                    className={`text-sm font-mono font-semibold mt-0.5 transition-colors duration-300 ${
                      scenario === 'spoof'
                        ? 'text-amber-600'
                        : scenario === 'proxy'
                        ? 'text-slate-400'
                        : 'text-emerald-700'
                    }`}
                  >
                    {scenario === 'valid'
                      ? '0.281 (<0.40)'
                      : scenario === 'spoof'
                      ? '0.742 (>0.40)'
                      : 'ABORTED'}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    128-d Float Vector
                  </div>
                </div>
              </div>

              {/* Verification Outcome Banner with smooth spring scale */}
              <div
                className={`p-4 rounded-lg border text-sm transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
                  evaluating
                    ? 'bg-slate-50 border-slate-200 text-slate-700 scale-[0.99] opacity-80'
                    : scenario === 'valid'
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 scale-100 opacity-100 shadow-xs'
                    : scenario === 'proxy'
                    ? 'bg-rose-50/70 border-rose-200 text-rose-950 scale-100 opacity-100 shadow-xs'
                    : 'bg-amber-50/70 border-amber-200 text-amber-950 scale-100 opacity-100 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {evaluating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
                      <span>Computing 128-d Vector & Gateway Handshake...</span>
                    </>
                  ) : scenario === 'valid' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 animate-enter-1" />
                      <span>Attendance Certified · Synced to Faculty Roster</span>
                    </>
                  ) : scenario === 'proxy' ? (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600 animate-enter-1" />
                      <span>Check-in Blocked · Outbound IP Not on Campus Subnet</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-600 animate-enter-1" />
                      <span>Biometric Mismatch · Face Vector Exceeds Permitted Threshold</span>
                    </>
                  )}
                </div>
                {!evaluating && (
                  <p className="text-xs mt-1 text-slate-600 transition-opacity duration-300">
                    {scenario === 'valid'
                      ? 'Student device verified on local gateway. Mathematical vector matched enrolled descriptor; camera buffer cleared immediately.'
                      : scenario === 'proxy'
                      ? 'Connection originated outside the lecture auditorium network range. Biometric check was aborted to prevent remote spoofing.'
                      : 'Live face liveness check rejected descriptor comparison against enrolled biometric signature.'}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Specs Line */}
            <div className="pt-4 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-600" />
                Raw photo buffer: 0 bytes retained
              </span>
              <span>Client execution: 18ms Wasm</span>
            </div>
          </div>

          {/* Right Column: Live Roster Event Log (5 Cols) */}
          <div className="lg:col-span-5 p-6 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 text-xs font-mono">
                <span className="font-semibold text-slate-800">LIVE CLASS AUDIT STREAM</span>
                <span className="text-emerald-700 font-bold">58 / 60 PRESENT</span>
              </div>

              {/* Event Table */}
              <div className="space-y-2 mb-5">
                {recentEvents.map((evt, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs flex items-center justify-between hover:border-slate-300 transition-colors duration-200"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">{evt.name}</div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {evt.id} · {evt.time}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-100 text-emerald-800">
                        {evt.status}
                      </span>
                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                        d={evt.distance}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Simulated active event with smooth background color transition */}
                <div
                  className={`p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all duration-300 ${
                    scenario === 'valid'
                      ? 'bg-emerald-50/50 border-emerald-300'
                      : scenario === 'proxy'
                      ? 'bg-rose-50/50 border-rose-300'
                      : 'bg-amber-50/50 border-amber-300'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      {scenario === 'valid'
                        ? 'Alexander Chen'
                        : scenario === 'proxy'
                        ? 'Jordan Diaz'
                        : 'Unregistered Candidate'}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      Just now · {scenario === 'proxy' ? 'Cellular IP' : 'Campus Wi-Fi'}
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold transition-colors duration-300 ${
                        scenario === 'valid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : scenario === 'proxy'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {scenario === 'valid' ? 'VERIFIED' : scenario === 'proxy' ? 'PROXY BLOCKED' : 'SPOOF DETECTED'}
                    </span>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                      {scenario === 'valid' ? 'd=0.281' : scenario === 'proxy' ? 'Off-Site' : 'd=0.742'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Export Line */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Automatic CSV audit trail generated</span>
              <button
                onClick={() => navigate('/login')}
                className="text-slate-900 font-medium hover:text-indigo-600 transition-colors"
              >
                View portal &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSimulator;
