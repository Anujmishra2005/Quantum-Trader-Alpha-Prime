import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard = ({ icon, title, description, className }: FeatureCardProps) => {
  return (
    <div 
      className={cn(
        "bg-slide-content rounded-xl p-6 border border-quantum-primary/20 hover:border-quantum-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-quantum-primary/20",
        className
      )}
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="text-quantum-primary text-2xl">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-slide-text">{title}</h3>
      </div>
      <p className="text-slide-muted leading-relaxed">{description}</p>
    </div>
  );
};