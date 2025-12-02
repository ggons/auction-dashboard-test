'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { QuickFilters } from '@/components/dashboard/quick-filters';
import { RecentItems } from '@/components/dashboard/recent-items';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAuctionItems, calculateDashboardStats, calculateDDay } from '@/data/mock-data';
import { Calendar, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState<string>();
  const stats = calculateDashboardStats(mockAuctionItems);
  
  // 이번 주 입찰 일정 (7일 이내)
  const upcomingItems = mockAuctionItems
    .filter(item => {
      const dDay = calculateDDay(item.auctionDate);
      return dDay >= 0 && dDay <= 7;
    })
    .sort((a, b) => new Date(a.auctionDate).getTime() - new Date(b.auctionDate).getTime());

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(activeFilter === filterId ? undefined : filterId);
  };

  return (
    <>
      <Header 
        title="대시보드" 
        subtitle="부동산 경매 물건 현황을 한눈에 확인하세요" 
      />
      
      <div className="p-6 space-y-6">
        {/* 통계 카드 */}
        <section>
          <StatsCards stats={stats} />
        </section>

        {/* 빠른 필터 */}
        <section>
          <QuickFilters 
            onFilterClick={handleFilterClick}
            activeFilter={activeFilter}
          />
        </section>

        {/* 메인 콘텐츠 그리드 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 최근 물건 (2/3 너비) */}
          <div className="lg:col-span-2">
            <RecentItems items={mockAuctionItems} />
          </div>

          {/* 사이드 패널 (1/3 너비) */}
          <div className="space-y-6">
            {/* 이번 주 입찰 일정 */}
            <Card className="bg-card/50 border-border backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 font-cyber text-lg tracking-wide">
                  <Calendar className="h-5 w-5 text-warning" />
                  이번 주 입찰
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {upcomingItems.length > 0 ? (
                  upcomingItems.slice(0, 4).map((item) => {
                    const dDay = calculateDDay(item.auctionDate);
                    return (
                      <div 
                        key={item.id} 
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                            dDay <= 2 ? 'bg-accent-secondary/20 text-accent-secondary' :
                            dDay <= 5 ? 'bg-warning/20 text-warning' :
                            'bg-accent-primary/20 text-accent-primary'
                          }`}>
                            D-{dDay}
                          </div>
                          <div>
                            <p className="text-sm font-medium truncate max-w-[120px] group-hover:text-accent-primary transition-colors">
                              {item.itemName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(item.auctionDate).toLocaleDateString('ko-KR', { 
                                month: 'short', 
                                day: 'numeric',
                                weekday: 'short'
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    이번 주 예정된 입찰이 없습니다
                  </p>
                )}
              </CardContent>
            </Card>

            {/* 통계 요약 */}
            <Card className="bg-gradient-to-br from-accent-tertiary/10 to-accent-primary/10 border-accent-tertiary/20 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 font-cyber text-lg tracking-wide">
                  <TrendingUp className="h-5 w-5 text-accent-tertiary" />
                  투자 기회
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">70% 이하 물건</span>
                  <span className="font-cyber text-xl font-bold text-accent-secondary">
                    {stats.under70PercentItems}건
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">권리 깨끗한 물건</span>
                  <span className="font-cyber text-xl font-bold text-success">
                    {stats.cleanRightsItems}건
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">신건</span>
                  <span className="font-cyber text-xl font-bold text-accent-primary">
                    {stats.newItems}건
                  </span>
                </div>
                
                {/* 프로그레스 바 */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-muted-foreground">권리 깨끗함 비율</span>
                    <span className="text-success font-medium">
                      {Math.round((stats.cleanRightsItems / stats.totalItems) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-success to-accent-primary rounded-full transition-all duration-1000"
                      style={{ width: `${(stats.cleanRightsItems / stats.totalItems) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
