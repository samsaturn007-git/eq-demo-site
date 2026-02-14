import type { PredictionIconKey } from '@/lib/domain-icons';

export const revenueData = [
  { day: '1', revenue: 2800 },
  { day: '2', revenue: 3200 },
  { day: '3', revenue: 2900 },
  { day: '4', revenue: 4100 },
  { day: '5', revenue: 3800 },
  { day: '6', revenue: 5200 },
  { day: '7', revenue: 6100 },
  { day: '8', revenue: 4800 },
  { day: '9', revenue: 4200 },
  { day: '10', revenue: 3900 },
  { day: '11', revenue: 4500 },
  { day: '12', revenue: 5100 },
  { day: '13', revenue: 5800 },
  { day: '14', revenue: 6400 },
  { day: '15', revenue: 5200 },
  { day: '16', revenue: 4800 },
  { day: '17', revenue: 4100 },
  { day: '18', revenue: 3800 },
  { day: '19', revenue: 4200 },
  { day: '20', revenue: 4900 },
  { day: '21', revenue: 5600 },
  { day: '22', revenue: 6200 },
  { day: '23', revenue: 5400 },
  { day: '24', revenue: 4800 },
  { day: '25', revenue: 5100 },
  { day: '26', revenue: 5800 },
  { day: '27', revenue: 6500 },
  { day: '28', revenue: 7200 },
  { day: '29', revenue: 6100 },
  { day: '30', revenue: 5400 },
];

export const salesByCategory = [
  { name: 'Fashion', value: 32, color: '#6366f1' },
  { name: 'Food & Bev', value: 22, color: '#f59e0b' },
  { name: 'Beauty', value: 18, color: '#ec4899' },
  { name: 'Home & Living', value: 14, color: '#10b981' },
  { name: 'Wellness', value: 8, color: '#06b6d4' },
  { name: 'Accessories', value: 6, color: '#8b5cf6' },
];

export const creatorPerformance = [
  { name: 'Ananya Shah', revenue: 42100, sales: 47, color: '#6366f1' },
  { name: 'Aisha Khan', revenue: 28400, sales: 32, color: '#10b981' },
  { name: 'Kavita Sharma', revenue: 24800, sales: 28, color: '#8b5cf6' },
  { name: 'Meera Joshi', revenue: 22100, sales: 25, color: '#f59e0b' },
  { name: 'Sneha Mehta', revenue: 18600, sales: 21, color: '#ec4899' },
  { name: 'Divya Nair', revenue: 12400, sales: 14, color: '#06b6d4' },
];

export const trafficSources = [
  { name: 'Creator Content', value: 65, color: '#6366f1' },
  { name: 'Direct', value: 20, color: '#64748b' },
  { name: 'Referral', value: 10, color: '#10b981' },
  { name: 'Ads', value: 5, color: '#f59e0b' },
];

export const salesFunnel = [
  { stage: 'Content Views', value: 12400, percentage: 100 },
  { stage: 'Profile Visits', value: 3200, percentage: 25.8 },
  { stage: 'Inquiries', value: 890, percentage: 7.2 },
  { stage: 'Conversations', value: 456, percentage: 3.7 },
  { stage: 'Sales', value: 173, percentage: 1.4 },
];

export interface AIPrediction {
  icon: PredictionIconKey;
  title: string;
  description: string;
  category: string;
  confidence: number;
}

export const aiPredictions: AIPrediction[] = [
  {
    icon: 'demand_surge',
    title: 'Demand Surge Predicted',
    description: 'Ethnic wear demand predicted to rise 35% next week (festive season signals detected)',
    category: 'Fashion',
    confidence: 89,
  },
  {
    icon: 'product_trend',
    title: 'Trending Product Alert',
    description: 'Coffee products trending among 25-34 age group — high purchase intent on Instagram',
    category: 'Food & Bev',
    confidence: 84,
  },
  {
    icon: 'price_optimization',
    title: 'Price Optimization',
    description: 'Price point ₹400-₹900 showing highest conversion across all categories this month',
    category: 'Insight',
    confidence: 92,
  },
];

export const creatorEarnings = [
  { month: 'Aug', earnings: 18500 },
  { month: 'Sep', earnings: 22400 },
  { month: 'Oct', earnings: 28100 },
  { month: 'Nov', earnings: 31200 },
  { month: 'Dec', earnings: 35800 },
  { month: 'Jan', earnings: 28400 },
];

