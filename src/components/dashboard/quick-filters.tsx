'use client';

import { 
  Zap, 
  TrendingDown, 
  Shield, 
  RefreshCw, 
  Clock,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QuickFilter {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

const quickFilters: QuickFilter[] = [
  {
    id: 'upcoming',
    label: '입찰 임박',
    icon: Clock,
    color: 'warning',
    description: '7일 이내 입찰',
  },
  {
    id: 'under70',
    label: '70% 이하',
    icon: TrendingDown,
    color: 'secondary',
    description: '감정가 대비',
  },
  {
    id: 'cleanRights',
    label: '권리 깨끗함',
    icon: Shield,
    color: 'success',
    description: '특수권리 없음',
  },
  {
    id: 'resale',
    label: '재매각',
    icon: RefreshCw,
    color: 'tertiary',
    description: '유찰 물건',
  },
  {
    id: 'new',
    label: '신건',
    icon: Sparkles,
    color: 'primary',
    description: '새로운 물건',
  },
];

interface QuickFiltersProps {
  onFilterClick?: (filterId: string) => void;
  activeFilter?: string;
}

export function QuickFilters({ onFilterClick, activeFilter }: QuickFiltersProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Zap className="h-5 w-5 text-highlight" />
        <h3 className="font-cyber text-sm font-semibold tracking-wide text-foreground">
          빠른 필터
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {quickFilters.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.id;
          
          return (
            <Button
              key={filter.id}
              variant="outline"
              onClick={() => onFilterClick?.(filter.id)}
              className={cn(
                'relative flex items-center gap-2 px-4 py-6 transition-all duration-300 group',
                'bg-card/50 border-border hover:border-transparent',
                isActive && filter.color === 'primary' && 'border-accent-primary bg-accent-primary/10 glow-box-primary',
                isActive && filter.color === 'secondary' && 'border-accent-secondary bg-accent-secondary/10 glow-box-secondary',
                isActive && filter.color === 'success' && 'border-success bg-success/10',
                isActive && filter.color === 'tertiary' && 'border-accent-tertiary bg-accent-tertiary/10 glow-box-tertiary',
                isActive && filter.color === 'warning' && 'border-warning bg-warning/10',
                !isActive && 'hover:bg-secondary/80 hover-glow'
              )}
            >
              <Icon className={cn(
                'h-4 w-4 transition-all duration-300',
                filter.color === 'primary' && 'text-accent-primary',
                filter.color === 'secondary' && 'text-accent-secondary',
                filter.color === 'success' && 'text-success',
                filter.color === 'tertiary' && 'text-accent-tertiary',
                filter.color === 'warning' && 'text-warning',
                !isActive && 'group-hover:scale-110'
              )} />
              <div className="text-left">
                <p className={cn(
                  'text-sm font-semibold',
                  isActive ? 'text-foreground' : 'text-foreground/80'
                )}>
                  {filter.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {filter.description}
                </p>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
