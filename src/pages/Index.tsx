import { useState, useEffect } from 'react';
import { TradingDashboard } from '@/components/TradingDashboard';
import { QuantumAnalytics } from '@/components/QuantumAnalytics';
import { LiveMarketData } from '@/components/LiveMarketData';
import { TradingTools } from '@/components/TradingTools';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { AlgorithmVisualizer } from '@/components/AlgorithmVisualizer';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { RealTimeChart } from '@/components/RealTimeChart';

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch(activeSection) {
      case 'dashboard':
        return <TradingDashboard />;
      case 'analytics':
        return <QuantumAnalytics />;
      case 'market':
        return <LiveMarketData />;
      case 'tools':
        return <TradingTools />;
      case 'algorithms':
        return <AlgorithmVisualizer />;
      case 'performance':
        return <PerformanceMetrics />;
      default:
        return <TradingDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="transition-all duration-500 ease-in-out">
        {activeSection === 'dashboard' && (
          <>
            <HeroSection />
            <FeaturesSection />
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                  <RealTimeChart />
                </div>
                <div>
                  <LiveMarketData />
                </div>
              </div>
            </div>
          </>
        )}
        
        {activeSection !== 'dashboard' && (
          <div className="container mx-auto px-4 py-8">
            {renderSection()}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;