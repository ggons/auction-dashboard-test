'use client';

import { useState } from 'react';
import { 
  Star, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2,
  ExternalLink,
  AlertTriangle,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AuctionItem, propertyTypeLabels, propertyStatusLabels, SpecialRight } from '@/types/auction';
import { formatPrice, calculateDDay, formatArea } from '@/data/mock-data';
import { cn } from '@/lib/utils';

interface PropertyTableProps {
  items: AuctionItem[];
  onToggleFavorite?: (id: string) => void;
}

type SortField = 'auctionDate' | 'minimumBidPrice' | 'bidRatio' | 'failedBidCount';
type SortDirection = 'asc' | 'desc';

export function PropertyTable({ items, onToggleFavorite }: PropertyTableProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [sortField, setSortField] = useState<SortField>('auctionDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(items.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, id]);
    } else {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    }
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // 정렬 적용
  const sortedItems = [...items].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case 'auctionDate':
        comparison = new Date(a.auctionDate).getTime() - new Date(b.auctionDate).getTime();
        break;
      case 'minimumBidPrice':
        comparison = a.minimumBidPrice - b.minimumBidPrice;
        break;
      case 'bidRatio':
        comparison = a.bidRatio - b.bidRatio;
        break;
      case 'failedBidCount':
        comparison = a.failedBidCount - b.failedBidCount;
        break;
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? 
      <ChevronUp className="h-3 w-3 ml-1" /> : 
      <ChevronDown className="h-3 w-3 ml-1" />;
  };

  return (
    <TooltipProvider>
      <div className="rounded-lg border border-border bg-card/50 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedItems.length === items.length && items.length > 0}
                  onCheckedChange={handleSelectAll}
                  className="border-border"
                />
              </TableHead>
              <TableHead className="w-12 text-center text-muted-foreground">No</TableHead>
              <TableHead className="w-16 text-center text-muted-foreground">썸네일</TableHead>
              <TableHead className="text-muted-foreground">상태</TableHead>
              <TableHead className="text-muted-foreground">사건번호</TableHead>
              <TableHead className="text-muted-foreground min-w-[200px]">물건명</TableHead>
              <TableHead 
                className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('minimumBidPrice')}
              >
                <div className="flex items-center">
                  가격 정보
                  <SortIcon field="minimumBidPrice" />
                </div>
              </TableHead>
              <TableHead 
                className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors text-center"
                onClick={() => handleSort('auctionDate')}
              >
                <div className="flex items-center justify-center">
                  D-Day
                  <SortIcon field="auctionDate" />
                </div>
              </TableHead>
              <TableHead className="text-muted-foreground">특수권리</TableHead>
              <TableHead className="w-20 text-center text-muted-foreground">관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedItems.map((item, index) => {
              const dDay = calculateDDay(item.auctionDate);
              const isSelected = selectedItems.includes(item.id);
              
              return (
                <TableRow 
                  key={item.id}
                  className={cn(
                    'border-border transition-all duration-200',
                    isSelected && 'bg-accent-primary/5',
                    'hover:bg-secondary/50 group'
                  )}
                >
                  {/* 체크박스 */}
                  <TableCell>
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={(checked) => handleSelectItem(item.id, checked as boolean)}
                      className="border-border"
                    />
                  </TableCell>
                  
                  {/* No */}
                  <TableCell className="text-center text-muted-foreground font-mono text-sm">
                    {index + 1}
                  </TableCell>
                  
                  {/* 썸네일 */}
                  <TableCell>
                    <div className="relative h-12 w-12 rounded-lg bg-secondary overflow-hidden flex items-center justify-center text-xl mx-auto">
                      {item.propertyType === 'apartment' && '🏢'}
                      {item.propertyType === 'officetel' && '🏬'}
                      {item.propertyType === 'house' && '🏠'}
                      {item.propertyType === 'land' && '🌍'}
                      {item.propertyType === 'commercial' && '🏪'}
                      {item.propertyType === 'factory' && '🏭'}
                    </div>
                  </TableCell>
                  
                  {/* 상태 */}
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Badge 
                        variant="outline"
                        className={cn(
                          'w-fit text-xs',
                          item.status === 'new' && 'border-success text-success bg-success/10',
                          item.status === 'resale' && 'border-accent-tertiary text-accent-tertiary bg-accent-tertiary/10',
                          item.status === 'pending' && 'border-accent-primary text-accent-primary bg-accent-primary/10',
                          item.status === 'completed' && 'border-muted-foreground text-muted-foreground',
                        )}
                      >
                        {propertyStatusLabels[item.status]}
                      </Badge>
                      <Badge 
                        variant="outline"
                        className="w-fit text-xs border-border text-muted-foreground"
                      >
                        {propertyTypeLabels[item.propertyType]}
                      </Badge>
                      {item.failedBidCount > 0 && (
                        <span className="text-xs text-warning">
                          유찰 {item.failedBidCount}회
                        </span>
                      )}
                    </div>
                  </TableCell>
                  
                  {/* 사건번호 */}
                  <TableCell>
                    <div className="space-y-0.5">
                      <p className="font-mono text-sm font-medium text-foreground">
                        {item.caseNumber}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.court}
                      </p>
                    </div>
                  </TableCell>
                  
                  {/* 물건명 */}
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium text-foreground group-hover:text-accent-primary transition-colors line-clamp-1">
                        {item.itemName}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.address}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatArea(item.area)}
                      </p>
                    </div>
                  </TableCell>
                  
                  {/* 가격 정보 */}
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-12">감정가</span>
                        <span className="font-medium text-foreground">
                          {formatPrice(item.appraisedValue)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-12">최저가</span>
                        <span className="font-cyber font-bold text-accent-primary">
                          {formatPrice(item.minimumBidPrice)}
                        </span>
                      </div>
                      <Badge 
                        variant="outline"
                        className={cn(
                          'text-xs',
                          item.bidRatio <= 50 && 'border-accent-secondary text-accent-secondary bg-accent-secondary/10',
                          item.bidRatio > 50 && item.bidRatio <= 70 && 'border-warning text-warning bg-warning/10',
                          item.bidRatio > 70 && 'border-muted-foreground text-muted-foreground'
                        )}
                      >
                        {item.bidRatio}%
                      </Badge>
                    </div>
                  </TableCell>
                  
                  {/* D-Day */}
                  <TableCell className="text-center">
                    <div className={cn(
                      'inline-flex h-12 w-12 items-center justify-center rounded-lg font-cyber font-bold',
                      dDay <= 3 && 'bg-accent-secondary/20 text-accent-secondary animate-pulse',
                      dDay > 3 && dDay <= 7 && 'bg-warning/20 text-warning',
                      dDay > 7 && 'bg-secondary text-foreground'
                    )}>
                      {dDay < 0 ? '종료' : `D-${dDay}`}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(item.auctionDate).toLocaleDateString('ko-KR', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </TableCell>
                  
                  {/* 특수권리 */}
                  <TableCell>
                    {item.isCleanRights ? (
                      <Badge className="bg-success/20 text-success border-success/30">
                        권리OK
                      </Badge>
                    ) : (
                      <div className="space-y-1">
                        {item.specialRights.map((right: SpecialRight) => (
                          <Tooltip key={right}>
                            <TooltipTrigger asChild>
                              <Badge 
                                variant="outline"
                                className="flex items-center gap-1 w-fit border-accent-secondary/50 text-accent-secondary bg-accent-secondary/10 cursor-help"
                              >
                                <AlertTriangle className="h-3 w-3" />
                                {right}
                              </Badge>
                            </TooltipTrigger>
                            <TooltipContent className="bg-card border-border">
                              <p>{right}이 설정되어 있습니다</p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </div>
                    )}
                  </TableCell>
                  
                  {/* 관리 */}
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onToggleFavorite?.(item.id)}
                      >
                        <Star className={cn(
                          'h-4 w-4 transition-colors',
                          item.isFavorite 
                            ? 'fill-highlight text-highlight' 
                            : 'text-muted-foreground hover:text-highlight'
                        )} />
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-card border-border">
                          <DropdownMenuItem className="cursor-pointer">
                            <Eye className="h-4 w-4 mr-2" />
                            상세 보기
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            법원 페이지
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            <Edit className="h-4 w-4 mr-2" />
                            메모 작성
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-border" />
                          <DropdownMenuItem className="cursor-pointer text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            삭제
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">검색 결과가 없습니다</p>
            <p className="text-sm text-muted-foreground mt-1">필터 조건을 변경해 보세요</p>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
