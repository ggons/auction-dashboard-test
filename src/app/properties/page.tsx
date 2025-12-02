"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { FilterPanel } from "@/components/properties/filter-panel";
import { PropertyTable } from "@/components/properties/property-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockAuctionItems, calculateDDay } from "@/data/mock-data";
import { FilterOptions, AuctionItem } from "@/types/auction";
import { Download, ListFilter, Grid3X3 } from "lucide-react";

export default function PropertiesPage() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  // 필터링된 물건 목록
  const filteredItems = useMemo(() => {
    let result = [...mockAuctionItems];

    // 지역 필터
    if (filters.region?.sido) {
      result = result.filter((item) => item.region.sido === filters.region?.sido);
    }
    if (filters.region?.sigungu) {
      result = result.filter((item) => item.region.sigungu.includes(filters.region?.sigungu || ""));
    }

    // 물건 종류 필터
    if (filters.propertyTypes && filters.propertyTypes.length > 0) {
      result = result.filter((item) => filters.propertyTypes?.includes(item.propertyType));
    }

    // 상태 필터
    if (filters.isNew) {
      result = result.filter((item) => item.status === "new");
    }
    if (filters.isResale) {
      result = result.filter((item) => item.status === "resale");
    }
    if (filters.failedBidCountMin) {
      result = result.filter((item) => item.failedBidCount >= (filters.failedBidCountMin || 0));
    }

    // 가격 필터
    if (filters.appraisedValueRange?.min) {
      result = result.filter(
        (item) => item.appraisedValue >= (filters.appraisedValueRange?.min || 0)
      );
    }
    if (filters.appraisedValueRange?.max) {
      result = result.filter(
        (item) => item.appraisedValue <= (filters.appraisedValueRange?.max || Infinity)
      );
    }
    if (filters.bidRatioMax) {
      result = result.filter((item) => item.bidRatio <= (filters.bidRatioMax || 100));
    }

    // 특수 필터
    if (filters.daysUntilAuction) {
      result = result.filter((item) => {
        const dDay = calculateDDay(item.auctionDate);
        return dDay >= 0 && dDay <= (filters.daysUntilAuction || 365);
      });
    }
    if (filters.isCleanRights) {
      result = result.filter((item) => item.isCleanRights);
    }

    return result;
  }, [filters]);

  // 활성 필터 개수 계산
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.region?.sido) count++;
    if (filters.region?.sigungu) count++;
    if (filters.propertyTypes && filters.propertyTypes.length > 0) count++;
    if (filters.isNew) count++;
    if (filters.isResale) count++;
    if (filters.failedBidCountMin) count++;
    if (filters.appraisedValueRange?.min) count++;
    if (filters.appraisedValueRange?.max) count++;
    if (filters.bidRatioMax) count++;
    if (filters.daysUntilAuction) count++;
    if (filters.isCleanRights) count++;
    return count;
  }, [filters]);

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({});
  };

  const handleToggleFavorite = (id: string) => {
    // 실제 구현에서는 상태 업데이트 로직 추가
    console.log("Toggle favorite:", id);
  };

  return (
    <>
      <Header title="물건 목록" subtitle={`총 ${filteredItems.length}개의 물건`} />

      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 필터 패널 */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onReset={handleResetFilters}
              activeFiltersCount={activeFiltersCount}
            />
          </aside>

          {/* 메인 콘텐츠 */}
          <main className="flex-1 space-y-4">
            {/* 툴바 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="bg-accent-primary/10 border-accent-primary/30 text-accent-primary px-3 py-1"
                >
                  {filteredItems.length}건
                </Badge>
                {activeFiltersCount > 0 && (
                  <span className="text-sm text-muted-foreground">
                    필터 {activeFiltersCount}개 적용됨
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* 뷰 모드 토글 */}
                <div className="flex items-center rounded-lg border border-border p-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode("table")}
                    className={
                      viewMode === "table"
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground"
                    }
                  >
                    <ListFilter className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={
                      viewMode === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground"
                    }
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                </div>

                {/* 내보내기 버튼 */}
                <Button
                  variant="outline"
                  size="sm"
                  className="border-border hover:border-accent-primary hover:text-accent-primary"
                >
                  <Download className="h-4 w-4 mr-2" />
                  내보내기
                </Button>
              </div>
            </div>

            {/* 물건 테이블 */}
            {viewMode === "table" ? (
              <PropertyTable items={filteredItems} onToggleFavorite={handleToggleFavorite} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredItems.map((item) => (
                  <PropertyCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

// 그리드 뷰용 카드 컴포넌트
function PropertyCard({ item }: { item: AuctionItem }) {
  const dDay = calculateDDay(item.auctionDate);
  const { formatPrice } = require("@/data/mock-data");
  const { propertyTypeLabels, propertyStatusLabels } = require("@/types/auction");
  const { cn } = require("@/lib/utils");
  const { Card, CardContent } = require("@/components/ui/card");
  const { Badge } = require("@/components/ui/badge");
  const { Star, MapPin, Calendar } = require("lucide-react");

  return (
    <Card className="bg-card/50 border-border backdrop-blur-sm hover:border-accent-primary/50 transition-all duration-300 group cursor-pointer overflow-hidden">
      <CardContent className="p-0">
        {/* 썸네일 */}
        <div className="relative h-32 bg-secondary flex items-center justify-center text-4xl">
          {item.propertyType === "apartment" && "🏢"}
          {item.propertyType === "officetel" && "🏬"}
          {item.propertyType === "house" && "🏠"}
          {item.propertyType === "land" && "🌍"}
          {item.propertyType === "commercial" && "🏪"}
          {item.propertyType === "factory" && "🏭"}

          {/* D-Day 배지 */}
          <div
            className={cn(
              "absolute top-2 right-2 px-2 py-1 rounded-lg font-cyber text-xs font-bold",
              dDay <= 3 && "bg-accent-secondary text-white animate-pulse",
              dDay > 3 && dDay <= 7 && "bg-warning text-white",
              dDay > 7 && "bg-black/70 text-white"
            )}
          >
            D-{dDay}
          </div>

          {/* 즐겨찾기 */}
          <button className="absolute top-2 left-2 p-1.5 rounded-lg bg-black/50 hover:bg-black/70 transition-colors">
            <Star
              className={cn(
                "h-4 w-4",
                item.isFavorite ? "fill-highlight text-highlight" : "text-white/70"
              )}
            />
          </button>
        </div>

        {/* 정보 */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "text-xs",
                item.status === "new" && "border-success text-success",
                item.status === "resale" && "border-accent-tertiary text-accent-tertiary"
              )}
            >
              {propertyStatusLabels[item.status]}
            </Badge>
            <Badge variant="outline" className="text-xs border-border text-muted-foreground">
              {propertyTypeLabels[item.propertyType]}
            </Badge>
            {item.isCleanRights && (
              <Badge className="text-xs bg-success/20 text-success border-0">권리OK</Badge>
            )}
          </div>

          <div>
            <h3 className="font-medium text-foreground group-hover:text-accent-primary transition-colors line-clamp-1">
              {item.itemName}
            </h3>
            <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              {item.region.sido} {item.region.sigungu}
            </p>
          </div>

          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">최저입찰가</p>
                <p className="font-cyber font-bold text-accent-primary">
                  {formatPrice(item.minimumBidPrice)}
                </p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "text-sm",
                  item.bidRatio <= 50 && "border-accent-secondary text-accent-secondary",
                  item.bidRatio > 50 && item.bidRatio <= 70 && "border-warning text-warning",
                  item.bidRatio > 70 && "border-muted-foreground text-muted-foreground"
                )}
              >
                {item.bidRatio}%
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
