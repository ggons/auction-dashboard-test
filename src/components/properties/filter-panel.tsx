'use client';

import { useState } from 'react';
import { 
  Filter, 
  MapPin, 
  Building2, 
  Calendar, 
  DollarSign, 
  Shield,
  RefreshCw,
  Sparkles,
  Clock,
  RotateCcw,
  ChevronDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { FilterOptions, PropertyType, propertyTypeLabels, sidoList } from '@/types/auction';
import { cn } from '@/lib/utils';

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onReset: () => void;
  activeFiltersCount: number;
}

export function FilterPanel({ filters, onFiltersChange, onReset, activeFiltersCount }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const propertyTypes: PropertyType[] = ['apartment', 'officetel', 'house', 'land', 'commercial', 'factory'];

  const handlePropertyTypeToggle = (type: PropertyType) => {
    const current = filters.propertyTypes || [];
    const updated = current.includes(type)
      ? current.filter(t => t !== type)
      : [...current, type];
    onFiltersChange({ ...filters, propertyTypes: updated });
  };

  return (
    <Card className="bg-card/50 border-border backdrop-blur-sm sticky top-20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 font-cyber text-base tracking-wide">
            <Filter className="h-4 w-4 text-accent-primary" />
            검색 필터
            {activeFiltersCount > 0 && (
              <Badge className="bg-accent-primary/20 text-accent-primary border-accent-primary/30 ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onReset}
                className="h-8 text-xs text-muted-foreground hover:text-accent-secondary"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                초기화
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-8 w-8 p-0"
            >
              <ChevronDown className={cn(
                "h-4 w-4 transition-transform",
                isExpanded && "rotate-180"
              )} />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="space-y-5">
          {/* 지역 필터 */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <MapPin className="h-4 w-4 text-accent-primary" />
              지역
            </label>
            <div className="grid grid-cols-2 gap-2">
              <Select
                value={filters.region?.sido || ''}
                onValueChange={(value) => 
                  onFiltersChange({ 
                    ...filters, 
                    region: { ...filters.region, sido: value, sigungu: undefined }
                  })
                }
              >
                <SelectTrigger className="bg-secondary/50 border-border">
                  <SelectValue placeholder="시/도" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {sidoList.map((sido) => (
                    <SelectItem key={sido} value={sido}>{sido}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input 
                placeholder="시/군/구"
                value={filters.region?.sigungu || ''}
                onChange={(e) => 
                  onFiltersChange({ 
                    ...filters, 
                    region: { ...filters.region, sigungu: e.target.value }
                  })
                }
                className="bg-secondary/50 border-border"
              />
            </div>
          </div>

          <Separator className="bg-border" />

          {/* 물건 종류 */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Building2 className="h-4 w-4 text-accent-tertiary" />
              물건 종류
            </label>
            <div className="flex flex-wrap gap-2">
              {propertyTypes.map((type) => {
                const isSelected = filters.propertyTypes?.includes(type);
                return (
                  <Button
                    key={type}
                    variant="outline"
                    size="sm"
                    onClick={() => handlePropertyTypeToggle(type)}
                    className={cn(
                      'h-8 text-xs transition-all',
                      isSelected
                        ? 'bg-accent-tertiary/20 border-accent-tertiary text-accent-tertiary'
                        : 'bg-secondary/50 border-border text-muted-foreground hover:border-accent-tertiary/50'
                    )}
                  >
                    {propertyTypeLabels[type]}
                  </Button>
                );
              })}
            </div>
          </div>

          <Separator className="bg-border" />

          {/* 상태 필터 */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Sparkles className="h-4 w-4 text-success" />
              상태
            </label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="isNew"
                  checked={filters.isNew || false}
                  onCheckedChange={(checked) => 
                    onFiltersChange({ ...filters, isNew: checked as boolean })
                  }
                  className="border-border data-[state=checked]:bg-success data-[state=checked]:border-success"
                />
                <label htmlFor="isNew" className="text-sm text-muted-foreground cursor-pointer">
                  신건
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="isResale"
                  checked={filters.isResale || false}
                  onCheckedChange={(checked) => 
                    onFiltersChange({ ...filters, isResale: checked as boolean })
                  }
                  className="border-border data-[state=checked]:bg-accent-tertiary data-[state=checked]:border-accent-tertiary"
                />
                <label htmlFor="isResale" className="text-sm text-muted-foreground cursor-pointer">
                  재매각
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="failedBid2"
                  checked={(filters.failedBidCountMin || 0) >= 2}
                  onCheckedChange={(checked) => 
                    onFiltersChange({ ...filters, failedBidCountMin: checked ? 2 : undefined })
                  }
                  className="border-border data-[state=checked]:bg-warning data-[state=checked]:border-warning"
                />
                <label htmlFor="failedBid2" className="text-sm text-muted-foreground cursor-pointer">
                  유찰 2회 이상
                </label>
              </div>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* 가격 필터 */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <DollarSign className="h-4 w-4 text-highlight" />
              감정가 범위
            </label>
            <div className="grid grid-cols-2 gap-2">
              <Input 
                type="number"
                placeholder="최소 (억)"
                value={filters.appraisedValueRange?.min ? filters.appraisedValueRange.min / 100000000 : ''}
                onChange={(e) => 
                  onFiltersChange({ 
                    ...filters, 
                    appraisedValueRange: { 
                      ...filters.appraisedValueRange, 
                      min: e.target.value ? Number(e.target.value) * 100000000 : undefined 
                    }
                  })
                }
                className="bg-secondary/50 border-border"
              />
              <Input 
                type="number"
                placeholder="최대 (억)"
                value={filters.appraisedValueRange?.max ? filters.appraisedValueRange.max / 100000000 : ''}
                onChange={(e) => 
                  onFiltersChange({ 
                    ...filters, 
                    appraisedValueRange: { 
                      ...filters.appraisedValueRange, 
                      max: e.target.value ? Number(e.target.value) * 100000000 : undefined 
                    }
                  })
                }
                className="bg-secondary/50 border-border"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="under70"
                checked={(filters.bidRatioMax || 100) <= 70}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, bidRatioMax: checked ? 70 : undefined })
                }
                className="border-border data-[state=checked]:bg-accent-secondary data-[state=checked]:border-accent-secondary"
              />
              <label htmlFor="under70" className="text-sm text-muted-foreground cursor-pointer">
                감정가 대비 70% 이하
              </label>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* 특수 필터 */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Shield className="h-4 w-4 text-accent-primary" />
              특수 조건
            </label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="upcoming7"
                  checked={(filters.daysUntilAuction || 0) === 7}
                  onCheckedChange={(checked) => 
                    onFiltersChange({ ...filters, daysUntilAuction: checked ? 7 : undefined })
                  }
                  className="border-border data-[state=checked]:bg-warning data-[state=checked]:border-warning"
                />
                <label htmlFor="upcoming7" className="flex items-center gap-1 text-sm text-muted-foreground cursor-pointer">
                  <Clock className="h-3 w-3" />
                  입찰 임박 (7일 이내)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="cleanRights"
                  checked={filters.isCleanRights || false}
                  onCheckedChange={(checked) => 
                    onFiltersChange({ ...filters, isCleanRights: checked as boolean })
                  }
                  className="border-border data-[state=checked]:bg-success data-[state=checked]:border-success"
                />
                <label htmlFor="cleanRights" className="flex items-center gap-1 text-sm text-muted-foreground cursor-pointer">
                  <Shield className="h-3 w-3" />
                  권리 깨끗함 (특수권리 없음)
                </label>
              </div>
            </div>
          </div>

          {/* 검색 버튼 */}
          <Button className="w-full bg-gradient-to-r from-accent-primary to-accent-tertiary hover:from-accent-primary/80 hover:to-accent-tertiary/80 text-white font-semibold tracking-wide">
            <Filter className="h-4 w-4 mr-2" />
            필터 적용
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
