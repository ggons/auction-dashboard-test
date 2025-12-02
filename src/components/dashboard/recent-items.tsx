'use client';

import { ArrowRight, MapPin, Calendar, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AuctionItem, propertyTypeLabels, propertyStatusLabels } from '@/types/auction';
import { formatPrice, calculateDDay } from '@/data/mock-data';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface RecentItemsProps {
  items: AuctionItem[];
}

export function RecentItems({ items }: RecentItemsProps) {
  // 최근 5개 물건만 표시
  const recentItems = items.slice(0, 5);

  return (
    <Card className="bg-card/50 border-border backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="font-cyber text-lg tracking-wide">
          최근 물건
        </CardTitle>
        <Link href="/properties">
          <Button variant="ghost" size="sm" className="text-accent-primary hover:text-accent-primary hover:bg-accent-primary/10">
            전체 보기
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentItems.map((item, index) => {
          const dDay = calculateDDay(item.auctionDate);
          
          return (
            <div
              key={item.id}
              className={cn(
                'group relative flex items-center gap-4 rounded-lg p-3 transition-all duration-300',
                'border border-transparent hover:border-accent-primary/30 hover:bg-accent-primary/5',
                'cursor-pointer'
              )}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* 썸네일 */}
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                <div className="absolute inset-0 flex items-center justify-center text-2xl">
                  {item.propertyType === 'apartment' && '🏢'}
                  {item.propertyType === 'officetel' && '🏬'}
                  {item.propertyType === 'house' && '🏠'}
                  {item.propertyType === 'land' && '🌍'}
                  {item.propertyType === 'commercial' && '🏪'}
                  {item.propertyType === 'factory' && '🏭'}
                </div>
                {/* D-Day 뱃지 */}
                <div className={cn(
                  'absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold',
                  dDay <= 3 ? 'bg-accent-secondary text-white animate-pulse' :
                  dDay <= 7 ? 'bg-warning text-white' :
                  'bg-secondary text-foreground border border-border'
                )}>
                  {dDay}
                </div>
              </div>

              {/* 정보 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge 
                    variant="outline" 
                    className={cn(
                      'text-[10px] px-1.5 py-0',
                      item.status === 'new' && 'border-success text-success',
                      item.status === 'resale' && 'border-accent-tertiary text-accent-tertiary',
                      item.status === 'pending' && 'border-accent-primary text-accent-primary'
                    )}
                  >
                    {propertyStatusLabels[item.status]}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="text-[10px] px-1.5 py-0 border-border text-muted-foreground"
                  >
                    {propertyTypeLabels[item.propertyType]}
                  </Badge>
                  {item.isCleanRights && (
                    <Badge 
                      variant="outline" 
                      className="text-[10px] px-1.5 py-0 border-success/50 text-success bg-success/10"
                    >
                      권리OK
                    </Badge>
                  )}
                </div>
                
                <p className="font-medium text-sm truncate group-hover:text-accent-primary transition-colors">
                  {item.itemName}
                </p>
                
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {item.region.sido} {item.region.sigungu}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(item.auctionDate).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* 가격 정보 */}
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-muted-foreground">최저가</p>
                <p className="font-cyber text-sm font-bold text-accent-primary">
                  {formatPrice(item.minimumBidPrice)}
                </p>
                <div className="flex items-center justify-end gap-1 mt-0.5">
                  <TrendingDown className={cn(
                    'h-3 w-3',
                    item.bidRatio <= 70 ? 'text-accent-secondary' : 'text-muted-foreground'
                  )} />
                  <span className={cn(
                    'text-xs font-medium',
                    item.bidRatio <= 70 ? 'text-accent-secondary' : 'text-muted-foreground'
                  )}>
                    {item.bidRatio}%
                  </span>
                </div>
              </div>

              {/* 호버 시 화살표 */}
              <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-accent-primary transition-all duration-300 group-hover:translate-x-1" />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
