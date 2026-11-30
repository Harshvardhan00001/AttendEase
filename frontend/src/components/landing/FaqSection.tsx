import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const { ref, isVisible } = useScrollReveal();

  const faqs = [
    {
      q: 'Do student photos ever get uploaded or stored on AttendEase servers?',
      a: 'No student photos ever leave the client device. The browser executes a WebAssembly neural network to extract a 128-float mathematical descriptor in local memory and immediately purges the camera frame buffer. No photos, snapshots, or facial images are ever transmitted to or stored in any server database.',
    },
    {
      q: 'How does AttendEase prevent students from checking in remotely from home?',
      a: 'The system validates the outbound TCP connection against the instructor’s registered campus gateway and subnet CIDR. Requests originating from home broadband, cellular networks (4G/5G), or non-campus IP ranges are rejected at the perimeter before identity verification can begin.',
    },
    {
      q: 'What hardware or door scanners are required?',
      a: 'Zero. AttendEase runs directly in standard modern web browsers on students’ existing smartphones, tablets, and laptops (iOS Safari, Android Chrome, Windows Edge, macOS Chrome/Safari). No specialized kiosks, wall readers, or RFID scanners are necessary.',
    },
    {
      q: 'How quickly does a large class of 100+ students complete check-in?',
      a: 'Because verification runs in parallel across each student’s own device simultaneously, an entire lecture auditorium of 100 to 200 students completes check-in within two minutes without door bottlenecks.',
    },
    {
      q: 'Can instructors export attendance directly into Canvas, Blackboard, or Excel?',
      a: 'Yes. Instructors can download clean CSV rosters with millisecond timestamps and network status tags at any point during or after class, formatted for direct LMS gradebook upload.',
    },
    {
      q: 'Is AttendEase compliant with FERPA and GDPR Article 9?',
      a: 'Yes. By design, AttendEase eliminates biometric liability by never capturing, transmitting, or archiving biometric templates on server infrastructure. The ephemeral client-only mathematical evaluation complies with student educational privacy laws.',
    },
  ];

  return (
    <section
      id="faq"
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 mb-3">
          Frequently asked questions.
        </h2>
        <p className="text-base text-slate-600">
          Architecture, privacy guarantees, and network boundary enforcement details.
        </p>
      </div>

      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {faqs.map((faq, index) => {
          const isOpen = activeFaq === index;

          return (
            <div key={index} className="py-5">
              <button
                onClick={() => setActiveFaq(isOpen ? null : index)}
                className="w-full text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base hover:text-slate-600 transition-colors duration-200 group"
              >
                <span className="group-hover:text-indigo-600 transition-colors duration-200">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {/* Smooth Grid Row Height Interpolation */}
              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                  isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                }`}
              >
                <div className="min-h-0 pr-8">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FaqSection;
