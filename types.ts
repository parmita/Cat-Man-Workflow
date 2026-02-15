
export type UserRole = 'Category Manager' | 'IT Admin' | 'Store Manager' | 'Supply Chain Analyst';
export type ChannelType = 'Omni' | 'Online' | 'Store';

export interface LocationCluster {
  id: string;
  name: string;
  type: 'Digital' | 'Regional' | 'Tier';
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subCategory: string;
  price: number;
  cost: number;
  color: string;
  fabric: string;
  status: 'Draft' | 'Approved' | 'In-Production' | 'Active';
  image: string;
  forecastedDemand: number;
  actualSales?: number;
  inventory: number;
  margin: number;
  sellThrough: number;
  returnRate: number;
  turnoverRate: number;
  trendScore: number;
  customerRating: number;
  isPlanned?: boolean;
  plannedUnits?: number;
  plannedClusters?: string[];
  sizeDistribution?: Record<string, number>;
}

export interface KPI {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface Season {
  id: string;
  name: string;
  year: number;
  budget: number;
  spent: number;
}

export type ViewType = 'dashboard' | 'planner' | 'review' | 'agent-planning' | 'forecasting' | 'chat' | 'post-review' | 'login';

export interface MerchandisingRecommendation {
  action: 'Add' | 'Keep' | 'Exit';
  item: string;
  rationale: string;
  priority: 'High' | 'Medium' | 'Low';
  type: 'Style' | 'Brand' | 'Category';
}

export interface MerchandisingStrategyResponse {
  strategicPivot: {
    from: string;
    to: string;
    rationale: string;
    marketSignal: string;
  };
  attribution: {
    styles: string[];
    colors: string[];
    positioning: string;
    growthAttributes: { label: string; score: number; trend: 'rising' | 'declining' }[];
  };
  targetPersona: {
    name: string;
    description: string;
    keyDrivers: string[];
    visualAesthetic: string;
  };
  marketAnalysis: {
    competitorVulnerability: { name: string; weakness: string; strategicStrikePoint: string }[];
    trendSignals: string[];
    differentiationPoints: string[];
  };
  rangePlanning: {
    breadthVsDepth: {
      strategy: string;
      breadthRatio: number;
      depthRatio: number;
    };
    sizeCurve: {
      label: string;
      data: { size: string; percentage: number }[];
    };
    keyBrands: { name: string; role: 'Growth' | 'Core' | 'Niche'; reason: string }[];
  };
  priceArchitecture: {
    entry: number;
    mid: number;
    premium: number;
    promoSensitivity: 'High' | 'Medium' | 'Low';
    sensitivityRationale: string;
  };
  recommendations: MerchandisingRecommendation[];
  actionPlan: {
    steps: string[];
    dataToConfirm: string[];
  };
  groundingSources?: { title: string; uri: string }[];
}
