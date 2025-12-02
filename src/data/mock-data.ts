import { AuctionItem, DashboardStats } from '@/types/auction';

// 목업 경매 물건 데이터
export const mockAuctionItems: AuctionItem[] = [
  {
    id: '1',
    caseNumber: '2024타경12345',
    court: '서울중앙지방법원',
    itemName: '강남구 역삼동 아파트',
    address: '서울특별시 강남구 역삼동 123-45 역삼래미안 아파트 101동 1501호',
    propertyType: 'apartment',
    thumbnailUrl: '/images/apt1.jpg',
    appraisedValue: 1500000000,
    minimumBidPrice: 1050000000,
    bidRatio: 70,
    status: 'new',
    failedBidCount: 0,
    auctionDate: new Date('2025-12-05'),
    hasSpecialRights: false,
    specialRights: [],
    isCleanRights: true,
    area: 84.92,
    landArea: 32.5,
    region: { sido: '서울', sigungu: '강남구', dong: '역삼동' },
    isFavorite: true,
    createdAt: new Date('2024-11-01'),
    updatedAt: new Date('2024-11-20'),
  },
  {
    id: '2',
    caseNumber: '2024타경23456',
    court: '수원지방법원',
    itemName: '수원시 영통구 오피스텔',
    address: '경기도 수원시 영통구 광교로 256 광교센트럴타워 A동 1205호',
    propertyType: 'officetel',
    thumbnailUrl: '/images/office1.jpg',
    appraisedValue: 450000000,
    minimumBidPrice: 252000000,
    bidRatio: 56,
    status: 'resale',
    failedBidCount: 3,
    auctionDate: new Date('2025-12-03'),
    hasSpecialRights: false,
    specialRights: [],
    isCleanRights: true,
    area: 45.32,
    region: { sido: '경기', sigungu: '수원시 영통구', dong: '광교동' },
    isFavorite: false,
    createdAt: new Date('2024-09-15'),
    updatedAt: new Date('2024-11-18'),
  },
  {
    id: '3',
    caseNumber: '2024타경34567',
    court: '인천지방법원',
    itemName: '인천 서구 청라동 아파트',
    address: '인천광역시 서구 청라동 789-12 청라호수공원 푸르지오 102동 803호',
    propertyType: 'apartment',
    thumbnailUrl: '/images/apt2.jpg',
    appraisedValue: 680000000,
    minimumBidPrice: 544000000,
    bidRatio: 80,
    status: 'pending',
    failedBidCount: 1,
    auctionDate: new Date('2025-12-10'),
    hasSpecialRights: true,
    specialRights: ['선순위임차인'],
    isCleanRights: false,
    area: 102.45,
    landArea: 45.2,
    region: { sido: '인천', sigungu: '서구', dong: '청라동' },
    isFavorite: true,
    createdAt: new Date('2024-10-20'),
    updatedAt: new Date('2024-11-19'),
  },
  {
    id: '4',
    caseNumber: '2024타경45678',
    court: '부산지방법원',
    itemName: '해운대구 우동 상가',
    address: '부산광역시 해운대구 우동 1500-3 마린시티 상가 B동 지하1층 101호',
    propertyType: 'commercial',
    thumbnailUrl: '/images/shop1.jpg',
    appraisedValue: 890000000,
    minimumBidPrice: 445000000,
    bidRatio: 50,
    status: 'resale',
    failedBidCount: 4,
    auctionDate: new Date('2025-12-01'),
    hasSpecialRights: true,
    specialRights: ['유치권', '가처분'],
    isCleanRights: false,
    area: 156.78,
    region: { sido: '부산', sigungu: '해운대구', dong: '우동' },
    isFavorite: false,
    createdAt: new Date('2024-08-10'),
    updatedAt: new Date('2024-11-15'),
  },
  {
    id: '5',
    caseNumber: '2024타경56789',
    court: '대전지방법원',
    itemName: '유성구 봉명동 단독주택',
    address: '대전광역시 유성구 봉명동 234-5',
    propertyType: 'house',
    thumbnailUrl: '/images/house1.jpg',
    appraisedValue: 520000000,
    minimumBidPrice: 364000000,
    bidRatio: 70,
    status: 'new',
    failedBidCount: 0,
    auctionDate: new Date('2025-12-15'),
    hasSpecialRights: false,
    specialRights: [],
    isCleanRights: true,
    area: 198.34,
    landArea: 280.5,
    region: { sido: '대전', sigungu: '유성구', dong: '봉명동' },
    isFavorite: false,
    createdAt: new Date('2024-11-10'),
    updatedAt: new Date('2024-11-22'),
  },
  {
    id: '6',
    caseNumber: '2024타경67890',
    court: '서울남부지방법원',
    itemName: '영등포구 여의도동 아파트',
    address: '서울특별시 영등포구 여의도동 23-1 여의도자이 아파트 201동 2301호',
    propertyType: 'apartment',
    thumbnailUrl: '/images/apt3.jpg',
    appraisedValue: 2100000000,
    minimumBidPrice: 1386000000,
    bidRatio: 66,
    status: 'resale',
    failedBidCount: 2,
    auctionDate: new Date('2025-12-02'),
    hasSpecialRights: false,
    specialRights: [],
    isCleanRights: true,
    area: 132.56,
    landArea: 52.3,
    region: { sido: '서울', sigungu: '영등포구', dong: '여의도동' },
    isFavorite: true,
    createdAt: new Date('2024-10-05'),
    updatedAt: new Date('2024-11-21'),
  },
  {
    id: '7',
    caseNumber: '2024타경78901',
    court: '의정부지방법원',
    itemName: '남양주시 다산동 오피스텔',
    address: '경기도 남양주시 다산동 456-7 다산자이 오피스텔 A동 805호',
    propertyType: 'officetel',
    thumbnailUrl: '/images/office2.jpg',
    appraisedValue: 320000000,
    minimumBidPrice: 204800000,
    bidRatio: 64,
    status: 'pending',
    failedBidCount: 2,
    auctionDate: new Date('2025-12-08'),
    hasSpecialRights: true,
    specialRights: ['전세권'],
    isCleanRights: false,
    area: 38.45,
    region: { sido: '경기', sigungu: '남양주시', dong: '다산동' },
    isFavorite: false,
    createdAt: new Date('2024-09-28'),
    updatedAt: new Date('2024-11-17'),
  },
  {
    id: '8',
    caseNumber: '2024타경89012',
    court: '창원지방법원',
    itemName: '창원시 성산구 토지',
    address: '경상남도 창원시 성산구 상남동 234-56',
    propertyType: 'land',
    thumbnailUrl: '/images/land1.jpg',
    appraisedValue: 780000000,
    minimumBidPrice: 390000000,
    bidRatio: 50,
    status: 'resale',
    failedBidCount: 5,
    auctionDate: new Date('2025-11-30'),
    hasSpecialRights: true,
    specialRights: ['법정지상권', '분묘기지권'],
    isCleanRights: false,
    area: 0,
    landArea: 892.5,
    region: { sido: '경남', sigungu: '창원시 성산구', dong: '상남동' },
    isFavorite: false,
    createdAt: new Date('2024-07-20'),
    updatedAt: new Date('2024-11-14'),
  },
  {
    id: '9',
    caseNumber: '2024타경90123',
    court: '광주지방법원',
    itemName: '광산구 수완동 아파트',
    address: '광주광역시 광산구 수완동 1234-5 수완호반써밋 아파트 103동 1102호',
    propertyType: 'apartment',
    thumbnailUrl: '/images/apt4.jpg',
    appraisedValue: 420000000,
    minimumBidPrice: 294000000,
    bidRatio: 70,
    status: 'new',
    failedBidCount: 0,
    auctionDate: new Date('2025-12-12'),
    hasSpecialRights: false,
    specialRights: [],
    isCleanRights: true,
    area: 74.23,
    landArea: 28.6,
    region: { sido: '광주', sigungu: '광산구', dong: '수완동' },
    isFavorite: false,
    createdAt: new Date('2024-11-15'),
    updatedAt: new Date('2024-11-23'),
  },
  {
    id: '10',
    caseNumber: '2024타경01234',
    court: '울산지방법원',
    itemName: '남구 삼산동 공장',
    address: '울산광역시 남구 삼산로 789 울산테크노밸리 공장동 A-12',
    propertyType: 'factory',
    thumbnailUrl: '/images/factory1.jpg',
    appraisedValue: 1200000000,
    minimumBidPrice: 600000000,
    bidRatio: 50,
    status: 'resale',
    failedBidCount: 4,
    auctionDate: new Date('2025-12-06'),
    hasSpecialRights: true,
    specialRights: ['유치권'],
    isCleanRights: false,
    area: 2500.0,
    landArea: 3200.0,
    region: { sido: '울산', sigungu: '남구', dong: '삼산동' },
    isFavorite: true,
    createdAt: new Date('2024-08-25'),
    updatedAt: new Date('2024-11-16'),
  },
];

