// 물건 종류
export type PropertyType = "apartment" | "officetel" | "house" | "land" | "commercial" | "factory";

// 물건 상태
export type PropertyStatus =
  | "new" // 신건
  | "resale" // 재매각
  | "pending" // 진행중
  | "completed" // 완료
  | "cancelled"; // 취소

// 특수권리
export type SpecialRight =
  | "유치권"
  | "법정지상권"
  | "분묘기지권"
  | "선순위임차인"
  | "가처분"
  | "가등기"
  | "지상권"
  | "전세권";

// 지역 정보
export interface Region {
  sido: string; // 시/도
  sigungu: string; // 시/군/구
  dong?: string; // 읍/면/동
}

// 경매 물건
export interface AuctionItem {
  id: string;
  caseNumber: string; // 사건번호 (예: 2024타경12345)
  court: string; // 관할법원
  itemName: string; // 물건명
  address: string; // 주소
  propertyType: PropertyType;
  thumbnailUrl?: string;

  // 가격 정보
  appraisedValue: number; // 감정가
  minimumBidPrice: number; // 최저입찰가
  bidRatio: number; // 감정가 대비 비율 (%)

  // 상태 정보
  status: PropertyStatus;
  failedBidCount: number; // 유찰 횟수

  // 일정
  auctionDate: Date; // 매각기일

  // 권리 분석
  hasSpecialRights: boolean; // 특수권리 유무
  specialRights: SpecialRight[]; // 특수권리 목록
  isCleanRights: boolean; // 권리 깨끗함 여부

  // 면적
  area: number; // 전용면적 (㎡)
  landArea?: number; // 대지면적 (㎡)

  // 지역 정보
  region: Region;

  // 관리
  isFavorite: boolean; // 즐겨찾기
  memo?: string; // 메모
  createdAt: Date;
  updatedAt: Date;
}

// 필터 옵션
export interface FilterOptions {
  // 기본 필터
  region?: {
    sido?: string;
    sigungu?: string;
  };
  propertyTypes?: PropertyType[];
  dateRange?: {
    start?: Date;
    end?: Date;
  };

  // 상태 필터
  failedBidCountMin?: number; // 유찰 N회 이상
  isNew?: boolean; // 신건
  isResale?: boolean; // 재매각

  // 가격 필터
  appraisedValueRange?: {
    min?: number;
    max?: number;
  };
  bidRatioMax?: number; // 감정가 대비 N% 이하

  // 특수 필터
  daysUntilAuction?: number; // 입찰 임박 (N일 이내)
  isCleanRights?: boolean; // 권리 깨끗함
}

// 대시보드 통계
export interface DashboardStats {
  totalItems: number;
  newItems: number;
  upcomingAuctions: number; // 7일 이내
  favoriteItems: number;
  cleanRightsItems: number;
  under70PercentItems: number; // 70% 이하
}

// 물건 종류 라벨
export const propertyTypeLabels: Record<PropertyType, string> = {
  apartment: "아파트",
  officetel: "오피스텔",
  house: "주택",
  land: "토지",
  commercial: "상가",
  factory: "공장",
};

// 물건 상태 라벨
export const propertyStatusLabels: Record<PropertyStatus, string> = {
  new: "신건",
  resale: "재매각",
  pending: "진행중",
  completed: "낙찰",
  cancelled: "취소",
};

// 시/도 목록
export const sidoList = [
  "서울",
  "부산",
  "대구",
  "인천",
  "광주",
  "대전",
  "울산",
  "세종",
  "경기",
  "강원",
  "충북",
  "충남",
  "전북",
  "전남",
  "경북",
  "경남",
  "제주",
];
