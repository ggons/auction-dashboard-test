'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Building2, 
  Star, 
  Settings, 
  Bell,
  TrendingUp,
  Gavel
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: '대시보드', href: '/', icon: LayoutDashboard },
  { name: '물건 목록', href: '/properties', icon: Building2 },
  { name: '관심 물건', href: '/favorites', icon: Star },
  { name: '시세 분석', href: '/analysis', icon: TrendingUp },
  { name: '알림', href: '/notifications', icon: Bell },
  { name: '설정', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      {/* 로고 영역 */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-sidebar-border">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-tertiary glow-box-primary">
          <Gavel className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="font-cyber text-lg font-bold text-accent-primary tracking-wider">
            AUCTION
          </h1>
          <p className="text-[10px] text-muted-foreground tracking-widest">
            MANAGEMENT SYSTEM
          </p>
        </div>
      </div>

      {/* 네비게이션 */}
      <nav className="flex flex-col gap-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300',
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/30 glow-box-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground hover:border-accent-primary/20 border border-transparent'
              )}
            >
              <item.icon 
                className={cn(
                  'h-5 w-5 transition-all duration-300',
                  isActive 
                    ? 'text-accent-primary drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]' 
                    : 'text-muted-foreground group-hover:text-accent-primary'
                )} 
              />
              <span className={cn(
                'font-[Rajdhani] text-base tracking-wide',
                isActive && 'text-shadow-glow'
              )}>
                {item.name}
              </span>
              {isActive && (
                <div className="ml-auto h-2 w-2 rounded-full bg-accent-primary animate-pulse-glow" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* 하단 정보 */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
        <div className="rounded-lg bg-gradient-to-br from-accent-tertiary/10 to-accent-primary/10 p-4 border border-accent-tertiary/20">
          <p className="text-xs text-muted-foreground mb-2">시스템 상태</p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-success font-medium">정상 운영중</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            마지막 동기화: 방금 전
          </p>
        </div>
      </div>
    </aside>
  );
}
