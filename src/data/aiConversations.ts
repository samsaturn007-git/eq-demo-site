import type { AIMessage } from '@/context/AppContext';

export interface MockConversation {
  id: string;
  title: string;
  preview: string;
  timestamp: string;
  messages: AIMessage[];
  category?: 'campaigns' | 'creators' | 'analytics' | 'products' | 'messages' | 'insights';
}

// Rich AI responses with structured data, inline UI hints, and demo-ready content
export const aiResponses: Record<string, string> = {
  'Help me launch a new campaign for my product':
    "Let's launch a campaign! Based on your store's performance, here's my recommendation:\n\n**Best Product to Promote:**\n🛍️ Handwoven Silk Kurta — your highest-margin item with 4.2x ROI\n\n**Suggested Campaign Setup:**\n\n| Setting | Recommendation |\n|---------|---------------|\n| Platform | Instagram Reels + Stories |\n| Budget | ₹15,000 (7 days) |\n| Target | Women, 22-35, Metro cities |\n| Creators | 3 micro-influencers |\n| Start Date | Tomorrow, 10 AM |\n\n**Expected Results:**\n- 📈 Reach: ~85,000 people\n- 🛒 Estimated orders: 120-150\n- 💰 Projected ROI: 3.5x\n- ⏱️ Peak engagement: 6-9 PM\n\n> 💡 **Pro tip:** Campaigns launched on Tuesdays see 23% higher engagement in your category.\n\nWant me to set this up now, or would you like to adjust anything?",

  'Find creators that match my brand':
    "I've analyzed your brand profile and found **3 perfect creator matches**:\n\n---\n\n**1. Ananya Shah** ⭐ 92% Match\n- 📱 45K followers · 8.2% engagement\n- 🎯 Lifestyle & sustainable fashion\n- 💰 ₹8,000/reel · ₹3,500/story\n- 📍 Mumbai\n- ✅ Previously promoted 2 similar D2C brands\n\n---\n\n**2. Priya Kapoor** ⭐ 87% Match\n- 📱 32K followers · 12% engagement\n- 🎯 Food, wellness & conscious living\n- 💰 ₹5,000/reel · ₹2,000/story\n- 📍 Delhi\n- ✅ High story completion rate (94%)\n\n---\n\n**3. Raj Mehta** ⭐ 84% Match\n- 📱 28K followers · 9.5% engagement\n- 🎯 Sustainable living & menswear\n- 💰 ₹6,000/reel · ₹2,500/story\n- 📍 Bangalore\n- ✅ Audience overlap: 23% with your customers\n\nShall I send partnership invites to any of them?",

  'I want to add a new product':
    "Let's add your new product! I'll guide you through it step by step.\n\nJust tell me these details naturally:\n\n**Required:**\n1. 📦 Product name\n2. 💰 Selling price (MRP & your price)\n3. 🏷️ Category — Fashion, Food, Beauty, Home, or Other\n\n**Optional but recommended:**\n4. 📝 Short description (I can help write one!)\n5. 📸 Product images (you can share links or upload later)\n6. 📊 Stock quantity\n\n> **Tip:** Products with 3+ images and detailed descriptions get **2.4x more clicks** on Equator.\n\nGo ahead, describe your product and I'll handle the rest!",

  'Help me reply to my customer messages':
    "You have **5 messages** waiting — here's a quick summary:\n\n**🔴 Urgent (needs reply now)**\n\n1. **Priya S.** — \"When will my silk kurta be delivered?\"\n   - Order #1847 · Shipped yesterday · ETA: Tomorrow\n   - 💬 *Suggested reply:* \"Hi Priya! Your order was shipped yesterday and will reach you by tomorrow evening. Here's your tracking link: ...\"\n\n2. **Amit K.** — \"Do you offer bulk pricing for corporate gifts?\"\n   - New customer · Interested in 50+ units\n   - 💬 *Suggested reply:* \"Hi Amit! Yes, we offer special bulk pricing. For 50+ units, we can offer 15% off. Shall I send you a detailed quote?\"\n\n**🟡 Can wait**\n\n3. **Neha M.** — Asking about return policy\n4. **Vikram R.** — Product availability check\n5. **Sneha D.** — Thanking for fast delivery ⭐\n\nWhich one should I help with first? Or I can auto-reply to all of them!",

  'How are my campaigns doing?':
    "Here's your complete campaign dashboard:\n\n## 📊 This Week's Performance\n\n| Metric | Value | vs Last Week |\n|--------|-------|--------------|\n| Total Spend | ₹45,000 | +12% |\n| Total Reach | 1.25L | +28% |\n| Conversions | 847 | +15% |\n| Revenue | ₹1,44,000 | +22% |\n| Overall ROI | **3.2x** | ↑ 0.4 |\n\n---\n\n**🏆 Top Performer:**\nSilk Kurta Summer Collection — **4.1x ROI**\n- Spent ₹18,000 → Revenue ₹73,800\n- Best creator: Ananya Shah (drove 45% of sales)\n\n**⚠️ Needs Attention:**\nCoffee Blend Launch — **1.8x ROI**\n- CTR is low (1.2%) — suggest changing creative\n- Recommendation: Switch to video format\n\n**💡 Quick Win:**\nYour organic reach is up 34% this week. A flash campaign on your coffee blend could capitalize on this momentum.\n\nWant me to optimize the underperforming campaign?",

  'Give me actionable insights for my business':
    "Here's your AI-powered business briefing:\n\n## 🧠 Top Insights for Today\n\n**1. 🔥 Trending Opportunity**\nYour Artisan Coffee Blend is seeing **+34% engagement** this week. Social mentions are up across Instagram. This is the perfect time for a flash campaign.\n> **Action:** Launch a 48-hour flash sale with 10% off → projected +₹25,000 revenue\n\n---\n\n**2. 📱 Mobile Optimization Gap**\n65% of your traffic is mobile, but your product images aren't optimized. Mobile users are bouncing 23% more than desktop.\n> **Action:** I can auto-resize your top 10 product images for mobile in 2 minutes\n\n---\n\n**3. 👥 New Creator Matches**\n2 fashion creators in Mumbai just joined Equator with high engagement rates (9%+). They match your brand profile perfectly.\n> **Action:** Send collab invites before competitors grab them\n\n---\n\n**4. 💰 Pricing Sweet Spot**\nProducts priced ₹500-₹1,500 are converting **2x better** in your category. Your ₹2,200 kurta could benefit from a ₹1,799 introductory offer.\n> **Action:** Create a limited-time offer for 7 days\n\n---\n\n**5. 📦 Inventory Alert**\nYour Silk Kurta (Size M) is down to 12 units. At current sales velocity, you'll run out in 4 days.\n> **Action:** Reorder now or I can auto-pause the campaign when stock hits 5 units\n\nWhich insight should we act on first?",

  // NEW: Additional rich responses for demo
  'Create a social media content calendar':
    "Here's your AI-generated content calendar for next week:\n\n## 📅 Content Calendar — Feb 17-23\n\n| Day | Platform | Content Type | Topic | Best Time |\n|-----|----------|-------------|-------|-----------|\n| Mon | Instagram | Reel (30s) | Behind-the-scenes: Silk weaving | 6:30 PM |\n| Tue | Stories | Poll + BTS | \"Which color next?\" vote | 11 AM |\n| Wed | Instagram | Carousel (5) | Styling guide: 5 ways to wear | 7 PM |\n| Thu | WhatsApp | Status | Flash sale teaser | 10 AM |\n| Fri | Instagram | Reel (15s) | Customer unboxing reaction | 8 PM |\n| Sat | Stories | Q&A | Live: Fabric care tips | 5 PM |\n| Sun | Instagram | Static post | Testimonial spotlight | 12 PM |\n\n**Content Strategy Notes:**\n- 🎯 Theme: \"Crafted with Love\" — highlighting artisan stories\n- 📊 Expected engagement boost: +40% from current baseline\n- 🎨 Color palette: Warm earth tones (matches your brand kit)\n- #️⃣ Hashtag set: 15 researched tags with 50K-500K volume\n\n> **AI Insight:** Your audience engages 2.3x more with behind-the-scenes content. I've prioritized BTS-style posts.\n\nShall I auto-schedule these? I can also generate captions for each post!",

  'Show me competitor analysis':
    "Here's your competitive intelligence report:\n\n## 🔍 Competitor Landscape Analysis\n\n**Your Position:** #3 in Artisan Fashion (India, D2C)\n\n---\n\n**1. Khaadi Threads** — Market Leader\n| Metric | Them | You | Gap |\n|--------|------|-----|-----|\n| Monthly Revenue | ₹18L | ₹8.5L | -53% |\n| Avg. Order Value | ₹1,850 | ₹1,420 | -23% |\n| Creator Partnerships | 12 | 5 | -58% |\n| Social Following | 85K | 32K | -62% |\n| Customer Rating | 4.2⭐ | 4.6⭐ | +10% ✅ |\n\n**Your Advantages:**\n- ✅ Higher customer satisfaction (4.6 vs industry avg 4.1)\n- ✅ Better engagement rate (8.2% vs 5.1%)\n- ✅ Lower return rate (3% vs 8% industry avg)\n\n**Growth Opportunities:**\n1. 💰 **Increase AOV** — Bundle products (projected +₹400/order)\n2. 👥 **Scale creator network** — Add 5 more micro-influencers\n3. 📱 **WhatsApp Commerce** — Competitors aren't using this yet\n\n> **🚀 If you act on all 3:** Projected to reach #2 position within 60 days\n\nWant me to create an action plan for any of these?",

  'Help me set up automated workflows':
    "I can set up smart automations to save you 15+ hours/week! Here are the top workflows I recommend:\n\n## ⚡ Recommended Automations\n\n**1. Order Confirmation Flow** 🟢 Easy\n- Trigger: New order placed\n- Actions: WhatsApp confirmation → Email receipt → Update inventory\n- Time saved: ~2 hours/day\n\n**2. Creator Outreach Pipeline** 🟡 Medium\n- Trigger: New creator matches your profile\n- Actions: Auto-send intro message → Schedule follow-up → Track response\n- Time saved: ~3 hours/week\n\n**3. Low Stock Alert** 🟢 Easy\n- Trigger: Product stock < 10 units\n- Actions: WhatsApp alert to you → Auto-pause campaign → Send reorder reminder\n- Time saved: Prevents stockouts (avg. ₹12,000 lost revenue per incident)\n\n**4. Review Collection** 🟡 Medium\n- Trigger: 3 days after delivery\n- Actions: Send review request → Offer 5% discount on next order → Share positive reviews\n- Expected impact: +45% review collection rate\n\n**5. Campaign Performance Digest** 🟢 Easy\n- Trigger: Daily at 9 AM\n- Actions: Compile metrics → Send WhatsApp summary → Flag issues\n- Time saved: ~30 min/day\n\n> **Total Impact:** Save ~15 hours/week + prevent ~₹48,000/month in lost revenue\n\nWhich automation should I set up first?",

  'Generate a sales report':
    "Here's your comprehensive sales report:\n\n## 📊 Sales Report — February 2025\n\n**Revenue Summary:**\n| Period | Revenue | Orders | AOV |\n|--------|---------|--------|-----|\n| This Month | ₹8,52,000 | 612 | ₹1,392 |\n| Last Month | ₹6,84,000 | 489 | ₹1,399 |\n| Change | **+24.6%** ↑ | **+25.2%** ↑ | -0.5% |\n\n---\n\n**🏆 Top Products:**\n1. Handwoven Silk Kurta — ₹3,24,000 (38% of revenue)\n2. Artisan Coffee Blend — ₹1,68,000 (20%)\n3. Organic Face Serum — ₹1,12,000 (13%)\n4. Hand-poured Soy Candles — ₹96,000 (11%)\n5. Block Print Tote Bag — ₹78,000 (9%)\n\n**📍 Top Cities:**\n1. Mumbai — 28% of orders\n2. Delhi NCR — 22%\n3. Bangalore — 18%\n4. Pune — 12%\n5. Hyderabad — 8%\n\n**📱 Channel Performance:**\n| Channel | Revenue | % Share | Growth |\n|---------|---------|---------|--------|\n| Instagram | ₹4,26,000 | 50% | +32% |\n| WhatsApp | ₹2,13,000 | 25% | +45% |\n| Direct | ₹1,28,000 | 15% | +12% |\n| Creator Links | ₹85,000 | 10% | +67% |\n\n> **Key Insight:** WhatsApp commerce is your fastest-growing channel (+45%). Creator-driven sales show the highest growth trajectory (+67%).\n\nWant me to export this as PDF or dive deeper into any metric?",
};

