import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SlideTitleProps {
  children: ReactNode;
  className?: string;
  gradient?: boolean;
}

export const SlideTitle = ({ children, className, gradient = false }: SlideTitleProps) => {
  return (
    <h1 
      className={cn(
        "text-6xl font-bold mb-8 text-center",
        gradient 
          ? "bg-gradient-to-r from-quantum-primary via-quantum-accent to-quantum-secondary bg-clip-text text-transparent"
          : "text-slide-text",
        className
      )}
    >
      {children}
    </h1>
  );
};