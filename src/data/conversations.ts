import type { ProductIconKey } from "@/lib/domain-icons";

export interface Message {
  id: number;
  sender: 'customer' | 'ai';
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: number;
  customerName: string;
  customerAvatar: string;
  product: string;
  productIcon: ProductIconKey;
  platform: 'whatsapp' | 'instagram';
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  aiHandled: boolean;
  messages: Message[];
  aiConfidence: number;
  customerType: 'new' | 'returning';
  inventory: { total: number; sizeM?: number };
}

export const conversations: Conversation[] = [
  {
    id: 1,
    customerName: 'Rahul M.',
    customerAvatar: 'RM',
    product: 'Printed Cotton Kurti',
    productIcon: 'fashion',
    platform: 'whatsapp',
    lastMessage: 'Size M available hai?',
    timestamp: '2 min ago',
    unread: true,
    aiHandled: true,
    aiConfidence: 94,
    customerType: 'new',
    inventory: { total: 12, sizeM: 4 },
    messages: [
      { id: 1, sender: 'customer', text: 'Hi, Printed Kurti dekha Instagram pe ', timestamp: '10:42 AM' },
      { id: 2, sender: 'ai', text: 'Hi Rahul! Bahut shukriya  Kaun sa kurti dekha aapne? Hamari Printed Cotton Kurti ₹899 mein available hai. Kaunsa size chahiye aapko?', timestamp: '10:42 AM' },
      { id: 3, sender: 'customer', text: 'Size M available hai?', timestamp: '10:44 AM' },
      { id: 4, sender: 'ai', text: 'Bilkul! Size M abhi available hai  Mumbai mein 2-3 din mein delivery kar denge. COD bhi available hai. Shall I book it for you?', timestamp: '10:44 AM' },
      { id: 5, sender: 'customer', text: 'Haan, COD hai?', timestamp: '10:45 AM' },
      { id: 6, sender: 'ai', text: 'Haan bilkul! COD available hai Mumbai mein  Delivery charge sirf ₹60. Aapka delivery address confirm kar sakte hain? And I\'ll reserve the Size M for you right away!', timestamp: '10:45 AM' },
    ],
  },
  {
    id: 2,
    customerName: 'Sunita K.',
    customerAvatar: 'SK',
    product: 'Artisan Coffee Blend',
    productIcon: 'food_bev',
    platform: 'instagram',
    lastMessage: 'Organic hai kya?',
    timestamp: '15 min ago',
    unread: false,
    aiHandled: true,
    aiConfidence: 91,
    customerType: 'new',
    inventory: { total: 48 },
    messages: [
      { id: 1, sender: 'customer', text: 'Hi! Aapka coffee blend kaisa hai?', timestamp: '10:28 AM' },
      { id: 2, sender: 'ai', text: 'Hello Sunita! Hamara Artisan Coffee Blend premium single-origin beans se bana hai. Rich aur aromatic taste hai. ₹450 mein 250gm pack available hai ', timestamp: '10:28 AM' },
      { id: 3, sender: 'customer', text: 'Organic hai kya?', timestamp: '10:30 AM' },
      { id: 4, sender: 'ai', text: 'Haan, hamara coffee 100% organic certified hai  No chemicals, all natural ingredients. Aap confidently use kar sakte hai! Would you like to try our sampler pack first?', timestamp: '10:30 AM' },
    ],
  },
  {
    id: 3,
    customerName: 'Deepak R.',
    customerAvatar: 'DR',
    product: 'Handmade Soy Candle',
    productIcon: 'home_living',
    platform: 'whatsapp',
    lastMessage: 'Delivery time Mumbai mein?',
    timestamp: '32 min ago',
    unread: true,
    aiHandled: true,
    aiConfidence: 88,
    customerType: 'returning',
    inventory: { total: 30 },
    messages: [
      { id: 1, sender: 'customer', text: 'Soy candle ka scent kaisa hai?', timestamp: '10:12 AM' },
      { id: 2, sender: 'ai', text: 'Hi Deepak! Welcome back  Hamari Handmade Soy Candle mein natural essential oils use hote hain. Lavender aur vanilla options available hain. 40+ hours burn time hai!', timestamp: '10:12 AM' },
      { id: 3, sender: 'customer', text: 'Delivery time Mumbai mein?', timestamp: '10:14 AM' },
      { id: 4, sender: 'ai', text: 'Mumbai mein 2-3 business days mein pahunch jaayega! Express delivery bhi available hai agar urgent ho — sirf ₹40 extra. Kaunsa scent pasand aayega aapko?', timestamp: '10:14 AM' },
    ],
  },
  {
    id: 4,
    customerName: 'Meera S.',
    customerAvatar: 'MS',
    product: 'Natural Lip Butter',
    productIcon: 'beauty',
    platform: 'instagram',
    lastMessage: 'Natural ingredients hai?',
    timestamp: '1 hour ago',
    unread: false,
    aiHandled: true,
    aiConfidence: 96,
    customerType: 'new',
    inventory: { total: 35 },
    messages: [
      { id: 1, sender: 'customer', text: 'Lip butter ke ingredients kya hai?', timestamp: '9:45 AM' },
      { id: 2, sender: 'ai', text: 'Hi Meera! Hamara Natural Lip Butter mein shea butter, coconut oil, vitamin E, aur beeswax hai. 100% natural, no chemicals! ₹349 only ', timestamp: '9:45 AM' },
      { id: 3, sender: 'customer', text: 'Natural ingredients hai?', timestamp: '9:47 AM' },
      { id: 4, sender: 'ai', text: 'Haan, 100% natural hai! No parabens, no sulfates, no artificial colors. Safe for everyday use. Sensitive lips ke liye bhi perfect hai ', timestamp: '9:47 AM' },
    ],
  },
  {
    id: 5,
    customerName: 'Aisha T.',
    customerAvatar: 'AT',
    product: 'Organic Spice Kit',
    productIcon: 'food_bev',
    platform: 'whatsapp',
    lastMessage: 'Bulk order discount milega?',
    timestamp: '1.5 hours ago',
    unread: true,
    aiHandled: true,
    aiConfidence: 72,
    customerType: 'new',
    inventory: { total: 42 },
    messages: [
      { id: 1, sender: 'customer', text: 'Spice kit mein kya kya hai?', timestamp: '9:15 AM' },
      { id: 2, sender: 'ai', text: 'Hi Aisha! Hamara Organic Spice Kit mein 6 premium spices hain from Kerala - turmeric, cardamom, black pepper, cinnamon, cloves, aur star anise. Farm fresh! ₹320 only', timestamp: '9:15 AM' },
      { id: 3, sender: 'customer', text: 'Bulk order discount milega?', timestamp: '9:18 AM' },
      { id: 4, sender: 'ai', text: 'Bulk orders ke liye definitely special pricing available hai! Kitne quantity mein interested hain aap? 10+ orders pe 15% discount de sakte hain ', timestamp: '9:18 AM' },
    ],
  },
  {
    id: 6,
    customerName: 'Priya D.',
    customerAvatar: 'PD',
    product: 'Ayurvedic Face Oil',
    productIcon: 'wellness',
    platform: 'instagram',
    lastMessage: 'Sensitive skin ke liye sahi hai?',
    timestamp: '2 hours ago',
    unread: false,
    aiHandled: true,
    aiConfidence: 89,
    customerType: 'returning',
    inventory: { total: 22 },
    messages: [
      { id: 1, sender: 'customer', text: 'Face oil oily skin pe use kar sakte hai?', timestamp: '8:42 AM' },
      { id: 2, sender: 'ai', text: 'Hi Priya! Haan, hamara Ayurvedic Face Oil sabhi skin types ke liye suitable hai. Oily skin pe bhi balance karta hai without clogging pores. 12 herbs ka special blend hai!', timestamp: '8:42 AM' },
      { id: 3, sender: 'customer', text: 'Sensitive skin ke liye sahi hai?', timestamp: '8:45 AM' },
      { id: 4, sender: 'ai', text: 'Bilkul safe hai sensitive skin ke liye! Patch test recommend karte hain pehle. Hamari ingredients list mein no harsh chemicals hain. Pure ayurvedic formulation hai ', timestamp: '8:45 AM' },
    ],
  },
  {
    id: 7,
    customerName: 'Vikram N.',
    customerAvatar: 'VN',
    product: 'Ceramic Mug Set',
    productIcon: 'home_living',
    platform: 'whatsapp',
    lastMessage: 'Gift wrap available?',
    timestamp: '3 hours ago',
    unread: false,
    aiHandled: true,
    aiConfidence: 92,
    customerType: 'new',
    inventory: { total: 24 },
    messages: [
      { id: 1, sender: 'customer', text: 'Ceramic mugs microwave safe hai?', timestamp: '7:55 AM' },
      { id: 2, sender: 'ai', text: 'Hi Vikram! Haan, hamari Ceramic Mugs microwave safe hain  Set of 4 mugs ₹680 mein. Traditional motifs ke saath handcrafted hain.', timestamp: '7:55 AM' },
      { id: 3, sender: 'customer', text: 'Gift wrap available?', timestamp: '7:58 AM' },
      { id: 4, sender: 'ai', text: 'Haan! Free gift wrapping available hai. Kisi special occasion ke liye hai?  We make it extra special! Premium gift box mein pack karke bhejte hain.', timestamp: '7:58 AM' },
    ],
  },
  {
    id: 8,
    customerName: 'Neha R.',
    customerAvatar: 'NR',
    product: 'Handwoven Table Runner',
    productIcon: 'home_living',
    platform: 'instagram',
    lastMessage: 'Color options kya hai?',
    timestamp: '4 hours ago',
    unread: false,
    aiHandled: true,
    aiConfidence: 85,
    customerType: 'new',
    inventory: { total: 8 },
    messages: [
      { id: 1, sender: 'customer', text: 'Table runner kitne size mein aata hai?', timestamp: '6:42 AM' },
      { id: 2, sender: 'ai', text: 'Hi Neha! Hamara Handwoven Table Runner 72 inches x 14 inches size mein available hai. Perfect for 6-seater dining table. ₹1,200 mein handcrafted by local artisans!', timestamp: '6:42 AM' },
      { id: 3, sender: 'customer', text: 'Color options kya hai?', timestamp: '6:45 AM' },
      { id: 4, sender: 'ai', text: 'Abhi hamari pass 3 colors available hain - Indigo Blue, Earthy Rust, aur Natural Beige. Sab mein traditional block print patterns hain. Which one matches your dining area? ', timestamp: '6:45 AM' },
    ],
  },
];