// Pre-built demo conversations that showcase the AI's capabilities
export const mockConversations: MockConversation[] = [
  {
    id: 'conv-campaign',
    title: 'Summer Campaign Launch',
    preview: 'Setting up Silk Kurta campaign with ₹15K budget',
    timestamp: '2 hours ago',
    category: 'campaigns',
    messages: [
      {
        id: 'camp-1',
        role: 'user',
        content: 'Help me launch a new campaign for my product',
        timestamp: new Date(Date.now() - 7200000),
      },
      {
        id: 'camp-2',
        role: 'assistant',
        content: aiResponses['Help me launch a new campaign for my product'],
        timestamp: new Date(Date.now() - 7195000),
        confidence: 94,
      },
      {
        id: 'camp-3',
        role: 'user',
        content: 'That looks great! Let\'s go with the ₹15,000 budget. Can we also add WhatsApp as a platform?',
        timestamp: new Date(Date.now() - 7100000),
      },
      {
        id: 'camp-4',
        role: 'assistant',
        content: "Done! I've updated your campaign setup:\n\n✅ **Campaign: Silk Kurta Summer Collection**\n- Budget: ₹15,000 over 7 days\n- Platforms: Instagram Reels + Stories + **WhatsApp Status**\n- WhatsApp adds ~15,000 extra reach through your existing contacts\n\n**Updated Projections:**\n\n| Metric | Before | After |\n|--------|--------|-------|\n| Reach | 85,000 | 1,00,000 |\n| Est. Orders | 120-150 | 140-170 |\n| Projected ROI | 3.5x | 3.8x |\n\nI'll start matching creators now. Your campaign will be live within 24 hours once creators confirm. I'll keep you updated!\n\n> 🔔 You'll get a WhatsApp notification when the first creator accepts.",
        timestamp: new Date(Date.now() - 7050000),
        confidence: 91,
      },
      {
        id: 'camp-5',
        role: 'user',
        content: 'Perfect! How much would it cost to add a 3-day extension if it performs well?',
        timestamp: new Date(Date.now() - 6900000),
      },
      {
        id: 'camp-6',
        role: 'assistant',
        content: "Smart thinking! Here's the extension pricing:\n\n**3-Day Extension Estimate:**\n\n| Item | Cost |\n|------|------|\n| Platform ads (3 days) | ₹6,500 |\n| Creator fees (continued) | ₹4,500 |\n| **Total Extension** | **₹11,000** |\n\n**But here's the best part:**\nIf your campaign hits 3x ROI by Day 5 (very likely based on projections), I'll automatically suggest the extension with optimized targeting based on real performance data.\n\n**Smart Auto-Extend Rule:**\n- ✅ Auto-extend if ROI > 3x by Day 5\n- ⏸️ Pause & notify you if ROI drops below 2x\n- 📊 Daily performance reports at 9 AM\n\nWant me to enable smart auto-extend? You'll always get a confirmation before any extra spend.",
        timestamp: new Date(Date.now() - 6800000),
        confidence: 92,
      },
    ],
  },
  {
    id: 'conv-creators',
    title: 'Creator Discovery & Outreach',
    preview: 'Found 3 matching creators, sent invites',
    timestamp: '5 hours ago',
    category: 'creators',
    messages: [
      {
        id: 'cr-1',
        role: 'user',
        content: 'Find creators that match my brand',
        timestamp: new Date(Date.now() - 18000000),
      },
      {
        id: 'cr-2',
        role: 'assistant',
        content: aiResponses['Find creators that match my brand'],
        timestamp: new Date(Date.now() - 17990000),
        confidence: 92,
      },
      {
        id: 'cr-3',
        role: 'user',
        content: 'Send invite to Ananya and Priya. What about their content quality?',
        timestamp: new Date(Date.now() - 17800000),
      },
      {
        id: 'cr-4',
        role: 'assistant',
        content: "Partnership invites sent! ✉️\n\nHere's a deeper look at their content:\n\n**Ananya Shah — Content Analysis:**\n- 🎬 Avg. reel views: 52K (above niche average)\n- 📸 Aesthetic: Clean, minimal, warm tones — matches your brand perfectly\n- 💬 Comment sentiment: 96% positive\n- 📅 Posts 4-5x/week consistently\n- ⏱️ Avg. brand deal turnaround: 3 days\n\n**Priya Kapoor — Content Analysis:**\n- 🎬 Avg. reel views: 38K\n- 📸 Aesthetic: Earthy, natural, lifestyle-focused\n- 💬 Comment sentiment: 94% positive\n- 📅 Posts 3-4x/week\n- ⏱️ Avg. brand deal turnaround: 2 days\n\n> **Pro tip:** Priya has a higher engagement rate (12% vs 8.2%), which often leads to better conversion for D2C brands.\n\nI'll notify you the moment they respond! Expect replies within 24-48 hours.",
        timestamp: new Date(Date.now() - 17700000),
        confidence: 89,
      },
    ],
  },
  {
    id: 'conv-analytics',
    title: 'Weekly Performance Review',
    preview: 'Revenue up 22%, ROI at 3.2x',
    timestamp: 'Yesterday',
    category: 'analytics',
    messages: [
      {
        id: 'an-1',
        role: 'user',
        content: 'How are my campaigns doing?',
        timestamp: new Date(Date.now() - 86400000),
      },
      {
        id: 'an-2',
        role: 'assistant',
        content: aiResponses['How are my campaigns doing?'],
        timestamp: new Date(Date.now() - 86390000),
        confidence: 96,
      },
      {
        id: 'an-3',
        role: 'user',
        content: 'Yes, optimize the coffee campaign. What changes would you make?',
        timestamp: new Date(Date.now() - 86000000),
      },
      {
        id: 'an-4',
        role: 'assistant',
        content: "Great call! Here's my optimization plan for the Coffee Blend campaign:\n\n**🔧 Changes I'll Make:**\n\n1. **Creative Format** (biggest impact)\n   - Switch from static images → short-form video (15s reels)\n   - Expected CTR improvement: 1.2% → 3.5%\n\n2. **Audience Targeting**\n   - Narrow to 25-40 age group (your best coffee buyers)\n   - Add interest: specialty coffee, artisan food\n   - Remove underperforming locations\n\n3. **Creator Strategy**\n   - Current creator has 4.5% engagement\n   - Adding Priya Kapoor (12% engagement) for food content\n   - Split budget 60/40 between them\n\n4. **Timing**\n   - Shift posting to 8-10 AM (coffee consumption peak)\n   - Add weekend story series\n\n**Expected Outcome:**\n\n| Metric | Before | After |\n|--------|--------|-------|\n| CTR | 1.2% | 3.5% |\n| ROI | 1.8x | 2.8x |\n| Daily Revenue | ₹4,200 | ₹7,800 |\n\n> **Estimated additional revenue: ~₹22,000 over remaining campaign period**\n\nShall I apply these changes now? The optimized campaign will go live in 2 hours.",
        timestamp: new Date(Date.now() - 85800000),
        confidence: 88,
      },
    ],
  },
  {
    id: 'conv-content',
    title: 'Content Calendar Planning',
    preview: 'AI-generated weekly content plan',
    timestamp: 'Yesterday',
    category: 'campaigns',
    messages: [
      {
        id: 'cc-1',
        role: 'user',
        content: 'Create a social media content calendar for next week',
        timestamp: new Date(Date.now() - 100000000),
      },
      {
        id: 'cc-2',
        role: 'assistant',
        content: aiResponses['Create a social media content calendar'],
        timestamp: new Date(Date.now() - 99990000),
        confidence: 91,
      },
      {
        id: 'cc-3',
        role: 'user',
        content: 'This is great! Can you write captions for Monday and Wednesday?',
        timestamp: new Date(Date.now() - 99800000),
      },
      {
        id: 'cc-4',
        role: 'assistant',
        content: "Here are your captions:\n\n**Monday — Behind-the-scenes Reel:**\n\n> \"Every thread tells a story. 🧵✨\n> \n> Watch our master weavers bring your favorite Silk Kurta to life — from raw silk to the perfect drape.\n> \n> 12 hours of craft. One stunning piece.\n> \n> Shop the collection → Link in bio\n> \n> #HandwovenWithLove #ArtisanFashion #SilkKurta #MadeInIndia #SlowFashion #D2C\"\n\n---\n\n**Wednesday — Carousel (5 slides):**\n\n> \"5 ways to style your Silk Kurta this season 👗\n> \n> Swipe → to find your perfect look:\n> \n> 1️⃣ Office Chic — Paired with tailored trousers\n> 2️⃣ Weekend Brunch — With denim & sneakers  \n> 3️⃣ Date Night — Statement earrings + heels\n> 4️⃣ Festival Ready — Full traditional with dupatta\n> 5️⃣ Airport Look — Comfy yet stunning\n> \n> Which style is your favorite? Comment below! 💬\n> \n> #StyleGuide #KurtaStyling #IndianFashion #OOTD #FashionInspo\"\n\n**Caption Notes:**\n- 📊 Optimized for algorithm: question CTA drives 3x more comments\n- #️⃣ Hashtag mix: 5 broad (100K+) + 5 niche (10K-50K)\n- ⏰ Best to post: Mon 6:30 PM, Wed 7:00 PM\n\nWant me to schedule these automatically?",
        timestamp: new Date(Date.now() - 99700000),
        confidence: 93,
      },
    ],
  },
  {
    id: 'conv-sales',
    title: 'Monthly Sales Report',
    preview: 'Revenue ₹8.52L, up 24.6% MoM',
    timestamp: '2 days ago',
    category: 'analytics',
    messages: [
      {
        id: 'sr-1',
        role: 'user',
        content: 'Generate a sales report for this month',
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 'sr-2',
        role: 'assistant',
        content: aiResponses['Generate a sales report'],
        timestamp: new Date(Date.now() - 172790000),
        confidence: 96,
      },
      {
        id: 'sr-3',
        role: 'user',
        content: 'Interesting! Why is WhatsApp growing so fast?',
        timestamp: new Date(Date.now() - 172600000),
      },
      {
        id: 'sr-4',
        role: 'assistant',
        content: "Great question! Here's the WhatsApp deep-dive:\n\n## 📱 WhatsApp Commerce — Growth Analysis\n\n**Why it's booming (+45% MoM):**\n\n1. **Direct Catalog Sharing** — 78% of your WhatsApp orders come from catalog links shared in groups\n2. **Status Views** — Your daily status updates get 2,400 avg. views (up from 1,100 last month)\n3. **Quick Replies** — AI auto-responses converted 34% of inquiries into sales\n4. **Trust Factor** — Repeat purchase rate on WhatsApp is 42% vs 18% on Instagram\n\n**Customer Journey on WhatsApp:**\n\n| Step | Conversion Rate |\n|------|----------------|\n| Sees Status/Message | 100% |\n| Clicks Catalog | 38% |\n| Sends Inquiry | 22% |\n| Places Order | 14% |\n| Repeat Purchase | 42% |\n\n**💡 Recommendation:**\nYour WhatsApp conversion funnel is 3x better than industry average. I recommend:\n- Increase status posting to 3x/day (currently 1x)\n- Launch a \"VIP WhatsApp Club\" with exclusive drops\n- Use broadcast lists for flash sales\n\n> **Projected Impact:** +₹1.2L additional monthly revenue within 30 days\n\nWant me to set up the VIP WhatsApp automation?",
        timestamp: new Date(Date.now() - 172500000),
        confidence: 94,
      },
    ],
  },
  {
    id: 'conv-insights',
    title: 'Business Intelligence Brief',
    preview: '5 actionable insights for today',
    timestamp: '2 days ago',
    category: 'insights',
    messages: [
      {
        id: 'in-1',
        role: 'user',
        content: 'Give me actionable insights for my business',
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 'in-2',
        role: 'assistant',
        content: aiResponses['Give me actionable insights for my business'],
        timestamp: new Date(Date.now() - 172790000),
        confidence: 93,
      },
    ],
  },
  {
    id: 'conv-messages',
    title: 'Customer Message Replies',
    preview: 'Auto-replied to 5 customer messages',
    timestamp: '3 days ago',
    category: 'messages',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: 'Help me reply to my customer messages',
        timestamp: new Date(Date.now() - 259200000),
      },
      {
        id: 'msg-2',
        role: 'assistant',
        content: aiResponses['Help me reply to my customer messages'],
        timestamp: new Date(Date.now() - 259190000),
        confidence: 90,
      },
      {
        id: 'msg-3',
        role: 'user',
        content: 'Auto-reply to all of them with your suggestions',
        timestamp: new Date(Date.now() - 259000000),
      },
      {
        id: 'msg-4',
        role: 'assistant',
        content: "All done! Here's what I sent:\n\n✅ **Priya S.** — Delivery update with tracking link\n✅ **Amit K.** — Bulk pricing quote (15% off for 50+ units)\n✅ **Neha M.** — Return policy details (7-day easy returns)\n✅ **Vikram R.** — Stock availability confirmation\n✅ **Sneha D.** — Thank you + 10% loyalty discount code\n\n**Response Stats:**\n- ⏱️ Avg. reply time: Instant (vs 2.3 hour average)\n- 😊 Tone: Friendly & professional\n- 🌐 Language: Auto-detected (3 Hindi, 2 English)\n\n> **Sneha left a 5-star review!** I included a gentle request for a product photo review — these boost sales by 18% on average.\n\nAll conversations are saved. You can review and edit any reply from the Conversations page.",
        timestamp: new Date(Date.now() - 258900000),
        confidence: 95,
      },
    ],
  },
  {
    id: 'conv-competitor',
    title: 'Competitor Analysis',
    preview: 'Market position #3, path to #2',
    timestamp: '3 days ago',
    category: 'insights',
    messages: [
      {
        id: 'comp-1',
        role: 'user',
        content: 'Show me how we compare against competitors',
        timestamp: new Date(Date.now() - 259200000),
      },
      {
        id: 'comp-2',
        role: 'assistant',
        content: aiResponses['Show me competitor analysis'],
        timestamp: new Date(Date.now() - 259190000),
        confidence: 88,
      },
    ],
  },
];

