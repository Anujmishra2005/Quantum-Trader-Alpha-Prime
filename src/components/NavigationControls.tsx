import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  isAutoPlay?: boolean;
  onToggleAutoPlay?: () => void;
}

export const NavigationControls = ({ 
  currentSlide, 
  totalSlides, 
  onPrevious, 
  onNext,
  isAutoPlay = false,
  onToggleAutoPlay
}: NavigationControlsProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-slide-content/90 backdrop-blur-md rounded-full px-6 py-3 border border-quantum-primary/20">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPrevious}
            disabled={currentSlide === 0}
            className="text-slide-text hover:text-quantum-primary hover:bg-quantum-primary/10"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-quantum-primary w-8' 
                    : 'bg-slide-muted/40'
                }`}
              />
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className="text-slide-text hover:text-quantum-primary hover:bg-quantum-primary/10"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
          
          {onToggleAutoPlay && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleAutoPlay}
              className="text-slide-text hover:text-quantum-primary hover:bg-quantum-primary/10"
            >
              {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          )}
        </div>
        
        <div className="text-center mt-2 text-sm text-slide-muted">
          {currentSlide + 1} / {totalSlides}
        </div>
      </div>
    </div>
  );
};