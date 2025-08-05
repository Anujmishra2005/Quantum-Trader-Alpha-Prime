import { Button } from '@/components/ui/button';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Brain, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-quantum-trading.jpg';

export const HeroSection = () => {
  return (
    <div 
      className="relative min-h-[80vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90" />
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-quantum-primary via-quantum-secondary to-quantum-accent bg-clip-text text-transparent animate-fade-in">
            Quantum-Powered Trading
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in">
            Revolutionary hybrid quantum-classical framework for high-frequency stock trading
            using advanced reinforcement learning and quantum machine learning
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
            <Button size="lg" className="bg-quantum-primary hover:bg-quantum-primary/90 text-primary-foreground group">
              Start Trading
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-quantum-secondary text-quantum-secondary hover:bg-quantum-secondary hover:text-primary-foreground">
              View Analytics
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-quantum-primary/50 transition-all duration-300 hover-scale">
              <Brain className="w-12 h-12 text-quantum-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground">
                <AnimatedCounter target={95} suffix="%" />
              </div>
              <p className="text-muted-foreground">Prediction Accuracy</p>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-quantum-secondary/50 transition-all duration-300 hover-scale">
              <Zap className="w-12 h-12 text-quantum-secondary mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground">
                <AnimatedCounter target={0.1} suffix="ms" />
              </div>
              <p className="text-muted-foreground">Execution Latency</p>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-quantum-accent/50 transition-all duration-300 hover-scale">
              <TrendingUp className="w-12 h-12 text-quantum-accent mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground">
                <AnimatedCounter target={247} suffix="%" />
              </div>
              <p className="text-muted-foreground">Annual Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};