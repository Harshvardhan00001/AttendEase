import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const ConversionBanner: React.FC = () => {
  const navigate = useNavigate();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 reveal-init ${
        isVisible ? 'reveal-active' : ''
      }`}
    >
      <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm transition-all duration-300 hover:shadow-md">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
            <Lock className="w-3.5 h-3.5" />
            <span>INSTANT CAMPUS DEPLOYMENT</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
            Eliminate proxy check-ins in your lecture auditoriums today.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Zero hardware installations. Zero stored student imagery. Launch a verified classroom session in under two minutes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-950 bg-white hover:bg-slate-100 active:bg-slate-200 active:scale-[0.98] px-5 py-3 rounded-lg transition-all duration-200 shadow-sm"
          >
            <span>Start free session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="inline-flex items-center justify-center text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 active:scale-[0.98] border border-slate-700 px-5 py-3 rounded-lg transition-all duration-200"
          >
            Faculty portal sign in
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConversionBanner;