export const aiResponses: Record<string, string> = {
  'size available hai?': 'Bilkul! Hamare paas S, M, L, XL available hai. Kaunsa size chahiye? Main reserve kar deta hoon aapke liye.',
  'cod hai?': 'Haan! COD Mumbai mein available hai. Delivery charge sirf ₹60. Very convenient hai na?',
  'delivery time?': 'Mumbai mein 2-3 business days mein pahunch jaayega! Express delivery bhi available hai agar urgent ho — sirf ₹40 extra.',
  'discount milega?': 'Aaj ke liye special — 2 items lenge toh 10% discount de dunga main! Bahut accha deal hai.',
  'fabric kya hai?': 'Yeh pure Cotton hai — very comfortable, especially Mumbai ke weather mein. Breathable aur easy to maintain hai.',
  'gift wrap hai?': 'Haan! Free gift wrapping available hai. Kisi special occasion ke liye hai? We make it extra special!',
  'organic hai?': 'Haan, hamara product 100% organic certified hai. No chemicals, all natural ingredients. Aap confidently use kar sakte hai!',
  'return policy?': 'Hamare paas 7-day easy return policy hai. Agar product pasand nahi aaya toh full refund milega, no questions asked!',
  'payment options?': 'Hum UPI, Credit/Debit Card, Net Banking, aur COD accept karte hain. Jo bhi convenient ho aapke liye!',
  'stock mein hai?': 'Haan, abhi stock mein available hai! Limited pieces hain though, jaldi order kar lijiye before it sells out!',
};

export const avatarColors: Record<string, string> = {
  'RM': '#6366f1',
  'SK': '#ec4899',
  'DR': '#10b981',
  'MS': '#f59e0b',
  'AT': '#8b5cf6',
  'PD': '#06b6d4',
  'VN': '#f97316',
  'NR': '#a855f7',
};
