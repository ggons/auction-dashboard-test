'use client';

import { useState, useEffect } from 'react';
import { Palette, Check, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface Theme {
  id: string;
  name: string;
  description: string;
  mode: 'dark' | 'light';
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
}

const themes: Theme[] = [
  // 다크 테마
  {
    id: 'cyberpunk',
    name: '사이버펑크',
    description: '네온 + 다크',
    mode: 'dark',
    colors: {
      primary: '#00f5ff',
      secondary: '#ff00ff',
      background: '#050508',
    },
  },
  {
    id: 'luxury',
    name: '다크 럭셔리',
    description: '골드 + 프리미엄',
    mode: 'dark',
    colors: {
      primary: '#fbbf24',
      secondary: '#f472b6',
      background: '#0f172a',
    },
  },
  {
    id: 'ocean',
    name: '오션 블루',
    description: '바다 + 청량',
    mode: 'dark',
    colors: {
      primary: '#06b6d4',
      secondary: '#f43f5e',
      background: '#0c1929',
    },
  },
  {
    id: 'monochrome',
    name: '모노크롬',
    description: '미니멀 + 모던',
    mode: 'dark',
    colors: {
      primary: '#ffffff',
      secondary: '#a1a1aa',
      background: '#000000',
    },
  },
  // 라이트 테마
  {
    id: 'minimal',
    name: '모던 미니멀',
    description: '클린 + 심플',
    mode: 'light',
    colors: {
      primary: '#2563eb',
      secondary: '#db2777',
      background: '#fafafa',
    },
  },
  {
    id: 'nature',
    name: '네이처 그린',
    description: '자연 + 성장',
    mode: 'light',
    colors: {
      primary: '#059669',
      secondary: '#d97706',
      background: '#f0fdf4',
    },
  },
  {
    id: 'corporate',
    name: '클래식 블루',
    description: '전문적 + 신뢰',
    mode: 'light',
    colors: {
      primary: '#2563eb',
      secondary: '#dc2626',
      background: '#f8fafc',
    },
  },
  {
    id: 'retro',
    name: '레트로 웜',
    description: '따뜻함 + 빈티지',
    mode: 'light',
    colors: {
      primary: '#ea580c',
      secondary: '#4f46e5',
      background: '#fffbeb',
    },
  },
];

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState<string>('cyberpunk');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  }, []);

  const handleThemeChange = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('theme', themeId);
  };

  const darkThemes = themes.filter((t) => t.mode === 'dark');
  const lightThemes = themes.filter((t) => t.mode === 'light');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-secondary hover:text-accent-primary transition-colors"
        >
          <Palette className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 bg-card border-border max-h-[400px] overflow-y-auto">
        {/* 다크 테마 */}
        <DropdownMenuLabel className="flex items-center gap-2 text-foreground">
          <Moon className="h-4 w-4" />
          다크 테마
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border" />
        {darkThemes.map((theme) => (
          <ThemeItem
            key={theme.id}
            theme={theme}
            isActive={currentTheme === theme.id}
            onClick={() => handleThemeChange(theme.id)}
          />
        ))}

        {/* 라이트 테마 */}
        <DropdownMenuLabel className="flex items-center gap-2 text-foreground mt-2">
          <Sun className="h-4 w-4" />
          라이트 테마
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border" />
        {lightThemes.map((theme) => (
          <ThemeItem
            key={theme.id}
            theme={theme}
            isActive={currentTheme === theme.id}
            onClick={() => handleThemeChange(theme.id)}
          />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ThemeItem({
  theme,
  isActive,
  onClick,
}: {
  theme: Theme;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <DropdownMenuItem
      onClick={onClick}
      className={cn(
        'cursor-pointer flex items-center gap-3 p-3',
        isActive && 'bg-secondary'
      )}
    >
      {/* 색상 프리뷰 */}
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center border border-border/50"
        style={{ backgroundColor: theme.colors.background }}
      >
        <div className="flex gap-0.5">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: theme.colors.primary }}
          />
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: theme.colors.secondary }}
          />
        </div>
      </div>

      {/* 테마 정보 */}
      <div className="flex-1">
        <p className="text-sm font-medium">{theme.name}</p>
        <p className="text-xs text-muted-foreground">{theme.description}</p>
      </div>

      {/* 체크 표시 */}
      {isActive && <Check className="h-4 w-4 text-accent-primary" />}
    </DropdownMenuItem>
  );
}