// 대시보드 통계 계산
export function calculateDashboardStats(items: AuctionItem[]): DashboardStats {
  const now = new Date();
  const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  return {
    totalItems: items.length,
    newItems: items.filter(item => item.status === 'new').length,
    upcomingAuctions: items.filter(item => 
      item.auctionDate >= now && item.auctionDate <= sevenDaysLater
    ).length,
    favoriteItems: items.filter(item => item.isFavorite).length,
    cleanRightsItems: items.filter(item => item.isCleanRights).length,
    under70PercentItems: items.filter(item => item.bidRatio <= 70).length,
  };
}

// D-Day 계산
export function calculateDDay(auctionDate: Date): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const auction = new Date(auctionDate);
  auction.setHours(0, 0, 0, 0);
  const diffTime = auction.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// 가격 포맷팅
export function formatPrice(price: number): string {
  if (price >= 100000000) {
    const eok = Math.floor(price / 100000000);
    const man = Math.floor((price % 100000000) / 10000);
    if (man > 0) {
      return `${eok}억 ${man.toLocaleString()}만`;
    }
    return `${eok}억`;
  }
  if (price >= 10000) {
    return `${Math.floor(price / 10000).toLocaleString()}만`;
  }
  return price.toLocaleString();
}

// 면적 포맷팅 (평수 변환)
export function formatArea(sqm: number): string {
  const pyeong = sqm / 3.3058;
  return `${sqm.toFixed(2)}㎡ (${pyeong.toFixed(1)}평)`;
}

