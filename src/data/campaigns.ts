import type { ProductIconKey } from "@/lib/domain-icons";

export interface Campaign {
  id: number;
  productName: string;
  productIcon: ProductIconKey;
  creatorName: string;
  creatorAvatar: string;
  status: 'Running' | 'Completed' | 'Upcoming';
  sales: number;
  progress: number;
  startDate: string;
  endDate: string;
  brief: string;
  views: number;
  clicks: number;
  inquiries: number;
  conversations: number;
  salesCount: number;
}

export const campaigns: Campaign[] = [
  {
    id: 51,
    productName: 'Printed Cotton Kurti',
    productIcon: 'fashion',
    creatorName: 'Ananya Shah',
    creatorAvatar: 'AS',
    status: 'Running',
    sales: 4200,
    progress: 65,
    startDate: '2025-01-15',
    endDate: '2025-02-15',
    brief: 'Create a 30-second reel showing 3 ways to style our Printed Cotton Kurti for college and casual outings. Showcase the fabric quality and comfort. Brand tone: trendy, relatable, young. Duration: 25-35 seconds.',
    views: 8400,
    clicks: 1200,
    inquiries: 340,
    conversations: 180,
    salesCount: 62,
  },
  {
    id: 50,
    productName: 'Artisan Coffee Blend',
    productIcon: 'food_bev',
    creatorName: 'Aisha Khan',
    creatorAvatar: 'AK',
    status: 'Running',
    sales: 3100,
    progress: 78,
    startDate: '2025-01-10',
    endDate: '2025-02-10',
    brief: 'Create a cozy morning routine reel featuring our Artisan Coffee Blend. Show the packaging, brewing process, and that first sip moment. Brand tone: warm, indie, premium-casual. Duration: 25-35 seconds.',
    views: 12200,
    clicks: 1800,
    inquiries: 420,
    conversations: 210,
    salesCount: 69,
  },
  {
    id: 49,
    productName: 'Natural Lip Butter',
    productIcon: 'beauty',
    creatorName: 'Sneha Mehta',
    creatorAvatar: 'SM',
    status: 'Completed',
    sales: 2800,
    progress: 100,
    startDate: '2024-12-20',
    endDate: '2025-01-20',
    brief: 'Create a GRWM (Get Ready With Me) video featuring our Natural Lip Butter as the hero product. Highlight the natural ingredients and smooth texture. Brand tone: clean beauty, authentic, friendly.',
    views: 6800,
    clicks: 980,
    inquiries: 280,
    conversations: 145,
    salesCount: 48,
  },
  {
    id: 48,
    productName: 'Handwoven Table Runner',
    productIcon: 'home_living',
    creatorName: 'Kavita Sharma',
    creatorAvatar: 'KS',
    status: 'Running',
    sales: 1900,
    progress: 42,
    startDate: '2025-01-18',
    endDate: '2025-02-18',
    brief: 'Create a home styling video showcasing our Handwoven Table Runner in a dining setup. Highlight the artisan craftsmanship and traditional patterns. Brand tone: elegant, homely, sustainable.',
    views: 4200,
    clicks: 620,
    inquiries: 180,
    conversations: 95,
    salesCount: 32,
  },
  {
    id: 47,
    productName: 'Ayurvedic Face Oil',
    productIcon: 'wellness',
    creatorName: 'Divya Nair',
    creatorAvatar: 'DN',
    status: 'Completed',
    sales: 3600,
    progress: 100,
    startDate: '2024-12-15',
    endDate: '2025-01-15',
    brief: 'Create a skincare routine video featuring our Ayurvedic Face Oil. Demonstrate the application method and discuss the 12-herb blend benefits. Brand tone: wellness-focused, trustworthy, traditional.',
    views: 9400,
    clicks: 1400,
    inquiries: 380,
    conversations: 195,
    salesCount: 58,
  },
  {
    id: 46,
    productName: 'Ceramic Mug Set',
    productIcon: 'home_living',
    creatorName: 'Kavita Sharma',
    creatorAvatar: 'KS',
    status: 'Upcoming',
    sales: 0,
    progress: 0,
    startDate: '2025-02-01',
    endDate: '2025-03-01',
    brief: 'Create a cozy tea/coffee moment video featuring our Ceramic Mug Set. Show the handcrafted details and traditional motifs. Perfect for Sunday morning vibes. Brand tone: artisanal, warm, homely.',
    views: 0,
    clicks: 0,
    inquiries: 0,
    conversations: 0,
    salesCount: 0,
  },
  {
    id: 45,
    productName: 'Organic Spice Kit',
    productIcon: 'food_bev',
    creatorName: 'Meera Joshi',
    creatorAvatar: 'MJ',
    status: 'Running',
    sales: 1200,
    progress: 55,
    startDate: '2025-01-20',
    endDate: '2025-02-20',
    brief: 'Create a cooking video using spices from our Organic Spice Kit. Make a traditional Kerala dish and highlight the freshness and aroma. Brand tone: authentic, home-cooking, farm-fresh.',
    views: 5600,
    clicks: 820,
    inquiries: 220,
    conversations: 115,
    salesCount: 38,
  },
];

export const statusColors: Record<Campaign['status'], string> = {
  'Running': '#6366f1',
  'Completed': '#10b981',
  'Upcoming': '#f59e0b',
};
