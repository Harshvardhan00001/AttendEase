import React from 'react';
import { Navbar } from './landing/Navbar';
import { HeroSimulator } from './landing/HeroSimulator';
import { RealTimeOverview } from './landing/RealTimeOverview';
import { FeaturesGridSection } from './landing/FeaturesGridSection';
import { WorkflowSteps } from './landing/WorkflowSteps';
import { LiveDashboardPreview } from './landing/LiveDashboardPreview';
import { SmartWorkflows } from './landing/SmartWorkflows';
import { IntegrationsSection } from './landing/IntegrationsSection';
import { ConversionBanner } from './landing/ConversionBanner';
import { Footer } from './landing/Footer';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-[#1E1645] font-sans selection:bg-violet-500/20 selection:text-violet-950 antialiased overflow-x-hidden">
      {/* Skip to Content Link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-[#1E1645] focus:border focus:border-violet-200 focus:rounded-lg shadow-md text-xs font-semibold"
      >
        Skip to main content
      </a>

      {/* Light White & Violet Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero Section with Dashboard Mockup & Face-Scan Verification Card */}
        <HeroSimulator />

        {/* Real-Time Overview Metrics */}
        <RealTimeOverview />

        {/* Everything You Need in One Platform (2x2 Features Grid) */}
        <FeaturesGridSection />

        {/* Streamlined 3-Step Workflow Timeline */}
        <WorkflowSteps />

        {/* Live Attendance Dashboard Status Preview */}
        <LiveDashboardPreview />

        {/* Smart Workflows for Every Team */}
        <SmartWorkflows />

        {/* Seamless Integrations Hub */}
        <IntegrationsSection />

        {/* Transform Your Workplace Today Wave Banner */}
        <ConversionBanner />
      </main>

      {/* Deep Violet Footer */}
      <Footer />
    </div>
  );
};

export default Home;
