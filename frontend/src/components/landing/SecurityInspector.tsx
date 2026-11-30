import React, { useState } from 'react';
import { Wifi, Lock, Check } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const SecurityInspector: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'network' | 'biometrics'>('network');
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="security"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-3xl mb-10">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
          Security architecture and privacy boundaries.
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Inspect how AttendEase enforces physical on-premises network boundaries and mathematical client-side vector isolation.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200 mb-8">
        <button
          onClick={() => setActiveTab('network')}
          className={`pb-3 px-1 mr-8 text-sm font-medium transition-all duration-200 border-b-2 -mb-px flex items-center gap-2 active:scale-95 ${
            activeTab === 'network'
              ? 'border-indigo-600 text-indigo-600 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Wifi className={`w-4 h-4 transition-colors ${activeTab === 'network' ? 'text-indigo-600' : 'text-slate-400'}`} />
          <span>Subnet Perimeter Verification</span>
        </button>
        <button
          onClick={() => setActiveTab('biometrics')}
          className={`pb-3 px-1 text-sm font-medium transition-all duration-200 border-b-2 -mb-px flex items-center gap-2 active:scale-95 ${
            activeTab === 'biometrics'
              ? 'border-indigo-600 text-indigo-600 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Lock className={`w-4 h-4 transition-colors ${activeTab === 'biometrics' ? 'text-indigo-600' : 'text-slate-400'}`} />
          <span>Zero-Storage Biometric Vault</span>
        </button>
      </div>

      {/* Tab Content with cross-fade animation */}
      {activeTab === 'network' && (
        <div key="network" className="animate-enter-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-semibold text-slate-950">
              Gateway perimeter checks terminate off-campus requests.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              When a student attempts check-in, the system evaluates their originating socket handshake against the registered subnet CIDR and gateway BSSID. If the device is connected via home Wi-Fi, VPN, or cellular data, the verification pipeline halts immediately.
            </p>

            <div className="pt-2 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Multi-hall CIDR support: Configure multiple subnets across buildings simultaneously.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Cellular detection: Rejects carrier proxies (AT&T, Verizon, T-Mobile) automatically.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Zero client installation: Evaluates standard HTTP/WebSocket transport headers.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-200 p-5 font-mono text-xs shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-700">
              <div className="text-slate-400 pb-2 mb-3 border-b border-slate-800 flex justify-between">
                <span>GATEWAY_POLICY_CONFIG.json</span>
                <span className="text-emerald-400 font-bold">ENFORCED</span>
              </div>
              <pre className="text-slate-300 leading-relaxed overflow-x-auto">
{`{
  "workplaceId": "auditorium_4b",
  "perimeterRules": {
    "authorizedSubnets": [
      "192.168.1.0/24",
      "10.140.0.0/16"
    ],
    "enforceGatewayBssid": true,
    "rejectCellularProxies": true,
    "requireClientBiometricMatch": true
  },
  "actionOnViolation": "REJECT_AND_LOG_TELEMETRY"
}`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Biometrics with cross-fade animation */}
      {activeTab === 'biometrics' && (
        <div key="biometrics" className="animate-enter-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-semibold text-slate-950">
              Photos are discarded instantly. Only 128 floating-point numbers exist in RAM.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional biometric products violate student privacy by archiving face images or templates on centralized database servers. AttendEase performs feature extraction locally on the client device using WebAssembly. The camera frame buffer is wiped within milliseconds.
            </p>

            <div className="pt-2 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>FERPA Compliant: No biometric identifiers are stored in institutional records.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>GDPR Article 9 Compliant: Mathematical embeddings cannot be reversed into facial imagery.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ephemeral Memory Lifecycle: Video streams and frame tensors are disposed immediately.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-200 p-5 font-mono text-xs shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-700">
              <div className="text-slate-400 pb-2 mb-3 border-b border-slate-800 flex justify-between">
                <span>CLIENT_MEMORY_LIFECYCLE</span>
                <span className="text-cyan-400 font-bold">WASM RUNTIME</span>
              </div>
              <pre className="text-slate-300 leading-relaxed overflow-x-auto">
{`// 1. Camera frame captured into browser RAM
const frame = webcam.getFrameTensor();

// 2. 128-float descriptor computed locally
const descriptor = await faceapi.computeDescriptor(frame);

// 3. Raw camera pixels immediately flushed from memory
frame.dispose(); // Camera buffer cleared

// 4. Euclidean distance check against enrolled vector
const distance = euclideanDistance(descriptor, enrolledVector);
// distance: 0.281 (< 0.40 threshold -> Verified)`}
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SecurityInspector;
