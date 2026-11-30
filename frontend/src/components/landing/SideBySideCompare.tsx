import React from 'react';
import { Check, X, Minus } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const SideBySideCompare: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();

  const criteria = [
    {
      feature: 'Off-site proxy resistance (WhatsApp / remote scans)',
      attendease: 'Certified (Subnet CIDR perimeter rejects remote devices)',
      qr: 'Vulnerable (QR photos easily forwarded to absent students)',
      paper: 'Vulnerable (Roommates routinely sign for friends)',
      kiosk: 'Partial (Physical door presence required, but prone to badge sharing)',
      aeStatus: true,
      legacyStatus: false,
    },
    {
      feature: 'Biometric privacy liability (GDPR / FERPA)',
      attendease: 'Zero liability (Only 128-float vector in RAM; 0 bytes saved)',
      qr: 'None (No biometrics, but zero verification integrity)',
      paper: 'None (Paper signatures stored insecurely in classrooms)',
      kiosk: 'Severe liability (Centralized facial/fingerprint templates stored on servers)',
      aeStatus: true,
      legacyStatus: false,
    },
    {
      feature: 'Hardware & installation cost',
      attendease: '$0 (Executes natively on students’ existing smartphones & laptops)',
      qr: '$0 (Paper or projector display)',
      paper: '$0 (Paper clipboard & pens)',
      kiosk: '$2,500 – $6,000 per room (Hardware readers, wiring, technician maintenance)',
      aeStatus: true,
      legacyStatus: false,
    },
    {
      feature: 'Auditorium check-in latency (60–200 students)',
      attendease: '< 120 seconds (Parallel verification on individual student screens)',
      qr: '3–5 minutes (Disrupted by screen glare and scanning queues)',
      paper: '15–20 minutes (Clipboard circulates, interrupting lecture time)',
      kiosk: '10–15 minutes (Single-file bottleneck at room entrance)',
      aeStatus: true,
      legacyStatus: false,
    },
    {
      feature: 'LMS & Gradebook integration',
      attendease: 'Automated live sync (Instant CSV & Canvas / Blackboard export)',
      qr: 'Manual audit required (Instructor verifies spreadsheet timestamps)',
      paper: 'Manual data entry (Faculty spend hours re-typing rosters)',
      kiosk: 'Proprietary vendor export (Requires custom IT database integrations)',
      aeStatus: true,
      legacyStatus: false,
    },
  ];

  return (
    <section
      id="comparison"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="max-w-3xl mb-12">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
          Why traditional attendance protocols fail in practice.
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Static QR codes, sign-in sheets, and expensive hardware door readers all introduce either massive fraud vulnerability, class disruption, or severe privacy liability.
        </p>
      </div>

      {/* High-Density Comparison Matrix */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-700">
                <th className="py-4 px-5 font-semibold text-slate-900 w-1/3">
                  Verification Vector
                </th>
                <th className="py-4 px-5 font-semibold text-emerald-950 bg-emerald-50/60 border-x border-emerald-200/80 w-1/4">
                  AttendEase Protocol
                </th>
                <th className="py-4 px-5 font-semibold text-slate-700 w-1/5">
                  Static QR Codes
                </th>
                <th className="py-4 px-5 font-semibold text-slate-700 w-1/5 hidden md:table-cell">
                  Paper Rosters
                </th>
                <th className="py-4 px-5 font-semibold text-slate-700 w-1/5 hidden lg:table-cell">
                  Hardware Kiosks
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {criteria.map((item, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/80 transition-colors duration-150"
                >
                  <td className="py-4 px-5 font-medium text-slate-900">
                    {item.feature}
                  </td>
                  <td className="py-4 px-5 text-emerald-950 bg-emerald-50/30 border-x border-emerald-200/60 font-medium transition-colors">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item.attendease}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-slate-600">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item.qr}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-slate-600 hidden md:table-cell">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item.paper}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-slate-600 hidden lg:table-cell">
                    <div className="flex items-start gap-2">
                      <Minus className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{item.kiosk}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default SideBySideCompare;
