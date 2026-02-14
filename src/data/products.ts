import type { ProductIconKey } from "@/lib/domain-icons";

export type Category =
  | 'Fashion'
  | 'Food & Bev'
  | 'Beauty'
  | 'Home & Living'
  | 'Wellness'
  | 'Accessories'
  | 'Street Food'
  | 'Crafts';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  icon: ProductIconKey;
  salesMonth: number;
  creators: number;
  performance: 'High' | 'Mid' | 'Low';
  inventory: number;
  description: string;
  status: 'Active' | 'Low Stock' | 'Out of Stock';
}

export const categoryColors: Record<Category, string> = {
  'Fashion': '#6366f1',
  'Food & Bev': '#f59e0b',
  'Beauty': '#ec4899',
  'Home & Living': '#10b981',
  'Wellness': '#06b6d4',
  'Accessories': '#8b5cf6',
  'Street Food': '#f97316',
  'Crafts': '#a855f7',
};

export const categoryIcons: Record<Category, ProductIconKey> = {
  'Fashion': 'fashion',
  'Food & Bev': 'food_bev',
  'Beauty': 'beauty',
  'Home & Living': 'home_living',
  'Wellness': 'wellness',
  'Accessories': 'accessories',
  'Street Food': 'street_food',
  'Crafts': 'crafts',
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Printed Cotton Kurti',
    price: 899,
    category: 'Fashion',
    icon: 'fashion',
    salesMonth: 4200,
    creators: 3,
    performance: 'High',
    inventory: 12,
    description: 'Elegant printed cotton kurti perfect for daily wear. Breathable fabric ideal for Indian summers.',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Artisan Coffee Blend',
    price: 450,
    category: 'Food & Bev',
    icon: 'food_bev',
    salesMonth: 3100,
    creators: 2,
    performance: 'High',
    inventory: 48,
    description: 'Premium single-origin coffee beans roasted to perfection. Rich, aromatic, and smooth.',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Natural Lip Butter',
    price: 349,
    category: 'Beauty',
    icon: 'beauty',
    salesMonth: 2800,
    creators: 2,
    performance: 'Mid',
    inventory: 35,
    description: 'Organic lip butter with shea butter and vitamin E. 100% natural ingredients.',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Handwoven Table Runner',
    price: 1200,
    category: 'Home & Living',
    icon: 'home_living',
    salesMonth: 1900,
    creators: 1,
    performance: 'Mid',
    inventory: 8,
    description: 'Traditional handwoven table runner by local artisans. Each piece is unique.',
    status: 'Low Stock',
  },
  {
    id: 5,
    name: 'Ayurvedic Face Oil',
    price: 599,
    category: 'Wellness',
    icon: 'wellness',
    salesMonth: 3600,
    creators: 2,
    performance: 'High',
    inventory: 22,
    description: 'Traditional ayurvedic face oil with 12 herbs. Suitable for all skin types.',
    status: 'Active',
  },
  {
    id: 6,
    name: 'Ethnic Fusion Dress',
    price: 1499,
    category: 'Fashion',
    icon: 'fashion',
    salesMonth: 5400,
    creators: 3,
    performance: 'High',
    inventory: 15,
    description: 'Modern indo-western fusion dress. Perfect for festive occasions.',
    status: 'Active',
  },
  {
    id: 7,
    name: 'Ceramic Mug Set',
    price: 680,
    category: 'Home & Living',
    icon: 'home_living',
    salesMonth: 1400,
    creators: 1,
    performance: 'Low',
    inventory: 24,
    description: 'Handcrafted ceramic mugs with traditional motifs. Set of 4.',
    status: 'Active',
  },
  {
    id: 8,
    name: 'Silk Hair Scrunchie',
    price: 249,
    category: 'Accessories',
    icon: 'accessories',
    salesMonth: 2100,
    creators: 2,
    performance: 'Mid',
    inventory: 65,
    description: 'Pure mulberry silk scrunchies. Gentle on hair, prevents breakage.',
    status: 'Active',
  },
  {
    id: 9,
    name: 'Organic Spice Kit',
    price: 320,
    category: 'Food & Bev',
    icon: 'food_bev',
    salesMonth: 1800,
    creators: 1,
    performance: 'Mid',
    inventory: 42,
    description: 'Curated selection of 6 organic spices from Kerala. Farm fresh.',
    status: 'Active',
  },
  {
    id: 10,
    name: 'Handmade Soy Candle',
    price: 420,
    category: 'Home & Living',
    icon: 'home_living',
    salesMonth: 2200,
    creators: 2,
    performance: 'High',
    inventory: 30,
    description: 'Natural soy wax candle with essential oils. 40+ hours burn time.',
    status: 'Active',
  },
  {
    id: 11,
    name: 'Block Print Journal',
    price: 380,
    category: 'Crafts',
    icon: 'crafts',
    salesMonth: 1600,
    creators: 1,
    performance: 'Mid',
    inventory: 28,
    description: 'Hand block printed journal with recycled paper. 120 pages.',
    status: 'Active',
  },
  {
    id: 12,
    name: 'Masala Trail Mix',
    price: 280,
    category: 'Street Food',
    icon: 'street_food',
    salesMonth: 2400,
    creators: 2,
    performance: 'High',
    inventory: 55,
    description: 'Premium trail mix with Indian spices. Healthy and addictive.',
    status: 'Active',
  },
];
