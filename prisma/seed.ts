import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/lib/auth';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create demo business users
  const businessUser = await prisma.user.create({
    data: {
      email: 'demo@business.com',
      password: await hashPassword('demo123'),
      name: 'Priya Sharma',
      businessName: 'Artisan Threads',
      role: 'BUSINESS',
      category: 'Fashion',
      location: 'Mumbai',
      whatsapp: '+919876543210',
      instagram: '@artisan_threads',
      brandTone: 'Modern, Sustainable, Elegant',
      targetAudience: 'Women aged 25-40, fashion-conscious, eco-friendly',
      onboardingStatus: 'COMPLETED',
    },
  });

  console.log('✅ Created business user:', businessUser.email);

  // Create products for business user
  const products = await Promise.all([
    prisma.product.create({
      data: {
        userId: businessUser.id,
        name: 'Handwoven Silk Kurta',
        description: 'Premium handwoven silk kurta with intricate embroidery. Perfect for festive occasions.',
        category: 'Fashion',
        price: 2499,
        stock: 25,
        imageUrl: '/products/silk-kurta.jpg',
        tags: ['ethnic', 'silk', 'handwoven', 'festive'],
        isOrganic: false,
        isHandmade: true,
        isTrending: true,
        views: 1234,
        clicks: 456,
        inquiries: 89,
        sales: 23,
        revenue: 57477,
        rating: 4.8,
      },
    }),
    prisma.product.create({
      data: {
        userId: businessUser.id,
        name: 'Organic Cotton Saree',
        description: 'Sustainable organic cotton saree with natural dyes. Comfortable and eco-friendly.',
        category: 'Fashion',
        price: 1899,
        stock: 18,
        imageUrl: '/products/cotton-saree.jpg',
        tags: ['organic', 'cotton', 'sustainable', 'natural'],
        isOrganic: true,
        isHandmade: true,
        isTrending: true,
        views: 987,
        clicks: 312,
        inquiries: 67,
        sales: 15,
        revenue: 28485,
        rating: 4.7,
      },
    }),
    prisma.product.create({
      data: {
        userId: businessUser.id,
        name: 'Embroidered Dupatta',
        description: 'Elegant embroidered dupatta with mirror work. Pairs perfectly with any outfit.',
        category: 'Fashion',
        price: 799,
        stock: 42,
        imageUrl: '/products/dupatta.jpg',
        tags: ['embroidery', 'mirror work', 'accessory'],
        isOrganic: false,
        isHandmade: true,
        views: 654,
        clicks: 234,
        inquiries: 45,
        sales: 31,
        revenue: 24769,
        rating: 4.6,
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  // Create creator users
  const creators = await Promise.all([
    prisma.user.create({
      data: {
        email: 'sneha@creator.com',
        password: await hashPassword('creator123'),
        name: 'Sneha Patel',
        role: 'CREATOR',
        location: 'Mumbai',
        category: 'Fashion',
        instagram: '@sneha_fashionista',
        whatsapp: '+919876543211',
        onboardingStatus: 'COMPLETED',
        creatorProfile: {
          create: {
            followers: 125000,
            engagementRate: 4.8,
            averageViews: 6000,
            totalEarnings: 245000,
            monthlyEarnings: 45000,
            bio: 'Fashion influencer | Sustainable style advocate | Mumbai 📍',
            categories: ['Fashion', 'Lifestyle', 'Beauty'],
            contentStyle: ['lifestyle', 'educational', 'behind-the-scenes'],
            status: 'ACTIVE',
            verificationLevel: 'verified',
            kycVerified: true,
            creatorScore: 92,
            totalCampaigns: 15,
            completedCampaigns: 14,
            averageRating: 4.7,
            audienceDemographics: {
              age: { '18-24': 25, '25-34': 45, '35-44': 20, '45+': 10 },
              gender: { male: 20, female: 75, other: 5 },
              location: { Mumbai: 40, Delhi: 20, Bangalore: 15, other: 25 },
            },
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        email: 'rahul@creator.com',
        password: await hashPassword('creator123'),
        name: 'Rahul Mehta',
        role: 'CREATOR',
        location: 'Delhi',
        category: 'Lifestyle',
        instagram: '@rahul_lifehacks',
        whatsapp: '+919876543212',
        onboardingStatus: 'COMPLETED',
        creatorProfile: {
          create: {
            followers: 89000,
            engagementRate: 5.2,
            averageViews: 4500,
            totalEarnings: 182000,
            monthlyEarnings: 32000,
            bio: 'Lifestyle creator | Tech enthusiast | Delhi NCR 🌆',
            categories: ['Lifestyle', 'Tech', 'Fashion'],
            contentStyle: ['educational', 'entertainment', 'reviews'],
            status: 'ACTIVE',
            verificationLevel: 'verified',
            kycVerified: true,
            creatorScore: 88,
            totalCampaigns: 12,
            completedCampaigns: 11,
            averageRating: 4.6,
            audienceDemographics: {
              age: { '18-24': 35, '25-34': 40, '35-44': 20, '45+': 5 },
              gender: { male: 55, female: 40, other: 5 },
              location: { Delhi: 45, Mumbai: 20, Bangalore: 15, other: 20 },
            },
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        email: 'priya@creator.com',
        password: await hashPassword('creator123'),
        name: 'Priya Desai',
        role: 'CREATOR',
        location: 'Bangalore',
        category: 'Beauty',
        instagram: '@priya_beauty_secrets',
        whatsapp: '+919876543213',
        onboardingStatus: 'COMPLETED',
        creatorProfile: {
          create: {
            followers: 156000,
            engagementRate: 6.1,
            averageViews: 9500,
            totalEarnings: 312000,
            monthlyEarnings: 58000,
            bio: 'Beauty & skincare expert | Natural beauty advocate | Bangalore ✨',
            categories: ['Beauty', 'Skincare', 'Lifestyle'],
            contentStyle: ['educational', 'tutorials', 'reviews'],
            status: 'ACTIVE',
            verificationLevel: 'premium',
            kycVerified: true,
            creatorScore: 94,
            totalCampaigns: 18,
            completedCampaigns: 17,
            averageRating: 4.9,
            audienceDemographics: {
              age: { '18-24': 30, '25-34': 50, '35-44': 15, '45+': 5 },
              gender: { male: 15, female: 80, other: 5 },
              location: { Bangalore: 35, Mumbai: 25, Delhi: 15, other: 25 },
            },
          },
        },
      },
    }),
  ]);

  console.log(`✅ Created ${creators.length} creator users with profiles`);

  // Create campaigns
  const campaign = await prisma.campaign.create({
    data: {
      userId: businessUser.id,
      productId: products[0].id,
      name: 'Festive Collection Launch',
      description: 'Launch our new festive collection featuring handwoven silk kurtas',
      status: 'RUNNING',
      budget: 50000,
      commission: 15,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-03-15'),
      targetLocations: ['Mumbai', 'Delhi', 'Bangalore', 'Pune'],
      views: 12450,
      clicks: 2340,
      conversions: 234,
      sales: 45,
      revenue: 112455,
      roi: 124.5,
    },
  });

  console.log('✅ Created campaign:', campaign.name);

  // Create creator matches
  const creatorProfiles = await prisma.creatorProfile.findMany({
    where: { userId: { in: creators.map((c) => c.id) } },
  });

  const matches = await Promise.all(
    creatorProfiles.map((creator, index) =>
      prisma.creatorMatch.create({
        data: {
          creatorId: creator.id,
          businessUserId: businessUser.id,
          matchScore: 90 - index * 5,
          status: index === 0 ? 'APPROVED' : 'PENDING',
          estimatedEarnings: creator.monthlyEarnings * 0.3,
          estimatedReach: creator.followers * (creator.engagementRate / 100),
          matchReasons: [
            'High engagement rate in fashion category',
            'Similar target audience demographics',
            'Strong performance in previous campaigns',
          ],
        },
      })
    )
  );

  console.log(`✅ Created ${matches.length} creator matches`);

  // Create campaign-creator relationship
  const campaignCreator = await prisma.campaignCreator.create({
    data: {
      campaignId: campaign.id,
      creatorId: creatorProfiles[0].id,
      status: 'ACTIVE',
      joinedAt: new Date('2024-02-01'),
      views: 6200,
      clicks: 1150,
      sales: 23,
      earnings: 8625.75,
    },
  });

  console.log('✅ Created campaign-creator relationship');

  // Create conversations with AI-powered responses
  const conversations = await Promise.all([
    prisma.conversation.create({
      data: {
        userId: businessUser.id,
        customerName: 'Anjali Reddy',
        customerContact: '+919876543220',
        platform: 'WHATSAPP',
        status: 'AI_HANDLED',
        aiHandled: true,
        aiConfidence: 92,
        productContext: products[0].name,
        messages: {
          create: [
            {
              sender: 'CUSTOMER',
              content: 'Hi, silk kurta available hai kya?',
            },
            {
              sender: 'AI',
              content: 'Haan! Handwoven Silk Kurta available hai. Price is ₹2,499 and we have 25 pieces in stock. Chahiye? 😊',
              confidence: 92,
              intent: 'inquiry',
            },
            {
              sender: 'CUSTOMER',
              content: 'Size L milega?',
            },
            {
              sender: 'AI',
              content: 'Bilkul! L size available hai. Mumbai mein delivery 2-3 days mein ho jayegi. Order karu? 🎉',
              confidence: 90,
              intent: 'availability',
            },
          ],
        },
      },
    }),
    prisma.conversation.create({
      data: {
        userId: businessUser.id,
        customerName: 'Kavya Singh',
        customerContact: '+919876543221',
        platform: 'INSTAGRAM',
        status: 'OPEN',
        isUnread: true,
        aiHandled: false,
        productContext: products[1].name,
        messages: {
          create: [
            {
              sender: 'CUSTOMER',
              content: 'Is this saree organic certified?',
            },
            {
              sender: 'AI',
              content: 'Yes! Yeh saree 100% organic cotton se bani hai with natural dyes. GOTS certified hai. Very comfortable aur eco-friendly! ₹1,899 only 💚',
              confidence: 88,
              intent: 'inquiry',
            },
          ],
        },
      },
    }),
  ]);

  console.log(`✅ Created ${conversations.length} conversations with messages`);

  // Create orders
  const orders = await Promise.all([
    prisma.order.create({
      data: {
        userId: businessUser.id,
        productId: products[0].id,
        orderNumber: 'EQ-2024-001',
        quantity: 1,
        totalAmount: 2499,
        customerName: 'Anjali Reddy',
        customerContact: '+919876543220',
        customerAddress: '123, MG Road, Mumbai, Maharashtra 400001',
        orderStatus: 'DELIVERED',
        paymentStatus: 'COMPLETED',
        paymentMethod: 'upi',
        creatorId: creatorProfiles[0].id,
        creatorCommission: 374.85,
        trackingNumber: 'TRACK123456',
        deliveredAt: new Date('2024-02-05'),
      },
    }),
    prisma.order.create({
      data: {
        userId: businessUser.id,
        productId: products[1].id,
        orderNumber: 'EQ-2024-002',
        quantity: 2,
        totalAmount: 3798,
        customerName: 'Meera Kapoor',
        customerContact: '+919876543222',
        customerAddress: '45, Juhu Beach, Mumbai, Maharashtra 400049',
        orderStatus: 'SHIPPED',
        paymentStatus: 'COMPLETED',
        paymentMethod: 'card',
        creatorId: creatorProfiles[0].id,
        creatorCommission: 569.7,
        trackingNumber: 'TRACK123457',
        shippedAt: new Date('2024-02-03'),
      },
    }),
  ]);

  console.log(`✅ Created ${orders.length} orders`);

  // Create earnings for creator
  const earnings = await Promise.all(
    orders.map((order) =>
      prisma.earning.create({
        data: {
          creatorId: creatorProfiles[0].id,
          amount: order.creatorCommission,
          source: 'campaign_commission',
          campaignId: campaign.id,
          orderId: order.id,
          payoutStatus: 'PENDING',
        },
      })
    )
  );

  console.log(`✅ Created ${earnings.length} earnings records`);

  // Create notifications
  const notifications = await Promise.all([
    prisma.notification.create({
      data: {
        userId: businessUser.id,
        type: 'SALE',
        title: 'New Sale! 🎉',
        message: 'Anjali Reddy purchased Handwoven Silk Kurta for ₹2,499',
        icon: 'shopping-bag',
        isRead: false,
      },
    }),
    prisma.notification.create({
      data: {
        userId: creators[0].id,
        type: 'PAYMENT',
        title: 'Earnings Added',
        message: 'You earned ₹374.85 from Festive Collection Launch campaign',
        icon: 'rupee-sign',
        isRead: false,
      },
    }),
    prisma.notification.create({
      data: {
        userId: businessUser.id,
        type: 'CREATOR_MATCH',
        title: 'New Creator Match!',
        message: 'Sneha Patel is a 90% match for your products',
        icon: 'sparkles',
        isRead: false,
      },
    }),
  ]);

  console.log(`✅ Created ${notifications.length} notifications`);

  // Create analytics data
  const analyticsData = await Promise.all(
    Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      return prisma.analytics.create({
        data: {
          userId: businessUser.id,
          date,
          period: 'daily',
          revenue: Math.random() * 10000 + 5000,
          orders: Math.floor(Math.random() * 20) + 5,
          averageOrderValue: Math.random() * 1000 + 1500,
          views: Math.floor(Math.random() * 500) + 200,
          clicks: Math.floor(Math.random() * 100) + 50,
          conversions: Math.floor(Math.random() * 20) + 5,
          conversionRate: Math.random() * 5 + 2,
          activeCreators: 1 + Math.floor(i / 15),
          conversations: Math.floor(Math.random() * 30) + 10,
          aiHandledRate: Math.random() * 20 + 75,
          avgResponseTime: Math.random() * 60 + 30,
        },
      });
    })
  );

  console.log(`✅ Created ${analyticsData.length} days of analytics data`);

  // Create AI insights
  const insights = await Promise.all([
    prisma.aIInsight.create({
      data: {
        userId: businessUser.id,
        type: 'trending_product',
        title: 'Handwoven Silk Kurta Trending 📈',
        description: 'Your Handwoven Silk Kurta has 3x higher engagement than usual. Consider increasing inventory!',
        confidence: 87,
        data: { productId: products[0].id, growth: '300%' },
      },
    }),
    prisma.aIInsight.create({
      data: {
        userId: businessUser.id,
        type: 'creator_match',
        title: 'High-Value Creator Available 🌟',
        description: 'Priya Desai (156K followers) is a great match for your beauty products. 94% compatibility score!',
        confidence: 94,
        data: { creatorId: creatorProfiles[2].id },
      },
    }),
    prisma.aIInsight.create({
      data: {
        userId: businessUser.id,
        type: 'seasonal_trend',
        title: 'Festive Season Approaching 🎊',
        description: 'Start festive campaigns 6 weeks early for maximum impact. Historical data shows 2.5x higher sales.',
        confidence: 92,
        data: { seasonalBoost: '250%', recommendedStartDate: '2024-08-15' },
      },
    }),
  ]);

  console.log(`✅ Created ${insights.length} AI insights`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('\n📊 Summary:');
  console.log(`  - ${creators.length + 1} Users (1 business, ${creators.length} creators)`);
  console.log(`  - ${products.length} Products`);
  console.log(`  - 1 Campaign`);
  console.log(`  - ${matches.length} Creator Matches`);
  console.log(`  - ${conversations.length} Conversations`);
  console.log(`  - ${orders.length} Orders`);
  console.log(`  - ${notifications.length} Notifications`);
  console.log(`  - 30 Days of Analytics`);
  console.log(`  - ${insights.length} AI Insights`);
  console.log('\n🔑 Demo Credentials:');
  console.log('  Business User: demo@business.com / demo123');
  console.log('  Creator User: sneha@creator.com / creator123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
