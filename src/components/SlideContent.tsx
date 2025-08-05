import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SlideContentProps {
  children: ReactNode;
  className?: string;
  layout?: 'center' | 'left' | 'two-column';
}

export const SlideContent = ({ children, className, layout = 'center' }: SlideContentProps) => {
  const layoutClasses = {
    center: 'text-center',
    left: 'text-left',
    'two-column': 'grid grid-cols-2 gap-12 items-center'
  };

  return (
    <div 
      className={cn(
        "text-slide-text space-y-6",
        layoutClasses[layout],
        className
      )}
    >
      {children}
    </div>
  );
};