// Fallback response for unmatched queries
export function getAIResponse(query: string): string {
  // Check for exact match first
  if (aiResponses[query]) return aiResponses[query];

  // Check for keyword matches
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('campaign') || lowerQuery.includes('launch') || lowerQuery.includes('promote')) {
    return aiResponses['Help me launch a new campaign for my product'];
  }
  if (lowerQuery.includes('creator') || lowerQuery.includes('influencer') || lowerQuery.includes('collab')) {
    return aiResponses['Find creators that match my brand'];
  }
  if (lowerQuery.includes('product') || lowerQuery.includes('add') || lowerQuery.includes('new item')) {
    return aiResponses['I want to add a new product'];
  }
  if (lowerQuery.includes('message') || lowerQuery.includes('reply') || lowerQuery.includes('customer')) {
    return aiResponses['Help me reply to my customer messages'];
  }
  if (lowerQuery.includes('analytics') || lowerQuery.includes('performance') || lowerQuery.includes('roi')) {
    return aiResponses['How are my campaigns doing?'];
  }
  if (lowerQuery.includes('insight') || lowerQuery.includes('recommend') || lowerQuery.includes('suggest')) {
    return aiResponses['Give me actionable insights for my business'];
  }
  if (lowerQuery.includes('content') || lowerQuery.includes('calendar') || lowerQuery.includes('schedule') || lowerQuery.includes('post')) {
    return aiResponses['Create a social media content calendar'];
  }
  if (lowerQuery.includes('competitor') || lowerQuery.includes('compare') || lowerQuery.includes('market') || lowerQuery.includes('landscape')) {
    return aiResponses['Show me competitor analysis'];
  }
  if (lowerQuery.includes('automat') || lowerQuery.includes('workflow') || lowerQuery.includes('save time')) {
    return aiResponses['Help me set up automated workflows'];
  }
  if (lowerQuery.includes('sales') || lowerQuery.includes('report') || lowerQuery.includes('revenue') || lowerQuery.includes('month')) {
    return aiResponses['Generate a sales report'];
  }
  if (lowerQuery.includes('business') || lowerQuery.includes('growth') || lowerQuery.includes('strategy')) {
    return aiResponses['Give me actionable insights for my business'];
  }

  return `Great question! Let me analyze your business data to help with that.\n\nBased on your store performance this week:\n\n## 📊 Quick Overview\n\n| Metric | Value | Trend |\n|--------|-------|-------|\n| Sales | ₹1.44L | +18% ↑ |\n| Orders | 847 | +22% ↑ |\n| Reviews | 4.6⭐ | 94% positive |\n| Creator Matches | 3 new | Active |\n| Response Time | 12 min | -40% ↓ |\n\n**I can help you with:**\n1. 📈 Launch or optimize marketing campaigns\n2. 👥 Find and manage creator partnerships\n3. 📦 Add products and manage inventory\n4. 💬 Auto-reply to customer messages\n5. 📊 Generate detailed analytics reports\n6. 🔍 Competitive intelligence analysis\n7. 📅 Content calendar planning\n8. ⚡ Set up automated workflows\n\nWhat would you like to explore?`;
}
