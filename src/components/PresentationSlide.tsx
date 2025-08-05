import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PresentationSlideProps {
  children: ReactNode;
  className?: string;
  backgroundImage?: string;
}

export const PresentationSlide = ({ children, className, backgroundImage }: PresentationSlideProps) => {
  return (
    <div 
      className={cn(
        "min-h-screen bg-slide-bg flex flex-col justify-center items-center p-8 relative overflow-hidden",
        backgroundImage && "bg-cover bg-center",
        className
      )}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-slide-bg/80 backdrop-blur-sm" />
      )}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
};