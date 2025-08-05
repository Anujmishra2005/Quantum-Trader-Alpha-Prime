import { ReactNode } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FlowChartNode {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

interface FlowChartProps {
  nodes: FlowChartNode[];
  direction?: 'horizontal' | 'vertical';
  className?: string;
}

export const FlowChart = ({ nodes, direction = 'horizontal', className }: FlowChartProps) => {
  const ArrowIcon = direction === 'horizontal' ? ArrowRight : ArrowDown;
  
  return (
    <div 
      className={cn(
        "flex items-center justify-center gap-6",
        direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
        className
      )}
    >
      {nodes.map((node, index) => (
        <div key={node.id} className="flex items-center gap-6">
          <div 
            className={cn(
              "bg-slide-content rounded-lg p-6 border border-quantum-primary/30 hover:border-quantum-primary/60 transition-all duration-300 min-w-48 text-center",
              node.className
            )}
          >
            {node.icon && (
              <div className="text-quantum-primary text-3xl mb-3 flex justify-center">
                {node.icon}
              </div>
            )}
            <h4 className="font-semibold text-slide-text mb-2">{node.title}</h4>
            {node.description && (
              <p className="text-sm text-slide-muted">{node.description}</p>
            )}
          </div>
          
          {index < nodes.length - 1 && (
            <ArrowIcon className="text-quantum-accent text-2xl animate-pulse" />
          )}
        </div>
      ))}
    </div>
  );
};