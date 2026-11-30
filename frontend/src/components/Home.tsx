import React from 'react';
import { Navbar } from './landing/Navbar';
import { HeroSimulator } from './landing/HeroSimulator';
import { TrustStrip } from './landing/TrustStrip';
import { SideBySideCompare } from './landing/SideBySideCompare';
import { WorkflowSteps } from './landing/WorkflowSteps';
import { SecurityInspector } from './landing/SecurityInspector';
import { BentoFeatures } from './landing/BentoFeatures';
import { FaqSection } from './landing/FaqSection';
import { ConversionBanner } from './landing/ConversionBanner';
import { Footer } from './landing/Footer';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen text-slate-900 font-sans selection:bg-indigo-500/20 selection:text-indigo-900 antialiased overflow-x-hidden">
      {/* Skip to Content Link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-slate-900 focus:border focus:border-slate-300 focus:rounded-lg shadow-md text-xs font-semibold"
      >
        Skip to main content
      </a>

      {/* Floating Pill Glassmorphism Navbar with Top Announcement */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero Section & Interactive Verification Simulator */}
        <HeroSimulator />

        {/* Institutional Trust Strip & Security Standards Ticker */}
        <TrustStrip />

        {/* Side-by-Side Diff Comparison Matrix (Paper vs QR vs Kiosk vs AttendEase) */}
        <SideBySideCompare />

        {/* 3-Step SaaS Monospace Workflow */}
        <WorkflowSteps />

        {/* Dual-Tab Security & Privacy Inspector (Subnet Guard & Biometric Vault) */}
        <SecurityInspector />

        {/* Bento Grid Platform Capabilities */}
        <BentoFeatures />

        {/* Interactive FAQ Accordion */}
        <FaqSection />

        {/* Conversion CTA Banner */}
        <ConversionBanner />
      </main>

      {/* Multi-Column Semantic Footer */}
      <Footer />
    </div>
  );
};

export default Home;