export const weeklyStats = {
  totalRevenue: 124500,
  revenueTrend: 23,
  totalSales: 173,
  salesTrend: 18,
  conversionRate: 3.8,
  conversionTrend: 0.9,
  avgOrderValue: 719,
  aovTrend: 5,
};

// =============================================
// PREDICTIVE ANALYTICS & FORECASTING DATA
// =============================================

export const revenueForecasts = [
  { month: 'Mar', conservative: 920000, expected: 1020000, optimistic: 1180000 },
  { month: 'Apr', conservative: 820000, expected: 980000, optimistic: 1110000 },
  { month: 'May', conservative: 880000, expected: 1060000, optimistic: 1200000 },
  { month: 'Jun', conservative: 940000, expected: 1140000, optimistic: 1310000 },
];

export const inventoryForecast = [
  { product: 'Ethnic Fusion Dress', currentStock: 15, dailySales: 4.2, daysLeft: 3.6, reorderPoint: 25, status: 'critical' as const },
  { product: 'Printed Cotton Kurti', currentStock: 12, dailySales: 3.8, daysLeft: 3.2, reorderPoint: 20, status: 'critical' as const },
  { product: 'Ayurvedic Face Oil', currentStock: 22, dailySales: 2.4, daysLeft: 9, reorderPoint: 12, status: 'warning' as const },
  { product: 'Artisan Coffee Blend', currentStock: 48, dailySales: 2.8, daysLeft: 17, reorderPoint: 15, status: 'ok' as const },
  { product: 'Masala Trail Mix', currentStock: 55, dailySales: 2.1, daysLeft: 26, reorderPoint: 10, status: 'ok' as const },
  { product: 'Handmade Soy Candle', currentStock: 30, dailySales: 1.8, daysLeft: 17, reorderPoint: 10, status: 'ok' as const },
];

export const seasonalTrends = [
  { season: 'Summer (Apr-Jun)', impact: '+22%', categories: ['Fashion', 'Beauty'] },
  { season: 'Monsoon (Jul-Sep)', impact: '-8%', categories: ['Home & Living'] },
  { season: 'Festive (Oct-Nov)', impact: '+45%', categories: ['Fashion', 'Home & Living', 'Food & Bev'] },
  { season: 'Winter (Dec-Feb)', impact: '+15%', categories: ['Wellness', 'Food & Bev'] },
];

// =============================================
// FINANCIAL INTELLIGENCE DATA
// =============================================

export const monthlyPnL = [
  { month: 'Sep', revenue: 482000, expenses: 337400, profit: 144600, margin: 30.0 },
  { month: 'Oct', revenue: 564000, expenses: 378200, profit: 185800, margin: 32.9 },
  { month: 'Nov', revenue: 612000, expenses: 397800, profit: 214200, margin: 35.0 },
  { month: 'Dec', revenue: 728000, expenses: 462200, profit: 265800, margin: 36.5 },
  { month: 'Jan', revenue: 684000, expenses: 438600, profit: 245400, margin: 35.9 },
  { month: 'Feb', revenue: 852000, expenses: 580680, profit: 271320, margin: 31.8 },
];

export const expenseBreakdown = [
  { category: 'Cost of Goods', amount: 298200, percentage: 35, color: '#6366f1' },
  { category: 'Creator Fees', amount: 110760, percentage: 13, color: '#ec4899' },
  { category: 'Advertising', amount: 78000, percentage: 9.2, color: '#f59e0b' },
  { category: 'Shipping', amount: 51120, percentage: 6, color: '#10b981' },
  { category: 'Platform Fees', amount: 17040, percentage: 2, color: '#06b6d4' },
  { category: 'Returns', amount: 25560, percentage: 3, color: '#8b5cf6' },
];

