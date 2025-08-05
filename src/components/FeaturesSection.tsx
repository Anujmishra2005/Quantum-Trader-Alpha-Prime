import { FeatureCard } from '@/components/FeatureCard';
import { 
  Brain, 
  Cpu, 
  TrendingUp, 
  Zap, 
  Database, 
  Shield,
  BarChart3,
  Target
} from 'lucide-react';

export const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain />,
      title: "Quantum Machine Learning",
      description: "Advanced quantum algorithms for superior pattern recognition and market prediction capabilities"
    },
    {
      icon: <Zap />,
      title: "High-Frequency Trading",
      description: "Microsecond-level execution with real-time decision making in volatile markets"
    },
    {
      icon: <Cpu />,
      title: "Hybrid Architecture",
      description: "Seamless integration of quantum and classical computing for optimal performance"
    },
    {
      icon: <BarChart3 />,
      title: "Real-Time Analytics",
      description: "Live market data analysis with interactive charts and performance metrics"
    },
    {
      icon: <Database />,
      title: "Advanced Algorithms",
      description: "Reinforcement learning models trained on high-frequency market data"
    },
    {
      icon: <Shield />,
      title: "Risk Management",
      description: "Intelligent risk assessment and portfolio optimization using quantum computing"
    },
    {
      icon: <Target />,
      title: "Precision Trading",
      description: "Accurate buy/sell signal generation with minimal false positives"
    },
    {
      icon: <TrendingUp />,
      title: "Performance Tracking",
      description: "Comprehensive analytics dashboard with real-time performance monitoring"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-background via-muted/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Revolutionary Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of trading with our cutting-edge quantum-classical hybrid platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                className="h-full hover:shadow-xl transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};