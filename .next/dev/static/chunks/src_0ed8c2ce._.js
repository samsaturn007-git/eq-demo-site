(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/products.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categoryColors",
    ()=>categoryColors,
    "categoryIcons",
    ()=>categoryIcons,
    "products",
    ()=>products
]);
const categoryColors = {
    'Fashion': '#6366f1',
    'Food & Bev': '#f59e0b',
    'Beauty': '#ec4899',
    'Home & Living': '#10b981',
    'Wellness': '#06b6d4',
    'Accessories': '#8b5cf6',
    'Street Food': '#f97316',
    'Crafts': '#a855f7'
};
const categoryIcons = {
    'Fashion': '👗',
    'Food & Bev': '☕',
    'Beauty': '✨',
    'Home & Living': '🏠',
    'Wellness': '🧘',
    'Accessories': '👜',
    'Street Food': '🌮',
    'Crafts': '🎨'
};
const products = [
    {
        id: 1,
        name: 'Printed Cotton Kurti',
        price: 899,
        category: 'Fashion',
        icon: '👗',
        salesMonth: 4200,
        creators: 3,
        performance: 'High',
        inventory: 12,
        description: 'Elegant printed cotton kurti perfect for daily wear. Breathable fabric ideal for Indian summers.',
        status: 'Active'
    },
    {
        id: 2,
        name: 'Artisan Coffee Blend',
        price: 450,
        category: 'Food & Bev',
        icon: '☕',
        salesMonth: 3100,
        creators: 2,
        performance: 'High',
        inventory: 48,
        description: 'Premium single-origin coffee beans roasted to perfection. Rich, aromatic, and smooth.',
        status: 'Active'
    },
    {
        id: 3,
        name: 'Natural Lip Butter',
        price: 349,
        category: 'Beauty',
        icon: '✨',
        salesMonth: 2800,
        creators: 2,
        performance: 'Mid',
        inventory: 35,
        description: 'Organic lip butter with shea butter and vitamin E. 100% natural ingredients.',
        status: 'Active'
    },
    {
        id: 4,
        name: 'Handwoven Table Runner',
        price: 1200,
        category: 'Home & Living',
        icon: '🏠',
        salesMonth: 1900,
        creators: 1,
        performance: 'Mid',
        inventory: 8,
        description: 'Traditional handwoven table runner by local artisans. Each piece is unique.',
        status: 'Low Stock'
    },
    {
        id: 5,
        name: 'Ayurvedic Face Oil',
        price: 599,
        category: 'Wellness',
        icon: '🧘',
        salesMonth: 3600,
        creators: 2,
        performance: 'High',
        inventory: 22,
        description: 'Traditional ayurvedic face oil with 12 herbs. Suitable for all skin types.',
        status: 'Active'
    },
    {
        id: 6,
        name: 'Ethnic Fusion Dress',
        price: 1499,
        category: 'Fashion',
        icon: '👗',
        salesMonth: 5400,
        creators: 3,
        performance: 'High',
        inventory: 15,
        description: 'Modern indo-western fusion dress. Perfect for festive occasions.',
        status: 'Active'
    },
    {
        id: 7,
        name: 'Ceramic Mug Set',
        price: 680,
        category: 'Home & Living',
        icon: '🏠',
        salesMonth: 1400,
        creators: 1,
        performance: 'Low',
        inventory: 24,
        description: 'Handcrafted ceramic mugs with traditional motifs. Set of 4.',
        status: 'Active'
    },
    {
        id: 8,
        name: 'Silk Hair Scrunchie',
        price: 249,
        category: 'Accessories',
        icon: '👜',
        salesMonth: 2100,
        creators: 2,
        performance: 'Mid',
        inventory: 65,
        description: 'Pure mulberry silk scrunchies. Gentle on hair, prevents breakage.',
        status: 'Active'
    },
    {
        id: 9,
        name: 'Organic Spice Kit',
        price: 320,
        category: 'Food & Bev',
        icon: '☕',
        salesMonth: 1800,
        creators: 1,
        performance: 'Mid',
        inventory: 42,
        description: 'Curated selection of 6 organic spices from Kerala. Farm fresh.',
        status: 'Active'
    },
    {
        id: 10,
        name: 'Handmade Soy Candle',
        price: 420,
        category: 'Home & Living',
        icon: '🏠',
        salesMonth: 2200,
        creators: 2,
        performance: 'High',
        inventory: 30,
        description: 'Natural soy wax candle with essential oils. 40+ hours burn time.',
        status: 'Active'
    },
    {
        id: 11,
        name: 'Block Print Journal',
        price: 380,
        category: 'Crafts',
        icon: '🎨',
        salesMonth: 1600,
        creators: 1,
        performance: 'Mid',
        inventory: 28,
        description: 'Hand block printed journal with recycled paper. 120 pages.',
        status: 'Active'
    },
    {
        id: 12,
        name: 'Masala Trail Mix',
        price: 280,
        category: 'Street Food',
        icon: '🌮',
        salesMonth: 2400,
        creators: 2,
        performance: 'High',
        inventory: 55,
        description: 'Premium trail mix with Indian spices. Healthy and addictive.',
        status: 'Active'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/creators.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "avatarColors",
    ()=>avatarColors,
    "creators",
    ()=>creators
]);
const creators = [
    {
        id: 1,
        name: 'Ananya Shah',
        handle: '@ananya_styles',
        avatar: 'AS',
        followers: '12.4K',
        followersNum: 12400,
        engagement: 6.8,
        matchScore: 94,
        styles: [
            'Outfit Reels',
            'Styling'
        ],
        matchedProducts: [
            'Printed Cotton Kurti',
            'Silk Hair Scrunchie'
        ],
        predictedConversion: 4.2,
        status: 'active',
        creatorScore: 91,
        totalEarnings: 42100,
        salesDriven: 47,
        audienceAge: [
            {
                name: '18-24',
                value: 35
            },
            {
                name: '25-34',
                value: 42
            },
            {
                name: '35-44',
                value: 18
            },
            {
                name: '45+',
                value: 5
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 58
            },
            {
                name: 'Pune',
                value: 18
            },
            {
                name: 'Delhi',
                value: 12
            },
            {
                name: 'Others',
                value: 12
            }
        ]
    },
    {
        id: 2,
        name: 'Priya Patel',
        handle: '@priya_hauls',
        avatar: 'PP',
        followers: '8.1K',
        followersNum: 8100,
        engagement: 7.2,
        matchScore: 91,
        styles: [
            'Hauls',
            'Reviews'
        ],
        matchedProducts: [
            'Printed Cotton Kurti',
            'Natural Lip Butter'
        ],
        predictedConversion: 3.8,
        status: 'pending',
        creatorScore: 87,
        totalEarnings: 28400,
        salesDriven: 32,
        audienceAge: [
            {
                name: '18-24',
                value: 45
            },
            {
                name: '25-34',
                value: 38
            },
            {
                name: '35-44',
                value: 12
            },
            {
                name: '45+',
                value: 5
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 42
            },
            {
                name: 'Pune',
                value: 22
            },
            {
                name: 'Delhi',
                value: 18
            },
            {
                name: 'Others',
                value: 18
            }
        ]
    },
    {
        id: 3,
        name: 'Sneha Mehta',
        handle: '@sneha_beauty',
        avatar: 'SM',
        followers: '3.8K',
        followersNum: 3800,
        engagement: 9.1,
        matchScore: 88,
        styles: [
            'GRWM',
            'Lifestyle'
        ],
        matchedProducts: [
            'Natural Lip Butter',
            'Ayurvedic Face Oil'
        ],
        predictedConversion: 5.1,
        status: 'active',
        creatorScore: 84,
        totalEarnings: 18600,
        salesDriven: 21,
        audienceAge: [
            {
                name: '18-24',
                value: 52
            },
            {
                name: '25-34',
                value: 32
            },
            {
                name: '35-44',
                value: 12
            },
            {
                name: '45+',
                value: 4
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 65
            },
            {
                name: 'Pune',
                value: 15
            },
            {
                name: 'Delhi',
                value: 10
            },
            {
                name: 'Others',
                value: 10
            }
        ]
    },
    {
        id: 4,
        name: 'Aisha Khan',
        handle: '@aisha_eats',
        avatar: 'AK',
        followers: '18.7K',
        followersNum: 18700,
        engagement: 4.5,
        matchScore: 85,
        styles: [
            'Recipe Reels',
            'Food Tours'
        ],
        matchedProducts: [
            'Artisan Coffee Blend',
            'Organic Spice Kit'
        ],
        predictedConversion: 3.2,
        status: 'active',
        creatorScore: 89,
        totalEarnings: 35200,
        salesDriven: 39,
        audienceAge: [
            {
                name: '18-24',
                value: 28
            },
            {
                name: '25-34',
                value: 45
            },
            {
                name: '35-44',
                value: 20
            },
            {
                name: '45+',
                value: 7
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 48
            },
            {
                name: 'Pune',
                value: 20
            },
            {
                name: 'Delhi',
                value: 22
            },
            {
                name: 'Others',
                value: 10
            }
        ]
    },
    {
        id: 5,
        name: 'Kavita Sharma',
        handle: '@kavita_home',
        avatar: 'KS',
        followers: '5.2K',
        followersNum: 5200,
        engagement: 8.3,
        matchScore: 92,
        styles: [
            'Home Decor',
            'DIY'
        ],
        matchedProducts: [
            'Handwoven Table Runner',
            'Handmade Soy Candle',
            'Ceramic Mug Set'
        ],
        predictedConversion: 4.8,
        status: 'pending',
        creatorScore: 86,
        totalEarnings: 24800,
        salesDriven: 28,
        audienceAge: [
            {
                name: '18-24',
                value: 18
            },
            {
                name: '25-34',
                value: 48
            },
            {
                name: '35-44',
                value: 28
            },
            {
                name: '45+',
                value: 6
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 52
            },
            {
                name: 'Pune',
                value: 25
            },
            {
                name: 'Delhi',
                value: 13
            },
            {
                name: 'Others',
                value: 10
            }
        ]
    },
    {
        id: 6,
        name: 'Divya Nair',
        handle: '@divya_wellness',
        avatar: 'DN',
        followers: '15K',
        followersNum: 15000,
        engagement: 5.9,
        matchScore: 79,
        styles: [
            'Wellness',
            'Yoga'
        ],
        matchedProducts: [
            'Ayurvedic Face Oil'
        ],
        predictedConversion: 3.5,
        status: 'completed',
        creatorScore: 82,
        totalEarnings: 22100,
        salesDriven: 25,
        audienceAge: [
            {
                name: '18-24',
                value: 22
            },
            {
                name: '25-34',
                value: 42
            },
            {
                name: '35-44',
                value: 28
            },
            {
                name: '45+',
                value: 8
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 38
            },
            {
                name: 'Pune',
                value: 18
            },
            {
                name: 'Delhi',
                value: 28
            },
            {
                name: 'Others',
                value: 16
            }
        ]
    },
    {
        id: 7,
        name: 'Ritu Ghosh',
        handle: '@ritu_street',
        avatar: 'RG',
        followers: '2.1K',
        followersNum: 2100,
        engagement: 11.2,
        matchScore: 87,
        styles: [
            'Street Style',
            'Vlogs'
        ],
        matchedProducts: [
            'Printed Cotton Kurti',
            'Silk Hair Scrunchie'
        ],
        predictedConversion: 5.8,
        status: 'pending',
        creatorScore: 78,
        totalEarnings: 12400,
        salesDriven: 14,
        audienceAge: [
            {
                name: '18-24',
                value: 62
            },
            {
                name: '25-34',
                value: 28
            },
            {
                name: '35-44',
                value: 8
            },
            {
                name: '45+',
                value: 2
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 72
            },
            {
                name: 'Pune',
                value: 12
            },
            {
                name: 'Delhi',
                value: 8
            },
            {
                name: 'Others',
                value: 8
            }
        ]
    },
    {
        id: 8,
        name: 'Meera Joshi',
        handle: '@meera_cooks',
        avatar: 'MJ',
        followers: '9.6K',
        followersNum: 9600,
        engagement: 6.1,
        matchScore: 90,
        styles: [
            'Food Styling',
            'Recipes'
        ],
        matchedProducts: [
            'Artisan Coffee Blend',
            'Organic Spice Kit'
        ],
        predictedConversion: 4.1,
        status: 'active',
        creatorScore: 88,
        totalEarnings: 31500,
        salesDriven: 35,
        audienceAge: [
            {
                name: '18-24',
                value: 25
            },
            {
                name: '25-34',
                value: 48
            },
            {
                name: '35-44',
                value: 22
            },
            {
                name: '45+',
                value: 5
            }
        ],
        audienceLocation: [
            {
                name: 'Mumbai',
                value: 45
            },
            {
                name: 'Pune',
                value: 22
            },
            {
                name: 'Delhi',
                value: 20
            },
            {
                name: 'Others',
                value: 13
            }
        ]
    }
];
const avatarColors = {
    'AS': '#6366f1',
    'PP': '#ec4899',
    'SM': '#f59e0b',
    'AK': '#10b981',
    'KS': '#8b5cf6',
    'DN': '#06b6d4',
    'RG': '#f97316',
    'MJ': '#a855f7'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/campaigns.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "campaigns",
    ()=>campaigns,
    "statusColors",
    ()=>statusColors
]);
const campaigns = [
    {
        id: 51,
        productName: 'Printed Cotton Kurti',
        productIcon: '👗',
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
        salesCount: 62
    },
    {
        id: 50,
        productName: 'Artisan Coffee Blend',
        productIcon: '☕',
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
        salesCount: 69
    },
    {
        id: 49,
        productName: 'Natural Lip Butter',
        productIcon: '✨',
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
        salesCount: 48
    },
    {
        id: 48,
        productName: 'Handwoven Table Runner',
        productIcon: '🏠',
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
        salesCount: 32
    },
    {
        id: 47,
        productName: 'Ayurvedic Face Oil',
        productIcon: '🧘',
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
        salesCount: 58
    },
    {
        id: 46,
        productName: 'Ceramic Mug Set',
        productIcon: '🏠',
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
        salesCount: 0
    },
    {
        id: 45,
        productName: 'Organic Spice Kit',
        productIcon: '☕',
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
        salesCount: 38
    }
];
const statusColors = {
    'Running': '#6366f1',
    'Completed': '#10b981',
    'Upcoming': '#f59e0b'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/conversations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiResponses",
    ()=>aiResponses,
    "avatarColors",
    ()=>avatarColors,
    "conversations",
    ()=>conversations
]);
const conversations = [
    {
        id: 1,
        customerName: 'Rahul M.',
        customerAvatar: 'RM',
        product: 'Printed Cotton Kurti',
        productIcon: '👗',
        platform: 'whatsapp',
        lastMessage: 'Size M available hai?',
        timestamp: '2 min ago',
        unread: true,
        aiHandled: true,
        aiConfidence: 94,
        customerType: 'new',
        inventory: {
            total: 12,
            sizeM: 4
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Hi, Printed Kurti dekha Instagram pe 👍',
                timestamp: '10:42 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Rahul! Bahut shukriya 😊 Kaun sa kurti dekha aapne? Hamari Printed Cotton Kurti ₹899 mein available hai. Kaunsa size chahiye aapko?',
                timestamp: '10:42 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Size M available hai?',
                timestamp: '10:44 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Bilkul! Size M abhi available hai ✅ Mumbai mein 2-3 din mein delivery kar denge. COD bhi available hai. Shall I book it for you?',
                timestamp: '10:44 AM'
            },
            {
                id: 5,
                sender: 'customer',
                text: 'Haan, COD hai?',
                timestamp: '10:45 AM'
            },
            {
                id: 6,
                sender: 'ai',
                text: 'Haan bilkul! COD available hai Mumbai mein 😄 Delivery charge sirf ₹60. Aapka delivery address confirm kar sakte hain? And I\'ll reserve the Size M for you right away!',
                timestamp: '10:45 AM'
            }
        ]
    },
    {
        id: 2,
        customerName: 'Sunita K.',
        customerAvatar: 'SK',
        product: 'Artisan Coffee Blend',
        productIcon: '☕',
        platform: 'instagram',
        lastMessage: 'Organic hai kya?',
        timestamp: '15 min ago',
        unread: false,
        aiHandled: true,
        aiConfidence: 91,
        customerType: 'new',
        inventory: {
            total: 48
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Hi! Aapka coffee blend kaisa hai?',
                timestamp: '10:28 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hello Sunita! Hamara Artisan Coffee Blend premium single-origin beans se bana hai. Rich aur aromatic taste hai. ₹450 mein 250gm pack available hai ☕',
                timestamp: '10:28 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Organic hai kya?',
                timestamp: '10:30 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Haan, hamara coffee 100% organic certified hai ✅ No chemicals, all natural ingredients. Aap confidently use kar sakte hai! Would you like to try our sampler pack first?',
                timestamp: '10:30 AM'
            }
        ]
    },
    {
        id: 3,
        customerName: 'Deepak R.',
        customerAvatar: 'DR',
        product: 'Handmade Soy Candle',
        productIcon: '🏠',
        platform: 'whatsapp',
        lastMessage: 'Delivery time Mumbai mein?',
        timestamp: '32 min ago',
        unread: true,
        aiHandled: true,
        aiConfidence: 88,
        customerType: 'returning',
        inventory: {
            total: 30
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Soy candle ka scent kaisa hai?',
                timestamp: '10:12 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Deepak! Welcome back 😊 Hamari Handmade Soy Candle mein natural essential oils use hote hain. Lavender aur vanilla options available hain. 40+ hours burn time hai!',
                timestamp: '10:12 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Delivery time Mumbai mein?',
                timestamp: '10:14 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Mumbai mein 2-3 business days mein pahunch jaayega! Express delivery bhi available hai agar urgent ho — sirf ₹40 extra. Kaunsa scent pasand aayega aapko?',
                timestamp: '10:14 AM'
            }
        ]
    },
    {
        id: 4,
        customerName: 'Meera S.',
        customerAvatar: 'MS',
        product: 'Natural Lip Butter',
        productIcon: '✨',
        platform: 'instagram',
        lastMessage: 'Natural ingredients hai?',
        timestamp: '1 hour ago',
        unread: false,
        aiHandled: true,
        aiConfidence: 96,
        customerType: 'new',
        inventory: {
            total: 35
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Lip butter ke ingredients kya hai?',
                timestamp: '9:45 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Meera! Hamara Natural Lip Butter mein shea butter, coconut oil, vitamin E, aur beeswax hai. 100% natural, no chemicals! ₹349 only ✨',
                timestamp: '9:45 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Natural ingredients hai?',
                timestamp: '9:47 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Haan, 100% natural hai! No parabens, no sulfates, no artificial colors. Safe for everyday use. Sensitive lips ke liye bhi perfect hai 💕',
                timestamp: '9:47 AM'
            }
        ]
    },
    {
        id: 5,
        customerName: 'Aisha T.',
        customerAvatar: 'AT',
        product: 'Organic Spice Kit',
        productIcon: '☕',
        platform: 'whatsapp',
        lastMessage: 'Bulk order discount milega?',
        timestamp: '1.5 hours ago',
        unread: true,
        aiHandled: true,
        aiConfidence: 72,
        customerType: 'new',
        inventory: {
            total: 42
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Spice kit mein kya kya hai?',
                timestamp: '9:15 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Aisha! Hamara Organic Spice Kit mein 6 premium spices hain from Kerala - turmeric, cardamom, black pepper, cinnamon, cloves, aur star anise. Farm fresh! ₹320 only',
                timestamp: '9:15 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Bulk order discount milega?',
                timestamp: '9:18 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Bulk orders ke liye definitely special pricing available hai! Kitne quantity mein interested hain aap? 10+ orders pe 15% discount de sakte hain 😊',
                timestamp: '9:18 AM'
            }
        ]
    },
    {
        id: 6,
        customerName: 'Priya D.',
        customerAvatar: 'PD',
        product: 'Ayurvedic Face Oil',
        productIcon: '🧘',
        platform: 'instagram',
        lastMessage: 'Sensitive skin ke liye sahi hai?',
        timestamp: '2 hours ago',
        unread: false,
        aiHandled: true,
        aiConfidence: 89,
        customerType: 'returning',
        inventory: {
            total: 22
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Face oil oily skin pe use kar sakte hai?',
                timestamp: '8:42 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Priya! Haan, hamara Ayurvedic Face Oil sabhi skin types ke liye suitable hai. Oily skin pe bhi balance karta hai without clogging pores. 12 herbs ka special blend hai!',
                timestamp: '8:42 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Sensitive skin ke liye sahi hai?',
                timestamp: '8:45 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Bilkul safe hai sensitive skin ke liye! Patch test recommend karte hain pehle. Hamari ingredients list mein no harsh chemicals hain. Pure ayurvedic formulation hai 🧘',
                timestamp: '8:45 AM'
            }
        ]
    },
    {
        id: 7,
        customerName: 'Vikram N.',
        customerAvatar: 'VN',
        product: 'Ceramic Mug Set',
        productIcon: '🏠',
        platform: 'whatsapp',
        lastMessage: 'Gift wrap available?',
        timestamp: '3 hours ago',
        unread: false,
        aiHandled: true,
        aiConfidence: 92,
        customerType: 'new',
        inventory: {
            total: 24
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Ceramic mugs microwave safe hai?',
                timestamp: '7:55 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Vikram! Haan, hamari Ceramic Mugs microwave safe hain ✅ Set of 4 mugs ₹680 mein. Traditional motifs ke saath handcrafted hain.',
                timestamp: '7:55 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Gift wrap available?',
                timestamp: '7:58 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Haan! Free gift wrapping available hai. Kisi special occasion ke liye hai? 🎁 We make it extra special! Premium gift box mein pack karke bhejte hain.',
                timestamp: '7:58 AM'
            }
        ]
    },
    {
        id: 8,
        customerName: 'Neha R.',
        customerAvatar: 'NR',
        product: 'Handwoven Table Runner',
        productIcon: '🏠',
        platform: 'instagram',
        lastMessage: 'Color options kya hai?',
        timestamp: '4 hours ago',
        unread: false,
        aiHandled: true,
        aiConfidence: 85,
        customerType: 'new',
        inventory: {
            total: 8
        },
        messages: [
            {
                id: 1,
                sender: 'customer',
                text: 'Table runner kitne size mein aata hai?',
                timestamp: '6:42 AM'
            },
            {
                id: 2,
                sender: 'ai',
                text: 'Hi Neha! Hamara Handwoven Table Runner 72 inches x 14 inches size mein available hai. Perfect for 6-seater dining table. ₹1,200 mein handcrafted by local artisans!',
                timestamp: '6:42 AM'
            },
            {
                id: 3,
                sender: 'customer',
                text: 'Color options kya hai?',
                timestamp: '6:45 AM'
            },
            {
                id: 4,
                sender: 'ai',
                text: 'Abhi hamari pass 3 colors available hain - Indigo Blue, Earthy Rust, aur Natural Beige. Sab mein traditional block print patterns hain. Which one matches your dining area? 🏠',
                timestamp: '6:45 AM'
            }
        ]
    }
];
const aiResponses = {
    'size available hai?': 'Bilkul! Hamare paas S, M, L, XL available hai. Kaunsa size chahiye? Main reserve kar deta hoon aapke liye 😊',
    'cod hai?': 'Haan! COD Mumbai mein available hai. Delivery charge sirf ₹60. Very convenient hai na? 👍',
    'delivery time?': 'Mumbai mein 2-3 business days mein pahunch jaayega! Express delivery bhi available hai agar urgent ho — sirf ₹40 extra.',
    'discount milega?': 'Aaj ke liye special — 2 items lenge toh 10% discount de dunga main! Bahut accha deal hai 😄',
    'fabric kya hai?': 'Yeh pure Cotton hai — very comfortable, especially Mumbai ke weather mein. Breathable aur easy to maintain hai.',
    'gift wrap hai?': 'Haan! Free gift wrapping available hai. Kisi special occasion ke liye hai? 🎁 We make it extra special!',
    'organic hai?': 'Haan, hamara product 100% organic certified hai ✅ No chemicals, all natural ingredients. Aap confidently use kar sakte hai!',
    'return policy?': 'Hamare paas 7-day easy return policy hai. Agar product pasand nahi aaya toh full refund milega, no questions asked! 😊',
    'payment options?': 'Hum UPI, Credit/Debit Card, Net Banking, aur COD accept karte hain. Jo bhi convenient ho aapke liye! 💳',
    'stock mein hai?': 'Haan, abhi stock mein available hai! Limited pieces hain though, jaldi order kar lijiye before it sells out! 🔥'
};
const avatarColors = {
    'RM': '#6366f1',
    'SK': '#ec4899',
    'DR': '#10b981',
    'MS': '#f59e0b',
    'AT': '#8b5cf6',
    'PD': '#06b6d4',
    'VN': '#f97316',
    'NR': '#a855f7'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/analytics.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiPredictions",
    ()=>aiPredictions,
    "creatorEarnings",
    ()=>creatorEarnings,
    "creatorPerformance",
    ()=>creatorPerformance,
    "revenueData",
    ()=>revenueData,
    "salesByCategory",
    ()=>salesByCategory,
    "salesFunnel",
    ()=>salesFunnel,
    "trafficSources",
    ()=>trafficSources,
    "weeklyStats",
    ()=>weeklyStats
]);
const revenueData = [
    {
        day: '1',
        revenue: 2800
    },
    {
        day: '2',
        revenue: 3200
    },
    {
        day: '3',
        revenue: 2900
    },
    {
        day: '4',
        revenue: 4100
    },
    {
        day: '5',
        revenue: 3800
    },
    {
        day: '6',
        revenue: 5200
    },
    {
        day: '7',
        revenue: 6100
    },
    {
        day: '8',
        revenue: 4800
    },
    {
        day: '9',
        revenue: 4200
    },
    {
        day: '10',
        revenue: 3900
    },
    {
        day: '11',
        revenue: 4500
    },
    {
        day: '12',
        revenue: 5100
    },
    {
        day: '13',
        revenue: 5800
    },
    {
        day: '14',
        revenue: 6400
    },
    {
        day: '15',
        revenue: 5200
    },
    {
        day: '16',
        revenue: 4800
    },
    {
        day: '17',
        revenue: 4100
    },
    {
        day: '18',
        revenue: 3800
    },
    {
        day: '19',
        revenue: 4200
    },
    {
        day: '20',
        revenue: 4900
    },
    {
        day: '21',
        revenue: 5600
    },
    {
        day: '22',
        revenue: 6200
    },
    {
        day: '23',
        revenue: 5400
    },
    {
        day: '24',
        revenue: 4800
    },
    {
        day: '25',
        revenue: 5100
    },
    {
        day: '26',
        revenue: 5800
    },
    {
        day: '27',
        revenue: 6500
    },
    {
        day: '28',
        revenue: 7200
    },
    {
        day: '29',
        revenue: 6100
    },
    {
        day: '30',
        revenue: 5400
    }
];
const salesByCategory = [
    {
        name: 'Fashion',
        value: 32,
        color: '#6366f1'
    },
    {
        name: 'Food & Bev',
        value: 22,
        color: '#f59e0b'
    },
    {
        name: 'Beauty',
        value: 18,
        color: '#ec4899'
    },
    {
        name: 'Home & Living',
        value: 14,
        color: '#10b981'
    },
    {
        name: 'Wellness',
        value: 8,
        color: '#06b6d4'
    },
    {
        name: 'Accessories',
        value: 6,
        color: '#8b5cf6'
    }
];
const creatorPerformance = [
    {
        name: 'Ananya Shah',
        revenue: 42100,
        sales: 47,
        color: '#6366f1'
    },
    {
        name: 'Aisha Khan',
        revenue: 28400,
        sales: 32,
        color: '#10b981'
    },
    {
        name: 'Kavita Sharma',
        revenue: 24800,
        sales: 28,
        color: '#8b5cf6'
    },
    {
        name: 'Meera Joshi',
        revenue: 22100,
        sales: 25,
        color: '#f59e0b'
    },
    {
        name: 'Sneha Mehta',
        revenue: 18600,
        sales: 21,
        color: '#ec4899'
    },
    {
        name: 'Divya Nair',
        revenue: 12400,
        sales: 14,
        color: '#06b6d4'
    }
];
const trafficSources = [
    {
        name: 'Creator Content',
        value: 65,
        color: '#6366f1'
    },
    {
        name: 'Direct',
        value: 20,
        color: '#64748b'
    },
    {
        name: 'Referral',
        value: 10,
        color: '#10b981'
    },
    {
        name: 'Ads',
        value: 5,
        color: '#f59e0b'
    }
];
const salesFunnel = [
    {
        stage: 'Content Views',
        value: 12400,
        percentage: 100
    },
    {
        stage: 'Profile Visits',
        value: 3200,
        percentage: 25.8
    },
    {
        stage: 'Inquiries',
        value: 890,
        percentage: 7.2
    },
    {
        stage: 'Conversations',
        value: 456,
        percentage: 3.7
    },
    {
        stage: 'Sales',
        value: 173,
        percentage: 1.4
    }
];
const aiPredictions = [
    {
        icon: '📈',
        title: 'Demand Surge Predicted',
        description: 'Ethnic wear demand predicted to rise 35% next week (festive season signals detected)',
        category: 'Fashion',
        confidence: 89
    },
    {
        icon: '☕',
        title: 'Trending Product Alert',
        description: 'Coffee products trending among 25-34 age group — high purchase intent on Instagram',
        category: 'Food & Bev',
        confidence: 84
    },
    {
        icon: '💡',
        title: 'Price Optimization',
        description: 'Price point ₹400-₹900 showing highest conversion across all categories this month',
        category: 'Insight',
        confidence: 92
    }
];
const creatorEarnings = [
    {
        month: 'Aug',
        earnings: 18500
    },
    {
        month: 'Sep',
        earnings: 22400
    },
    {
        month: 'Oct',
        earnings: 28100
    },
    {
        month: 'Nov',
        earnings: 31200
    },
    {
        month: 'Dec',
        earnings: 35800
    },
    {
        month: 'Jan',
        earnings: 28400
    }
];
const weeklyStats = {
    totalRevenue: 124500,
    revenueTrend: 23,
    totalSales: 173,
    salesTrend: 18,
    conversionRate: 3.8,
    conversionTrend: 0.9,
    avgOrderValue: 719,
    aovTrend: 5
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useCounter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatCurrency",
    ()=>formatCurrency,
    "formatNumber",
    ()=>formatNumber,
    "useCounter",
    ()=>useCounter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
}
function useCounter({ start = 0, end, duration = 1200, delay = 0, enabled = true }) {
    _s();
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(start);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCounter.useEffect": ()=>{
            if (!enabled) {
                setCount(start);
                return;
            }
            let animationFrameId;
            let startTime;
            const animate = {
                "useCounter.useEffect.animate": (timestamp)=>{
                    if (!startTime) startTime = timestamp;
                    const elapsed = timestamp - startTime - delay;
                    if (elapsed < 0) {
                        animationFrameId = requestAnimationFrame(animate);
                        return;
                    }
                    const progress = Math.min(elapsed / duration, 1);
                    const easedProgress = easeOutQuart(progress);
                    const currentCount = Math.round(start + (end - start) * easedProgress);
                    setCount(currentCount);
                    if (progress < 1) {
                        animationFrameId = requestAnimationFrame(animate);
                    }
                }
            }["useCounter.useEffect.animate"];
            animationFrameId = requestAnimationFrame(animate);
            return ({
                "useCounter.useEffect": ()=>{
                    cancelAnimationFrame(animationFrameId);
                }
            })["useCounter.useEffect"];
        }
    }["useCounter.useEffect"], [
        start,
        end,
        duration,
        delay,
        enabled
    ]);
    return count;
}
_s(useCounter, "Q4cK/HCeE2OCCRH7/AsRja//yGk=");
function formatNumber(num) {
    if (num >= 100000) {
        return (num / 100000).toFixed(1) + 'L';
    }
    if (num >= 1000) {
        return num.toLocaleString('en-IN');
    }
    return num.toString();
}
function formatCurrency(num) {
    return '₹' + num.toLocaleString('en-IN');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useIntersection.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIntersection",
    ()=>useIntersection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useIntersection(options = {}) {
    _s();
    const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useIntersection.useEffect": ()=>{
            const element = ref.current;
            if (!element) return;
            const observer = new IntersectionObserver({
                "useIntersection.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (triggerOnce) {
                            observer.unobserve(element);
                        }
                    } else if (!triggerOnce) {
                        setIsVisible(false);
                    }
                }
            }["useIntersection.useEffect"], {
                threshold,
                rootMargin
            });
            observer.observe(element);
            return ({
                "useIntersection.useEffect": ()=>{
                    observer.disconnect();
                }
            })["useIntersection.useEffect"];
        }
    }["useIntersection.useEffect"], [
        threshold,
        rootMargin,
        triggerOnce
    ]);
    return [
        ref,
        isVisible
    ];
}
_s(useIntersection, "Wk8baY7uc+CWSrD2kMBp+I8qtIg=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useAutoUpdate.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAutoUpdate",
    ()=>useAutoUpdate,
    "useRandomInterval",
    ()=>useRandomInterval
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
function useAutoUpdate(callback, { interval, enabled = true }) {
    _s();
    const savedCallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(callback);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAutoUpdate.useEffect": ()=>{
            savedCallback.current = callback;
        }
    }["useAutoUpdate.useEffect"], [
        callback
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAutoUpdate.useEffect": ()=>{
            if (!enabled) return;
            const tick = {
                "useAutoUpdate.useEffect.tick": ()=>{
                    savedCallback.current();
                }
            }["useAutoUpdate.useEffect.tick"];
            const id = setInterval(tick, interval);
            return ({
                "useAutoUpdate.useEffect": ()=>clearInterval(id)
            })["useAutoUpdate.useEffect"];
        }
    }["useAutoUpdate.useEffect"], [
        interval,
        enabled
    ]);
}
_s(useAutoUpdate, "dqNZMqbncP+HtqBlD20aSNv0Ugk=");
function useRandomInterval(callback, minInterval, maxInterval, enabled = true) {
    _s1();
    const savedCallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(callback);
    const timeoutId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRandomInterval.useEffect": ()=>{
            savedCallback.current = callback;
        }
    }["useRandomInterval.useEffect"], [
        callback
    ]);
    const scheduleNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRandomInterval.useCallback[scheduleNext]": ()=>{
            if (!enabled) return;
            const delay = Math.random() * (maxInterval - minInterval) + minInterval;
            timeoutId.current = setTimeout({
                "useRandomInterval.useCallback[scheduleNext]": ()=>{
                    savedCallback.current();
                    scheduleNext();
                }
            }["useRandomInterval.useCallback[scheduleNext]"], delay);
        }
    }["useRandomInterval.useCallback[scheduleNext]"], [
        minInterval,
        maxInterval,
        enabled
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRandomInterval.useEffect": ()=>{
            if (enabled) {
                scheduleNext();
            }
            return ({
                "useRandomInterval.useEffect": ()=>{
                    if (timeoutId.current) {
                        clearTimeout(timeoutId.current);
                    }
                }
            })["useRandomInterval.useEffect"];
        }
    }["useRandomInterval.useEffect"], [
        enabled,
        scheduleNext
    ]);
}
_s1(useRandomInterval, "XS0YCHK3Db9GX91Ceha5lmz7Rc8=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AppShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AppShell.tsx [app-client] (ecmascript)");
'use client';
;
;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AppShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppShell"], {}, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0ed8c2ce._.js.map