export const productMargins = [
  { product: 'Ethnic Fusion Dress', revenue: 324000, cogs: 97200, margin: 70, status: 'star' as const },
  { product: 'Artisan Coffee Blend', revenue: 168000, cogs: 67200, margin: 60, status: 'strong' as const },
  { product: 'Ayurvedic Face Oil', revenue: 112000, cogs: 39200, margin: 65, status: 'strong' as const },
  { product: 'Handmade Soy Candle', revenue: 96000, cogs: 38400, margin: 60, status: 'healthy' as const },
  { product: 'Printed Cotton Kurti', revenue: 78000, cogs: 35100, margin: 55, status: 'ok' as const },
  { product: 'Ceramic Mug Set', revenue: 42000, cogs: 21000, margin: 50, status: 'watch' as const },
];

// =============================================
// CUSTOMER INTELLIGENCE DATA
// =============================================

export const customerSegments = [
  { segment: 'VIP', count: 48, percentage: 8, revenueShare: 42, avgLTV: 8200, repeatRate: 68, color: '#6366f1' },
  { segment: 'Regular', count: 156, percentage: 25, revenueShare: 35, avgLTV: 3100, repeatRate: 42, color: '#10b981' },
  { segment: 'Occasional', count: 204, percentage: 33, revenueShare: 16, avgLTV: 1800, repeatRate: 22, color: '#f59e0b' },
  { segment: 'One-time', count: 204, percentage: 33, revenueShare: 7, avgLTV: 1200, repeatRate: 12, color: '#94a3b8' },
];

export const churnRisk = [
  { customer: 'Kavita M.', daysSilent: 40, ltv: 12400, risk: 89, segment: 'VIP' },
  { customer: 'Sunita K.', daysSilent: 48, ltv: 3400, risk: 85, segment: 'Regular' },
  { customer: 'Amit S.', daysSilent: 33, ltv: 5600, risk: 72, segment: 'Regular' },
  { customer: 'Vikram N.', daysSilent: 21, ltv: 3200, risk: 55, segment: 'Regular' },
  { customer: 'Meera K.', daysSilent: 15, ltv: 3800, risk: 42, segment: 'Regular' },
];

// =============================================
// MULTI-PLATFORM INTELLIGENCE DATA
// =============================================

export const platformPerformance = [
  { platform: 'Instagram', revenue: 426000, spend: 52000, roi: 8.2, conversion: 2.8, aov: 1420, growth: 32, color: '#E1306C' },
  { platform: 'WhatsApp', revenue: 213000, spend: 8000, roi: 26.6, conversion: 14, aov: 1380, growth: 45, color: '#25D366' },
  { platform: 'Direct Website', revenue: 128000, spend: 12000, roi: 10.7, conversion: 3.2, aov: 1520, growth: 12, color: '#6366f1' },
  { platform: 'Creator Links', revenue: 85000, spend: 28000, roi: 3.0, conversion: 1.8, aov: 1180, growth: 67, color: '#f59e0b' },
];

// =============================================
// SENTIMENT & CONVERSATION ANALYTICS DATA
// =============================================

export const sentimentData = [
  { category: 'Very Positive', count: 124, percentage: 38, color: '#10b981' },
  { category: 'Positive', count: 178, percentage: 54, color: '#6ee7b7' },
  { category: 'Neutral', count: 18, percentage: 5, color: '#94a3b8' },
  { category: 'Negative', count: 8, percentage: 2, color: '#f59e0b' },
  { category: 'Very Negative', count: 2, percentage: 1, color: '#ef4444' },
];

export const salesByCity = [
  { city: 'Mumbai', revenue: 238560, orders: 172, growth: 28, topProduct: 'Ethnic Fusion Dress' },
  { city: 'Delhi NCR', revenue: 187440, orders: 135, growth: 22, topProduct: 'Printed Cotton Kurti' },
  { city: 'Bangalore', revenue: 153360, orders: 110, growth: 35, topProduct: 'Artisan Coffee Blend' },
  { city: 'Pune', revenue: 102240, orders: 73, growth: 18, topProduct: 'Ayurvedic Face Oil' },
  { city: 'Hyderabad', revenue: 68160, orders: 49, growth: 42, topProduct: 'Handmade Soy Candle' },
  { city: 'Chennai', revenue: 42600, orders: 31, growth: 15, topProduct: 'Organic Spice Kit' },
  { city: 'Kolkata', revenue: 34080, orders: 24, growth: 8, topProduct: 'Silk Hair Scrunchie' },
  { city: 'Jaipur', revenue: 25560, orders: 18, growth: 55, topProduct: 'Handwoven Table Runner' },
];
