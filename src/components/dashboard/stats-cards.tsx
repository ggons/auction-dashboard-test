'use client';

import { 
  Building2, 
  Sparkles, 
  Clock, 
  Star, 
  Shield, 
  TrendingDown 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardStats } from '@/types/auction';
import { cn } from '@/lib/utils';

interface StatsCardsProps {
  stats: DashboardStats;
}

const statsConfig = [
  {
    key: 'totalItems' as keyof DashboardStats,
    label: '전체 물건',
    icon: Building2,
    color: 'primary',
    gradient: 'from-cyan-500/20 to-cyan-500/5',
    iconColor: 'text-accent-primary',
    borderColor: 'border-accent-primary/30',
    glowColor: 'shadow-[0_0_15px_rgba(0,245,255,0.15)]',
  },
  {
    key: 'newItems' as keyof DashboardStats,
    label: '신건',
    icon: Sparkles,
    color: 'success',
    gradient: 'from-green-500/20 to-green-500/5',
    iconColor: 'text-success',
    borderColor: 'border-success/30',
    glowColor: 'shadow-[0_0_15px_rgba(0,255,157,0.15)]',
  },
  {
    key: 'upcomingAuctions' as keyof DashboardStats,
    label: '입찰 임박 (7일)',
    icon: Clock,
    color: 'warning',
    gradient: 'from-orange-500/20 to-orange-500/5',
    iconColor: 'text-warning',
    borderColor: 'border-warning/30',
    glowColor: 'shadow-[0_0_15px_rgba(255,107,0,0.15)]',
  },
  {
    key: 'favoriteItems' as keyof DashboardStats,
    label: '관심 물건',
    icon: Star,
    color: 'highlight',
    gradient: 'from-yellow-500/20 to-yellow-500/5',
    iconColor: 'text-highlight',
    borderColor: 'border-highlight/30',
    glowColor: 'shadow-[0_0_15px_rgba(255,234,0,0.15)]',
  },
  {
    key: 'cleanRightsItems' as keyof DashboardStats,
    label: '권리 깨끗함',
    icon: Shield,
    color: 'tertiary',
    gradient: 'from-purple-500/20 to-purple-500/5',
    iconColor: 'text-accent-tertiary',
    borderColor: 'border-accent-tertiary/30',
    glowColor: 'shadow-[0_0_15px_rgba(157,0,255,0.15)]',
  },
  {
    key: 'under70PercentItems' as keyof DashboardStats,
    label: '70% 이하',
    icon: TrendingDown,
    color: 'secondary',
    gradient: 'from-pink-500/20 to-pink-500/5',
    iconColor: 'text-accent-secondary',
    borderColor: 'border-accent-secondary/30',
    glowColor: 'shadow-[0_0_15px_rgba(255,0,255,0.15)]',
  },
];

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statsConfig.map((config, index) => {
        const Icon = config.icon;
        const value = stats[config.key];
        
        return (
          <Card
            key={config.key}
            className={cn(
              'relative overflow-hidden bg-gradient-to-br border transition-all duration-300 hover:scale-105 cursor-pointer group',
              config.gradient,
              config.borderColor,
              config.glowColor,
              'hover:shadow-[0_0_25px_rgba(0,245,255,0.25)]'
            )}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
                    {config.label}
                  </p>
                  <p className={cn(
                    'mt-2 text-3xl font-bold font-cyber tracking-wider',
                    config.iconColor
                  )}>
                    {value.toLocaleString()}
                  </p>
                </div>
                <div className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-lg bg-black/30 transition-transform group-hover:scale-110',
                  config.borderColor,
                  'border'
                )}>
                  <Icon className={cn('h-5 w-5', config.iconColor)} />
                </div>
              </div>
              
              {/* 하단 장식선 */}
              <div className={cn(
                'absolute bottom-0 left-0 h-0.5 bg-gradient-to-r transition-all duration-300 group-hover:w-full',
                config.color === 'primary' && 'from-accent-primary to-transparent w-1/3',
                config.color === 'success' && 'from-success to-transparent w-1/3',
                config.color === 'warning' && 'from-warning to-transparent w-1/3',
                config.color === 'highlight' && 'from-highlight to-transparent w-1/3',
                config.color === 'tertiary' && 'from-accent-tertiary to-transparent w-1/3',
                config.color === 'secondary' && 'from-accent-secondary to-transparent w-1/3',
              )} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
