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
    "Let's launch a campaign! Based on your store's performance, here's my recommendation:\n\n**Best Product to Promote:**\n Handwoven Silk Kurta — your highest-margin item with 4.2x ROI\n\n**Suggested Campaign Setup:**\n\n| Setting | Recommendation |\n|---------|---------------|\n| Platform | Instagram Reels + Stories |\n| Budget | ₹15,000 (7 days) |\n| Target | Women, 22-35, Metro cities |\n| Creators | 3 micro-influencers |\n| Start Date | Tomorrow, 10 AM |\n\n**Expected Results:**\n-  Reach: ~85,000 people\n-  Estimated orders: 120-150\n-  Projected ROI: 3.5x\n-  Peak engagement: 6-9 PM\n\n>  **Pro tip:** Campaigns launched on Tuesdays see 23% higher engagement in your category.\n\nWant me to set this up now, or would you like to adjust anything?",

  'Find creators that match my brand':
    "I've analyzed your brand profile and found **3 perfect creator matches**:\n\n---\n\n**1. Ananya Shah** 92% Match\n-  45K followers · 8.2% engagement\n-  Lifestyle & sustainable fashion\n-  ₹8,000/reel · ₹3,500/story\n-  Mumbai\n-  Previously promoted 2 similar D2C brands\n\n---\n\n**2. Priya Kapoor** 87% Match\n-  32K followers · 12% engagement\n-  Food, wellness & conscious living\n-  ₹5,000/reel · ₹2,000/story\n-  Delhi\n-  High story completion rate (94%)\n\n---\n\n**3. Raj Mehta** 84% Match\n-  28K followers · 9.5% engagement\n-  Sustainable living & menswear\n-  ₹6,000/reel · ₹2,500/story\n-  Bangalore\n-  Audience overlap: 23% with your customers\n\nShall I send partnership invites to any of them?",

  'I want to add a new product':
    "Let's add your new product! I'll guide you through it step by step.\n\nJust tell me these details naturally:\n\n**Required:**\n1. Product name\n2. Selling price (MRP & your price)\n3. Category — Fashion, Food, Beauty, Home, or Other\n\n**Optional but recommended:**\n4. Short description (I can help write one!)\n5. Product images (you can share links or upload later)\n6. Stock quantity\n\n> **Tip:** Products with 3+ images and detailed descriptions get **2.4x more clicks** on Equator.\n\nGo ahead, describe your product and I'll handle the rest!",

  'Help me reply to my customer messages':
    "You have **5 messages** waiting — here's a quick summary:\n\n** Urgent (needs reply now)**\n\n1. **Priya S.** — \"When will my silk kurta be delivered?\"\n   - Order #1847 · Shipped yesterday · ETA: Tomorrow\n   -  *Suggested reply:* \"Hi Priya! Your order was shipped yesterday and will reach you by tomorrow evening. Here's your tracking link: ...\"\n\n2. **Amit K.** — \"Do you offer bulk pricing for corporate gifts?\"\n   - New customer · Interested in 50+ units\n   -  *Suggested reply:* \"Hi Amit! Yes, we offer special bulk pricing. For 50+ units, we can offer 15% off. Shall I send you a detailed quote?\"\n\n** Can wait**\n\n3. **Neha M.** — Asking about return policy\n4. **Vikram R.** — Product availability check\n5. **Sneha D.** — Thanking for fast delivery \n\nWhich one should I help with first? Or I can auto-reply to all of them!",

  'How are my campaigns doing?':
    "Here's your complete campaign dashboard:\n\n##  This Week's Performance\n\n| Metric | Value | vs Last Week |\n|--------|-------|--------------|\n| Total Spend | ₹45,000 | +12% |\n| Total Reach | 1.25L | +28% |\n| Conversions | 847 | +15% |\n| Revenue | ₹1,44,000 | +22% |\n| Overall ROI | **3.2x** | ↑ 0.4 |\n\n---\n\n** Top Performer:**\nSilk Kurta Summer Collection — **4.1x ROI**\n- Spent ₹18,000 → Revenue ₹73,800\n- Best creator: Ananya Shah (drove 45% of sales)\n\n** Needs Attention:**\nCoffee Blend Launch — **1.8x ROI**\n- CTR is low (1.2%) — suggest changing creative\n- Recommendation: Switch to video format\n\n** Quick Win:**\nYour organic reach is up 34% this week. A flash campaign on your coffee blend could capitalize on this momentum.\n\nWant me to optimize the underperforming campaign?",

  'Give me actionable insights for my business':
    "Here's your AI-powered business briefing:\n\n##  Top Insights for Today\n\n**1. Trending Opportunity**\nYour Artisan Coffee Blend is seeing **+34% engagement** this week. Social mentions are up across Instagram. This is the perfect time for a flash campaign.\n> **Action:** Launch a 48-hour flash sale with 10% off → projected +₹25,000 revenue\n\n---\n\n**2. Mobile Optimization Gap**\n65% of your traffic is mobile, but your product images aren't optimized. Mobile users are bouncing 23% more than desktop.\n> **Action:** I can auto-resize your top 10 product images for mobile in 2 minutes\n\n---\n\n**3. New Creator Matches**\n2 fashion creators in Mumbai just joined Equator with high engagement rates (9%+). They match your brand profile perfectly.\n> **Action:** Send collab invites before competitors grab them\n\n---\n\n**4. Pricing Sweet Spot**\nProducts priced ₹500-₹1,500 are converting **2x better** in your category. Your ₹2,200 kurta could benefit from a ₹1,799 introductory offer.\n> **Action:** Create a limited-time offer for 7 days\n\n---\n\n**5. Inventory Alert**\nYour Silk Kurta (Size M) is down to 12 units. At current sales velocity, you'll run out in 4 days.\n> **Action:** Reorder now or I can auto-pause the campaign when stock hits 5 units\n\nWhich insight should we act on first?",

  // NEW: Additional rich responses for demo
  'Create a social media content calendar':
    "Here's your AI-generated content calendar for next week:\n\n##  Content Calendar — Feb 17-23\n\n| Day | Platform | Content Type | Topic | Best Time |\n|-----|----------|-------------|-------|-----------|\n| Mon | Instagram | Reel (30s) | Behind-the-scenes: Silk weaving | 6:30 PM |\n| Tue | Stories | Poll + BTS | \"Which color next?\" vote | 11 AM |\n| Wed | Instagram | Carousel (5) | Styling guide: 5 ways to wear | 7 PM |\n| Thu | WhatsApp | Status | Flash sale teaser | 10 AM |\n| Fri | Instagram | Reel (15s) | Customer unboxing reaction | 8 PM |\n| Sat | Stories | Q&A | Live: Fabric care tips | 5 PM |\n| Sun | Instagram | Static post | Testimonial spotlight | 12 PM |\n\n**Content Strategy Notes:**\n-  Theme: \"Crafted with Love\" — highlighting artisan stories\n-  Expected engagement boost: +40% from current baseline\n-  Color palette: Warm earth tones (matches your brand kit)\n- # Hashtag set: 15 researched tags with 50K-500K volume\n\n> **AI Insight:** Your audience engages 2.3x more with behind-the-scenes content. I've prioritized BTS-style posts.\n\nShall I auto-schedule these? I can also generate captions for each post!",

  'Show me competitor analysis':
    "Here's your competitive intelligence report:\n\n##  Competitor Landscape Analysis\n\n**Your Position:** #3 in Artisan Fashion (India, D2C)\n\n---\n\n**1. Khaadi Threads** — Market Leader\n| Metric | Them | You | Gap |\n|--------|------|-----|-----|\n| Monthly Revenue | ₹18L | ₹8.5L | -53% |\n| Avg. Order Value | ₹1,850 | ₹1,420 | -23% |\n| Creator Partnerships | 12 | 5 | -58% |\n| Social Following | 85K | 32K | -62% |\n| Customer Rating | 4.2 | 4.6 | +10%  |\n\n**Your Advantages:**\n-  Higher customer satisfaction (4.6 vs industry avg 4.1)\n-  Better engagement rate (8.2% vs 5.1%)\n-  Lower return rate (3% vs 8% industry avg)\n\n**Growth Opportunities:**\n1. **Increase AOV** — Bundle products (projected +₹400/order)\n2. **Scale creator network** — Add 5 more micro-influencers\n3. **WhatsApp Commerce** — Competitors aren't using this yet\n\n> ** If you act on all 3:** Projected to reach #2 position within 60 days\n\nWant me to create an action plan for any of these?",

  'Help me set up automated workflows':
    "I can set up smart automations to save you 15+ hours/week! Here are the top workflows I recommend:\n\n##  Recommended Automations\n\n**1. Order Confirmation Flow** Easy\n- Trigger: New order placed\n- Actions: WhatsApp confirmation → Email receipt → Update inventory\n- Time saved: ~2 hours/day\n\n**2. Creator Outreach Pipeline** Medium\n- Trigger: New creator matches your profile\n- Actions: Auto-send intro message → Schedule follow-up → Track response\n- Time saved: ~3 hours/week\n\n**3. Low Stock Alert** Easy\n- Trigger: Product stock < 10 units\n- Actions: WhatsApp alert to you → Auto-pause campaign → Send reorder reminder\n- Time saved: Prevents stockouts (avg. ₹12,000 lost revenue per incident)\n\n**4. Review Collection** Medium\n- Trigger: 3 days after delivery\n- Actions: Send review request → Offer 5% discount on next order → Share positive reviews\n- Expected impact: +45% review collection rate\n\n**5. Campaign Performance Digest** Easy\n- Trigger: Daily at 9 AM\n- Actions: Compile metrics → Send WhatsApp summary → Flag issues\n- Time saved: ~30 min/day\n\n> **Total Impact:** Save ~15 hours/week + prevent ~₹48,000/month in lost revenue\n\nWhich automation should I set up first?",

  // ============================================
  // PREDICTIVE ANALYTICS & FORECASTING (#1)
  // ============================================

  'What is my revenue forecast for next quarter?':
    "Here's your AI-powered revenue forecast:\n\n## Revenue Forecast — Q2 2025 (Apr-Jun)\n\n**Projected Revenue: ₹28.4L - ₹34.2L**\n\n| Month | Conservative | Expected | Optimistic |\n|-------|-------------|----------|------------|\n| April | ₹8.2L | ₹9.8L | ₹11.1L |\n| May | ₹8.8L | ₹10.6L | ₹12.0L |\n| June | ₹9.4L | ₹11.4L | ₹11.1L |\n\n---\n\n**Key Growth Drivers:**\n1. **Summer fashion surge** (+22% seasonal lift in Apr-May)\n2. **Creator network expansion** (3 new creators onboarding)\n3. **WhatsApp commerce momentum** (+45% MoM channel growth)\n4. **Coffee subscription repeat orders** (42% repeat rate)\n\n**Risk Factors:**\n- Monsoon season dip in June (-8% historically)\n- Competitor Khaadi Threads launching new collection\n- Raw material cost increase (cotton +12%)\n\n---\n\n**Cash Flow Projection:**\n\n| Item | Amount |\n|------|--------|\n| Projected Revenue | ₹31.8L |\n| Creator Payments | -₹4.8L |\n| Ad Spend | -₹3.2L |\n| Inventory & Shipping | -₹6.4L |\n| **Net Cash Flow** | **₹17.4L** |\n\n**Confidence: 87%** — Based on 6-month historical data + market signals\n\n> **Action Required:** Pre-stock ethnic wear by mid-March for summer demand spike. I estimate you'll need 200+ units of Printed Cotton Kurti.\n\nWant me to break down the forecast by product or create a reorder plan?",

  'Will I have enough stock for the festive season?':
    "Let me check your inventory against predicted demand:\n\n## Festive Season Stock Analysis (Diwali Oct 20-Nov 5)\n\n| Product | Current Stock | Predicted Demand | Gap | Action |\n|---------|:---:|:---:|:---:|--------|\n| Ethnic Fusion Dress | 15 | 85 | **-70** | Reorder NOW |\n| Printed Cotton Kurti | 12 | 65 | **-53** | Reorder NOW |\n| Handwoven Table Runner | 8 | 45 | **-37** | Reorder by Aug |\n| Handmade Soy Candle | 30 | 80 | **-50** | Reorder by Sep |\n| Ayurvedic Face Oil | 22 | 40 | **-18** | Reorder by Sep |\n| Ceramic Mug Set | 24 | 55 | **-31** | Reorder by Aug |\n| Silk Hair Scrunchie | 65 | 35 | **+30** | Sufficient |\n| Masala Trail Mix | 55 | 60 | **-5** | Reorder by Oct |\n\n---\n\n**Total Reorder Investment Needed: ₹3.8L - ₹4.5L**\n\n**Demand Prediction Methodology:**\n- Last Diwali sales data (+35% avg. category uplift)\n- Current growth trajectory (+24% MoM)\n- Social media buzz tracking (ethnic wear trending +67%)\n- Regional demand mapping (Mumbai, Delhi, Bangalore top 3)\n\n**Recommended Reorder Timeline:**\n\n| Priority | Products | Reorder By | Est. Cost |\n|----------|----------|------------|----------|\n| **Urgent** | Kurti + Dress | This week | ₹1.8L |\n| **High** | Table Runner + Candle | Aug 15 | ₹1.2L |\n| **Medium** | Face Oil + Mugs | Sep 1 | ₹0.8L |\n\n> **Pro tip:** Last year, businesses that stocked up 8 weeks before Diwali saw 2.3x more sales than those who restocked during the season.\n\nShall I create a detailed procurement plan with supplier timelines?",

  'When should I reorder my bestsellers?':
    "Based on your sales velocity and lead times, here's your smart reorder schedule:\n\n## AI Reorder Recommendations\n\n**Bestseller Stock Health:**\n\n| Product | Daily Sales | Current Stock | Days Left | Reorder Point | Status |\n|---------|:-:|:-:|:-:|:-:|--------|\n| Ethnic Fusion Dress | 4.2 | 15 | **3.6 days** | 25 units | URGENT |\n| Printed Cotton Kurti | 3.8 | 12 | **3.2 days** | 20 units | URGENT |\n| Artisan Coffee Blend | 2.8 | 48 | 17 days | 15 units | OK |\n| Ayurvedic Face Oil | 2.4 | 22 | 9 days | 12 units | Watch |\n| Masala Trail Mix | 2.1 | 55 | 26 days | 10 units | OK |\n| Handmade Soy Candle | 1.8 | 30 | 17 days | 10 units | OK |\n\n---\n\n**Optimal Reorder Schedule:**\n\n**This Week (Urgent):**\n- Ethnic Fusion Dress — Order 80 units (₹42,000)\n- Printed Cotton Kurti — Order 60 units (₹24,000)\n\n**Next Week:**\n- Ayurvedic Face Oil — Order 40 units (₹12,000)\n\n**In 2 Weeks:**\n- Artisan Coffee Blend — Order 50 units (₹8,000)\n- Handmade Soy Candle — Order 40 units (₹6,400)\n\n**Total Investment: ₹92,400**\n**Projected Revenue from Restocked Inventory: ₹3.2L** (3.5x return)\n\n> **Smart Insight:** Your Ethnic Fusion Dress has been selling 40% faster this week due to the Ananya Shah reel. If you don't reorder today, you'll lose an estimated ₹25,000 in sales by weekend.\n\nWant me to set up automatic reorder alerts when any product hits its reorder point?",

  // ============================================
  // FINANCIAL INTELLIGENCE & ACCOUNTING (#5)
  // ============================================

  'What is my profit margin?':
    "Here's your complete profitability breakdown:\n\n## Profit & Loss — February 2025\n\n**Revenue: ₹8,52,000**\n\n| Expense Category | Amount | % of Revenue |\n|-----------------|--------|:---:|\n| Cost of Goods (COGS) | ₹2,98,200 | 35% |\n| Creator Payments | ₹1,10,760 | 13% |\n| Ad Spend (Instagram + WhatsApp) | ₹78,000 | 9.2% |\n| Shipping & Packaging | ₹51,120 | 6% |\n| Platform Fees (Razorpay) | ₹17,040 | 2% |\n| Returns & Refunds | ₹25,560 | 3% |\n| **Total Expenses** | **₹5,80,680** | **68.2%** |\n\n---\n\n**Net Profit: ₹2,71,320 (31.8% margin)**\n\n---\n\n**Profit by Product:**\n\n| Product | Revenue | COGS | Margin | Status |\n|---------|---------|------|:---:|--------|\n| Ethnic Fusion Dress | ₹3,24,000 | ₹97,200 | **70%** | Star |\n| Artisan Coffee Blend | ₹1,68,000 | ₹67,200 | **60%** | Strong |\n| Ayurvedic Face Oil | ₹1,12,000 | ₹39,200 | **65%** | Strong |\n| Handmade Soy Candle | ₹96,000 | ₹38,400 | **60%** | Healthy |\n| Printed Cotton Kurti | ₹78,000 | ₹35,100 | **55%** | OK |\n| Ceramic Mug Set | ₹42,000 | ₹21,000 | **50%** | Watch |\n\n> **Key Insight:** Your Ethnic Fusion Dress has the highest margin (70%) AND highest revenue. This is your star product — double down on marketing here.\n\n> **Warning:** Ceramic Mug Set has only 50% margin after shipping costs. Consider raising price by ₹100 or bundling with candles.\n\nWant me to show you how to improve margins by 5% this quarter?",

  'How much GST do I need to pay this quarter?':
    "Here's your GST estimate for Q4 FY2025 (Jan-Mar):\n\n## GST Calculation — Quarter 4\n\n**Output GST (on sales):**\n\n| Month | Taxable Sales | GST @12% | GST @18% | Total GST |\n|-------|:---:|:---:|:---:|:---:|\n| January | ₹6,84,000 | ₹62,208 | ₹20,520 | ₹82,728 |\n| February | ₹8,52,000 | ₹77,472 | ₹25,560 | ₹1,03,032 |\n| March (est.) | ₹9,20,000 | ₹83,640 | ₹27,600 | ₹1,11,240 |\n| **Total Output** | | | | **₹2,97,000** |\n\n**Input Tax Credit (ITC):**\n\n| Category | Spend | ITC Available |\n|----------|-------|:---:|\n| Raw Materials (COGS) | ₹8,40,000 | ₹1,00,800 |\n| Ad Spend | ₹2,10,000 | ₹37,800 |\n| Packaging & Shipping | ₹1,44,000 | ₹17,280 |\n| Software & Tools | ₹24,000 | ₹4,320 |\n| **Total ITC** | | **₹1,60,200** |\n\n---\n\n**Net GST Payable: ₹1,36,800**\n**Due Date: April 20, 2025 (GSTR-3B)**\n\n---\n\n**Quarter-over-Quarter Comparison:**\n| Quarter | Net GST | Change |\n|---------|---------|--------|\n| Q2 (Jul-Sep) | ₹84,200 | — |\n| Q3 (Oct-Dec) | ₹1,12,400 | +33% |\n| Q4 (Jan-Mar) | ₹1,36,800 | +22% |\n\n> **Tip:** You have ₹18,400 in unclaimed ITC from vendor invoices. Upload those to save on your next filing!\n\n> **Reminder:** Set aside ₹45,600/month for GST to avoid cash crunch during filing.\n\nWant me to help identify more ITC opportunities or set up monthly tax reminders?",

  'Show me expenses vs revenue':
    "Here's your complete financial overview:\n\n## Revenue vs Expenses — Last 6 Months\n\n| Month | Revenue | Expenses | Profit | Margin |\n|-------|---------|----------|--------|:---:|\n| Sep 2024 | ₹4,82,000 | ₹3,37,400 | ₹1,44,600 | 30.0% |\n| Oct 2024 | ₹5,64,000 | ₹3,78,200 | ₹1,85,800 | 32.9% |\n| Nov 2024 | ₹6,12,000 | ₹3,97,800 | ₹2,14,200 | 35.0% |\n| Dec 2024 | ₹7,28,000 | ₹4,62,200 | ₹2,65,800 | 36.5% |\n| Jan 2025 | ₹6,84,000 | ₹4,38,600 | ₹2,45,400 | 35.9% |\n| Feb 2025 | ₹8,52,000 | ₹5,80,680 | ₹2,71,320 | 31.8% |\n\n---\n\n**Expense Breakdown (February):**\n\n| Category | Amount | % | Trend |\n|----------|--------|---|-------|\n| Cost of Goods | ₹2,98,200 | 35% | Stable |\n| Creator Fees | ₹1,10,760 | 13% | +18% ↑ |\n| Advertising | ₹78,000 | 9% | +25% ↑ |\n| Shipping | ₹51,120 | 6% | +8% ↑ |\n| Platform Fees | ₹17,040 | 2% | Stable |\n| Returns | ₹25,560 | 3% | -12% ↓ |\n\n**Key Observations:**\n\n1. **Margins improved** from 30% → 35% (Sep-Dec) but dipped to 31.8% in Feb\n2. **Why the dip?** Creator fees jumped 18% — you added 2 new premium creators\n3. **Good news:** Return rate dropped 12% thanks to better product photos\n4. **Watch out:** Ad spend is growing faster (+25%) than revenue (+24.6%)\n\n> **Recommendation:** Your ROAS (Return on Ad Spend) is 10.9x which is excellent, but lock in a monthly ad budget cap of ₹85,000 to protect margins.\n\nShall I create a monthly budget plan to target 35% margins consistently?",

  'What is the break-even for my campaign?':
    "Here's the break-even analysis for your active campaigns:\n\n## Campaign Break-Even Analysis\n\n**Campaign: Printed Cotton Kurti (with Ananya Shah)**\n\n| Cost Item | Amount |\n|-----------|--------|\n| Creator Fee | ₹8,000 |\n| Ad Spend | ₹15,000 |\n| Product COGS (per unit) | ₹315 |\n| Shipping (avg.) | ₹60 |\n| Platform Fee (2%) | ₹18 |\n| **Total Fixed Cost** | **₹23,000** |\n| **Variable Cost/Unit** | **₹393** |\n| **Selling Price** | **₹899** |\n| **Contribution/Unit** | **₹506** |\n\n---\n\n**Break-Even Point: 46 units (₹41,354)**\n\n**Current Status:**\n- Units Sold: **62** (35% above break-even!)\n- Revenue: ₹55,738\n- Total Profit So Far: **₹8,372**\n- Days Remaining: 12\n- Projected Final Profit: **₹18,200**\n\n---\n\n**All Campaigns Break-Even Status:**\n\n| Campaign | Break-Even | Sold | Status | Profit |\n|----------|:-:|:-:|--------|--------|\n| Cotton Kurti | 46 | 62 | Profitable | +₹8,372 |\n| Coffee Blend | 32 | 69 | Profitable | +₹12,450 |\n| Table Runner | 28 | 32 | Profitable | +₹2,800 |\n| Spice Kit | 38 | 38 | **At Break-Even** | ₹0 |\n\n> **Insight:** Your Coffee Blend campaign is your most profitable — it crossed break-even in just 8 days and has been pure profit for 3 weeks.\n\n> **Watch:** The Spice Kit campaign just hit break-even. With 10 days remaining, projected profit is only ₹1,200. Consider pausing and reallocating budget to Coffee Blend.\n\nWant me to calculate the optimal budget allocation across campaigns?",

  // ============================================
  // SMART RECOMMENDATIONS ENGINE (#4)
  // ============================================

  'What products should I bundle together?':
    "Great question! I've analyzed your purchase data to find the best bundling opportunities:\n\n## AI Product Bundling Recommendations\n\n**Bundle 1: \"Self-Care Sunday\" Kit** (Highest Potential)\n- Handmade Soy Candle (₹420) + Ayurvedic Face Oil (₹599) + Natural Lip Butter (₹349)\n- **Bundle Price: ₹1,199** (save ₹169)\n- Individual Total: ₹1,368\n- **Why:** 34% of face oil buyers also bought candles within 2 weeks\n- Projected uplift: **+₹1.8L/month** | AOV boost: **+₹412**\n\n---\n\n**Bundle 2: \"Perfect Gift\" Box** (Best for Festivals)\n- Ceramic Mug Set (₹680) + Artisan Coffee Blend (₹450) + Organic Spice Kit (₹320)\n- **Bundle Price: ₹1,299** (save ₹151)\n- **Why:** Coffee + mug is the #1 co-purchase pattern (28% overlap)\n- Projected uplift: **+₹1.2L/month** | Gift season multiplier: 3x\n\n---\n\n**Bundle 3: \"Fashion Forward\" Combo** (Highest Margin)\n- Ethnic Fusion Dress (₹1,499) + Silk Hair Scrunchie (₹249)\n- **Bundle Price: ₹1,599** (save ₹149)\n- **Why:** Accessory add-on increases fashion AOV by 18%\n- Projected uplift: **+₹94,000/month** | Margin: 68%\n\n---\n\n**Bundle 4: \"Artisan Home\" Set** (New Launch Opportunity)\n- Handwoven Table Runner (₹1,200) + Ceramic Mug Set (₹680) + Handmade Soy Candle (₹420)\n- **Bundle Price: ₹1,999** (save ₹301)\n- **Why:** Home decor buyers spend 2.1x more per session\n- Projected uplift: **+₹86,000/month**\n\n---\n\n**Impact Summary:**\n| Metric | Current | With Bundles | Change |\n|--------|---------|-------------|--------|\n| Average Order Value | ₹1,392 | ₹1,780 | **+28%** |\n| Revenue/Month | ₹8.52L | ₹10.8L | **+27%** |\n| Customer Satisfaction | 4.6 | 4.8 (est.) | +4% |\n\n> **Quick Win:** Start with Bundle 1 (Self-Care Sunday) — it has the highest purchase correlation and the best margin.\n\nWant me to create product listing pages for any of these bundles?",

  'What is the best time to post on Instagram?':
    "I've analyzed your audience activity and engagement patterns:\n\n## Optimal Posting Schedule — Your Audience\n\n**Best Times by Day:**\n\n| Day | Best Time | 2nd Best | Engagement Rate | Why |\n|-----|:-:|:-:|:-:|-----|\n| Monday | **6:30 PM** | 11:00 AM | 9.2% | Post-work browsing peak |\n| Tuesday | **7:00 PM** | 12:30 PM | 10.1% | Highest engagement day |\n| Wednesday | **6:00 PM** | 10:00 AM | 8.8% | Mid-week shopping mood |\n| Thursday | **7:30 PM** | 1:00 PM | 8.4% | Pre-weekend planning |\n| Friday | **8:00 PM** | 11:30 AM | 7.9% | Evening wind-down |\n| Saturday | **11:00 AM** | 5:00 PM | 11.3% | Weekend leisure peak |\n| Sunday | **12:00 PM** | 4:00 PM | 9.8% | Relaxed Sunday browsing |\n\n---\n\n**Your Top Performing Content by Time:**\n\n| Time Slot | Content Type | Avg. Engagement | Best Performer |\n|-----------|-------------|:-:|----------------|\n| 10-12 AM | Product shots | 6.2% | Coffee Blend flat lay |\n| 12-2 PM | Educational | 7.8% | \"How to style\" carousel |\n| 5-7 PM | Reels & Stories | **11.4%** | BTS weaving reel |\n| 7-9 PM | User content | **12.1%** | Customer unboxing |\n\n**Key Insights:**\n1. **Saturday 11 AM** is your golden slot — 11.3% avg. engagement (2.4x weekday average)\n2. **Reels posted 6-8 PM** get 67% more saves than morning posts\n3. **Stories at 10 AM** have 2,400 avg. views (your best story window)\n4. **Avoid posting 2-4 PM** — your audience drops off significantly\n\n> **Your audience is primarily:** Women 22-35, metro cities, most active during evening commute and weekend mornings.\n\n> **Vs. Industry Average:** Your best times are 30 min later than category average — your audience is slightly night-owl leaning.\n\nWant me to auto-schedule your content calendar based on these optimal times?",

  'Which customers are likely to buy again?':
    "Here's your customer repeat purchase intelligence:\n\n## Repeat Purchase Prediction\n\n**High Probability (>75% likely to buy again within 30 days):**\n\n| Customer | Last Purchase | Spent | Products | Probability | Suggested Action |\n|----------|:---:|:---:|:---:|:-:|--|\n| Deepak R. | 5 days ago | ₹3,400 | Candle, Oil | **92%** | Send new arrivals WhatsApp |\n| Priya D. | 8 days ago | ₹2,100 | Face Oil x2 | **88%** | Offer subscription (10% off) |\n| Sneha P. | 12 days ago | ₹4,800 | Dress, Kurti | **85%** | Show matching accessories |\n| Rahul M. | 3 days ago | ₹899 | Kurti | **82%** | Cross-sell coffee blend |\n| Neha R. | 7 days ago | ₹1,200 | Table Runner | **78%** | Send mug set recommendation |\n\n**At Risk (haven't purchased in 30-60 days):**\n\n| Customer | Last Purchase | Days Since | Lifetime Value | Win-Back Action |\n|----------|:---:|:-:|:---:|--|\n| Kavita M. | Jan 5 | 40 days | ₹8,200 | 15% discount code |\n| Amit S. | Jan 12 | 33 days | ₹5,600 | \"We miss you\" WhatsApp |\n| Sunita K. | Dec 28 | 48 days | ₹3,400 | New collection preview |\n\n---\n\n**Customer Segments Overview:**\n\n| Segment | Count | Avg. LTV | Repeat Rate | Strategy |\n|---------|:---:|:---:|:---:|----------|\n| VIP (₹5K+ spent) | 48 | ₹8,200 | 68% | Exclusive drops, early access |\n| Regular (₹2K-5K) | 156 | ₹3,100 | 42% | Loyalty program, bundles |\n| One-time (<₹2K) | 408 | ₹1,200 | 12% | Retargeting, discount nudge |\n\n> **Revenue at Risk:** ₹47,200 from 3 at-risk high-value customers. A simple WhatsApp message can recover 60% of this.\n\n> **Opportunity:** Converting just 10% of one-time buyers to repeat = **+₹4.9L/year** in revenue.\n\nWant me to create personalized win-back messages for the at-risk customers?",

  // ============================================
  // PROACTIVE AI DAILY BRIEFINGS (#16)
  // ============================================

  'Give me my daily briefing':
    "## Good morning! Here's your daily business briefing:\n\n### Yesterday's Highlights — Feb 13, 2025\n\n**Revenue: ₹32,400** (+8% vs daily average)\n\n| Metric | Yesterday | 7-Day Avg | Status |\n|--------|:-:|:-:|--------|\n| Orders | 24 | 21 | Above avg |\n| Revenue | ₹32,400 | ₹30,000 | +8% |\n| New Customers | 8 | 6 | +33% |\n| Messages | 18 | 22 | -18% |\n| AI Auto-Replies | 14 | 17 | On track |\n\n---\n\n### 3 Things That Need Your Attention\n\n**1. Ethnic Fusion Dress — Stock Critical**\n- Only 15 units left (3.6 days at current pace)\n- Lost 2 sales yesterday due to size L stockout\n- **Action:** Reorder today to avoid ₹25K+ lost revenue\n\n**2. New Creator Application**\n- Riya Patel (52K followers, 11% engagement, Mumbai)\n- Specializes in sustainable fashion — perfect brand fit\n- **Action:** Review her portfolio and respond within 24h\n\n**3. Campaign #51 Milestone**\n- Printed Cotton Kurti campaign crossed ₹4,200 in sales\n- ROI now at 2.8x — approaching auto-extend threshold\n- **Action:** No action needed, performing well\n\n---\n\n### Today's Opportunities\n\n- **Valentine's Day!** Post the \"Gift for Her\" bundle on Instagram by 10 AM (peak gifting search time)\n- **Ananya Shah** is posting her Kurti reel today at 6 PM — prepare for traffic spike\n- **WhatsApp broadcast:** 2,400 subscribers haven't been messaged this week\n\n### Weekly Progress: **₹1,82,000 / ₹2,50,000 target** (73%)\n\n> You're on track for your best month ever! Last month was ₹6.84L — you're already at ₹5.68L with 14 days left.\n\nAnything specific you'd like to dive deeper into?",

  'Set a business goal':
    "Let's set up your business goals! Here's what I'd recommend based on your growth trajectory:\n\n## Goal Setting Dashboard\n\n**Current Monthly Performance:**\n- Revenue: ₹8.52L (Feb, on track)\n- Orders: ~612\n- New Customers: ~180\n- Repeat Rate: 34%\n\n---\n\n**Suggested Goals for March 2025:**\n\n### Revenue Goal\n| Target Level | Amount | Growth | Difficulty |\n|-------------|--------|--------|:---:|\n| Conservative | ₹9.0L | +5.6% | Easy |\n| **Recommended** | ₹10.0L | **+17.4%** | Medium |\n| Stretch | ₹12.0L | +40.8% | Hard |\n\n### Supporting Goals\n\n| Goal | Target | Current | Gap |\n|------|:---:|:---:|:---:|\n| Monthly Orders | 720 | 612 | +108 |\n| New Customers | 250 | 180 | +70 |\n| AOV | ₹1,500 | ₹1,392 | +₹108 |\n| Repeat Purchase Rate | 40% | 34% | +6% |\n| Creator Partnerships | 8 | 5 | +3 |\n\n---\n\n**Milestones I'll Track:**\n\n-  **₹2.5L** — Week 1 target (25% of goal)\n-  **₹5.0L** — Mid-month checkpoint\n-  **₹7.5L** — Week 3 (time to push if behind)\n-  **₹10.0L** — Monthly goal achieved!\n-  **₹12.0L** — Stretch goal unlocked!\n\n**I'll nudge you with:**\n- Daily morning briefing with progress %\n- Mid-week check-in (are you on track?)\n- Real-time celebration when you hit milestones!\n- Alert if you fall below pace\n\n> **Historical Context:** Businesses on Equator that set monthly goals grow 2.1x faster than those without. Your growth rate suggests ₹10L is very achievable!\n\nWhich revenue target should I lock in?",

  // ============================================
  // CUSTOMER INTELLIGENCE & SEGMENTATION (#6)
  // ============================================

  'Who are my top customers?':
    "Here's your customer intelligence report:\n\n## Top 10 Customers by Lifetime Value\n\n| Rank | Customer | LTV | Orders | Avg. Order | Last Purchase | Segment |\n|:---:|----------|:-:|:-:|:-:|:---:|---|\n| 1 | Kavita M. | ₹12,400 | 8 | ₹1,550 | 40 days ago | VIP |\n| 2 | Sneha P. | ₹9,800 | 6 | ₹1,633 | 12 days ago | VIP |\n| 3 | Deepak R. | ₹8,600 | 7 | ₹1,229 | 5 days ago | VIP |\n| 4 | Priya D. | ₹7,200 | 5 | ₹1,440 | 8 days ago | VIP |\n| 5 | Amit S. | ₹5,600 | 4 | ₹1,400 | 33 days ago | Regular |\n| 6 | Rahul M. | ₹4,800 | 4 | ₹1,200 | 3 days ago | Regular |\n| 7 | Neha R. | ₹4,200 | 3 | ₹1,400 | 7 days ago | Regular |\n| 8 | Meera K. | ₹3,800 | 3 | ₹1,267 | 15 days ago | Regular |\n| 9 | Sunita K. | ₹3,400 | 2 | ₹1,700 | 48 days ago | At Risk |\n| 10 | Vikram N. | ₹3,200 | 2 | ₹1,600 | 21 days ago | Regular |\n\n---\n\n**Customer Segment Breakdown:**\n\n| Segment | Customers | Revenue Share | Avg. LTV | Behavior |\n|---------|:-:|:-:|:-:|----------|\n| VIP | 48 (8%) | 42% | ₹8,200 | Buy monthly, try new products |\n| Regular | 156 (25%) | 35% | ₹3,100 | Buy every 45 days, category loyal |\n| Occasional | 204 (33%) | 16% | ₹1,800 | Buy 2-3 times, deal-driven |\n| One-time | 204 (33%) | 7% | ₹1,200 | Single purchase, need nurturing |\n\n**Key Insights:**\n1. **Top 8% of customers** (VIPs) drive **42% of your revenue**\n2. **Kavita M.** is your #1 customer but hasn't purchased in 40 days — she's at risk!\n3. **Deepak R.** is your most frequent buyer (7 orders) — great candidate for ambassador program\n4. **Average LTV gap:** VIP (₹8,200) vs One-time (₹1,200) — 6.8x difference\n\n> **Quick Win:** Sending a personalized WhatsApp to your top 10 customers with early access to new products can generate ₹45,000+ in 48 hours.\n\nWant me to create VIP-specific campaigns or win-back messages for at-risk customers?",

  'Which customers are likely to churn?':
    "Here's your churn risk analysis:\n\n## Customer Churn Prediction\n\n**High Risk (>70% churn probability):**\n\n| Customer | Days Silent | LTV | Churn Risk | Revenue at Risk | Recommended Action |\n|----------|:-:|:-:|:-:|:-:|--|\n| Kavita M. | 40 days | ₹12,400 | **89%** | ₹4,200 | Personal call + 20% VIP offer |\n| Sunita K. | 48 days | ₹3,400 | **85%** | ₹1,200 | \"We miss you\" + new arrivals |\n| Amit S. | 33 days | ₹5,600 | **72%** | ₹1,800 | Exclusive early access |\n\n**Medium Risk (40-70%):**\n\n| Customer | Days Silent | LTV | Churn Risk | Action |\n|----------|:-:|:-:|:-:|--|\n| Vikram N. | 21 days | ₹3,200 | **55%** | Product recommendation |\n| Meera K. | 15 days | ₹3,800 | **42%** | Review request + coupon |\n\n---\n\n**Churn Analysis Summary:**\n\n| Risk Level | Customers | Total LTV at Risk | Recovery Rate |\n|:---:|:-:|:-:|:-:|\n| High | 18 | ₹1,24,000 | 35% with outreach |\n| Medium | 42 | ₹98,000 | 55% with outreach |\n| Low | 552 | — | 90% retained naturally |\n\n**Why Customers Churn:**\n1. **No follow-up** after first purchase (45% of churned)\n2. **Price sensitivity** — found cheaper alternatives (22%)\n3. **Product issues** — quality or fit problems (18%)\n4. **Shipping delays** — bad delivery experience (15%)\n\n**Recovery Playbook:**\n- **Day 21:** Auto-send product recommendations via WhatsApp\n- **Day 30:** \"We miss you\" message + 10% discount\n- **Day 45:** Personal call from business owner + 15% VIP offer\n- **Day 60:** Final win-back attempt — 20% + free shipping\n\n> **If you act now:** Recovering just the 3 high-risk customers = **₹7,200 in prevented revenue loss** this quarter.\n\nShall I draft personalized win-back messages for each at-risk customer?",

  // ============================================
  // CONTENT GENERATION STUDIO (#7)
  // ============================================

  'Generate Instagram captions for my products':
    "Here are AI-generated captions for your top products:\n\n## Instagram Captions — Ready to Post\n\n---\n\n**1. Artisan Coffee Blend — Reel Caption:**\n\n> \"That first sip hits different when it's handcrafted.\n>\n> Our Artisan Coffee Blend: Single-origin beans, slow-roasted to perfection. Bold, smooth, and made for mornings that matter.\n>\n> ₹450 for 250g of pure happiness.\n> \n> Drop a if you need this in your morning routine.\n>\n> #ArtisanCoffee #CoffeeLover #MadeInIndia #SpecialtyCoffee #MorningRitual #CoffeeAddict #SlowLiving #D2C\"\n\n**Predicted Engagement: 9.2%** (2.1x your avg)\n\n---\n\n**2. Ethnic Fusion Dress — Carousel Caption:**\n\n> \"When tradition meets trend.\n>\n> Our Ethnic Fusion Dress is proof that you don't have to choose between comfort and style. Indo-western silhouette. Festive-ready. Everyday wearable.\n>\n> 5 ways to style it → Swipe to see your favorite!\n>\n> Tag someone who needs this in their wardrobe.\n>\n> #EthnicFusion #IndoWestern #FestiveWear #IndianFashion #D2CBrand #StyleInspo #OOTD #FashionIndia\"\n\n**Predicted Engagement: 8.6%**\n\n---\n\n**3. Handmade Soy Candle — Story + Post Caption:**\n\n> \"Light it. Breathe in. Let go.\n>\n> Natural soy wax. Essential oils only. 40+ hours of calm in every candle.\n>\n> Perfect for: Date nights, self-care Sundays, or just because you deserve it.\n>\n> Tap the link to bring the warmth home.\n>\n> #SoyCandles #Handmade #SelfCare #HomeDecor #ArtisanMade #NaturalLiving #CandleLover\"\n\n**Predicted Engagement: 7.8%**\n\n---\n\n**Hashtag Strategy:**\n- Mix of broad (100K+ posts) and niche (10K-50K posts)\n- 8 hashtags per post (optimal for your follower count)\n- Rotated to avoid shadowban\n\n> **Pro tip:** Posts with questions in captions (\"Drop a \" or \"Tag someone\") get 3.2x more comments in your niche.\n\nWant me to generate captions for more products or create a full week's content batch?",

  'Write a reel script for my product':
    "Here's a ready-to-shoot reel script:\n\n## Reel Script — Artisan Coffee Blend (30 seconds)\n\n---\n\n**Hook (0-3 seconds):**\n\"POV: Your morning coffee costs less than ₹15 per cup but tastes like a ₹500 café brew.\"\n\n*Visual: Close-up of coffee beans being poured into grinder. ASMR sound.*\n\n---\n\n**Build (3-15 seconds):**\n\n| Timestamp | Visual | Text Overlay |\n|:-:|--------|----|\n| 3-5s | Hands opening the bag | \"Single-origin. Slow-roasted.\" |\n| 5-8s | Pour into french press | \"No shortcuts. No artificial anything.\" |\n| 8-12s | Hot water pouring (steam) | \"Just pure, honest coffee.\" |\n| 12-15s | Stirring slowly | \"Made by artisans who care.\" |\n\n---\n\n**Payoff (15-25 seconds):**\n\n| Timestamp | Visual | Text Overlay |\n|:-:|--------|----|\n| 15-18s | First sip + reaction | \"That first sip though...\" |\n| 18-22s | Cozy morning setup | \"Your new morning ritual.\" |\n| 22-25s | Product beauty shot | \"Artisan Coffee Blend — ₹450\" |\n\n---\n\n**CTA (25-30 seconds):**\n\"Link in bio. Your mornings will thank you.\"\n\n*Visual: Logo + product shot with warm filter*\n\n---\n\n**Production Notes:**\n- **Trending Audio:** Use \"Morning\" by ODESZA (trending in lifestyle)\n- **Duration:** 28-32 seconds (sweet spot for completion rate)\n- **Lighting:** Natural morning light, warm tones\n- **Style:** Aesthetic, calming, ASMR elements\n\n**Expected Performance:**\n- Views: 15K-25K (based on your account growth)\n- Saves: 400+ (high save rate for recipe/lifestyle content)\n- Profile visits: 800+\n\n> **Scheduling:** Post Tuesday or Saturday 6-7 PM for maximum reach.\n\nWant me to create scripts for your other products or adapt this for Stories?",

  // ============================================
  // REAL-TIME ALERTS & MONITORING (#9)
  // ============================================

  'Set up alerts for my business':
    "Here are the smart alerts I recommend for your business:\n\n## Business Alert Configuration\n\n### Active Alerts (Currently On)\n\n| Alert | Trigger | Channel | Status |\n|-------|---------|---------|:---:|\n| Low Stock | Product < 10 units | WhatsApp + App | Active |\n| New Order | Any new order | App notification | Active |\n| AI Confidence Low | < 70% confidence | WhatsApp | Active |\n| Campaign Milestone | Every ₹10K revenue | App notification | Active |\n\n### Recommended New Alerts\n\n**1. Sales Spike Detection** (High Priority)\n- Trigger: Sales +50% above daily average within 4 hours\n- Why: Identify viral moments to boost with ads immediately\n- Channel: WhatsApp + Push notification\n\n**2. Negative Sentiment Alert** (High Priority)\n- Trigger: 3+ negative messages in 1 hour\n- Why: Catch quality issues before they become PR problems\n- Channel: WhatsApp + Email\n\n**3. Creator Post Performance** (Medium Priority)\n- Trigger: Creator content gets 10K+ views in first hour\n- Why: Boost viral creator content with paid ads immediately\n- Channel: App notification\n\n**4. Competitor Price Change** (Medium Priority)\n- Trigger: Competitor drops price on similar product\n- Why: Stay competitive, react quickly\n- Channel: Daily digest\n\n**5. Revenue Goal Tracker** (Medium Priority)\n- Trigger: Daily progress vs monthly goal\n- Why: Stay motivated, catch shortfalls early\n- Channel: Morning WhatsApp briefing at 9 AM\n\n**6. Stockout Prevention** (High Priority)\n- Trigger: Predicted stockout within 5 days based on sales velocity\n- Why: Prevent lost sales (avg. ₹12K per stockout incident)\n- Channel: WhatsApp + Email\n\n---\n\n**Alert Summary:**\n- 4 currently active\n- 6 recommended to enable\n- Estimated value of proactive alerts: **₹45,000/month** in prevented losses + captured opportunities\n\n> **Quick Start:** I recommend enabling Sales Spike Detection and Stockout Prevention first — these have the highest ROI.\n\nWhich alerts would you like me to turn on?",

  // ============================================
  // COMPETITIVE INTELLIGENCE (#2) — Enhanced
  // ============================================

  'How does my pricing compare to competitors?':
    "Here's your competitive pricing analysis:\n\n## Pricing Comparison — Your Category\n\n**Fashion (Ethnic Wear):**\n\n| Product | Your Price | Khaadi Threads | FabIndia | Okhai | Market Avg. | Your Position |\n|---------|:-:|:-:|:-:|:-:|:-:|:---:|\n| Cotton Kurti | ₹899 | ₹1,200 | ₹1,499 | ₹950 | ₹1,137 | **21% below avg** |\n| Fusion Dress | ₹1,499 | ₹2,200 | ₹2,800 | ₹1,800 | ₹2,075 | **28% below avg** |\n| Silk Scrunchie | ₹249 | ₹350 | — | ₹299 | ₹299 | **17% below avg** |\n\n**Food & Beverage:**\n\n| Product | Your Price | Blue Tokai | Sleepy Owl | Market Avg. | Position |\n|---------|:-:|:-:|:-:|:-:|:---:|\n| Coffee Blend | ₹450 | ₹550 | ₹499 | ₹500 | **10% below avg** |\n| Spice Kit | ₹320 | — | — | ₹380 | **16% below avg** |\n\n---\n\n**Key Findings:**\n\n1. **You're underpriced across all categories** by 10-28%\n2. Your **quality ratings (4.6)** are higher than all competitors\n3. Despite lower prices, your **margins are healthy** (31.8%)\n\n**Price Optimization Opportunities:**\n\n| Product | Current | Suggested | Revenue Impact | Risk |\n|---------|:-:|:-:|:---:|:---:|\n| Ethnic Fusion Dress | ₹1,499 | ₹1,699 | **+₹48,000/mo** | Low |\n| Cotton Kurti | ₹899 | ₹999 | **+₹42,000/mo** | Low |\n| Coffee Blend | ₹450 | ₹499 | **+₹14,000/mo** | Medium |\n\n**Total Potential Revenue Uplift: ₹1,04,000/month** without losing customers\n\n> **Why it's safe:** Your customer satisfaction (4.6) is the highest in category. Price-sensitive customers are only 18% of your base. The rest buy for quality and brand.\n\n> **A/B Test Suggestion:** Increase Fusion Dress to ₹1,699 for 2 weeks. If conversion drops <5%, make it permanent.\n\nWant me to set up a price A/B test or show the full competitive dashboard?",

  'What are trending products in my category?':
    "Here's what's trending in your categories right now:\n\n## Market Trends Report — February 2025\n\n### Fashion (Your Primary Category)\n\n**Trending Products:**\n\n| Trend | Growth | Platforms | Your Opportunity |\n|-------|:---:|-----------|------------------|\n| Block print co-ords | **+145%** | Instagram, Pinterest | Launch co-ord set |\n| Sustainable denim | **+89%** | Instagram Reels | N/A (not your niche) |\n| Crochet accessories | **+120%** | TikTok, Instagram | Add crochet bags |\n| Ajrakh print kurtas | **+67%** | Instagram | You already sell prints |\n| Indo-western jumpsuits | **+98%** | Myntra, Instagram | High potential |\n\n**Search Volume Spikes:**\n- \"Cotton kurta set\" — +78% this month\n- \"Handloom saree\" — +156% (wedding season)\n- \"Sustainable fashion India\" — +45% (growing steadily)\n\n---\n\n### Food & Beverage\n\n| Trend | Growth | Your Play |\n|-------|:---:|----------|\n| Single-origin coffee | **+52%** | Your Coffee Blend is perfectly positioned |\n| Immunity spice mixes | **+134%** | Adapt Spice Kit messaging to immunity angle |\n| Artisan chocolate | **+78%** | New product opportunity |\n| Cold brew concentrate | **+96%** | Summer extension of your coffee line |\n\n---\n\n### Home & Living\n\n| Trend | Growth | Your Play |\n|-------|:---:|----------|\n| Handmade pottery | **+112%** | Your Ceramic Mugs match this trend |\n| Linen home textiles | **+67%** | Expand Table Runner collection |\n| Aromatherapy products | **+89%** | Bundle candles with essential oils |\n\n---\n\n**Immediate Actions:**\n\n1. **Reposition Coffee Blend** as \"single-origin\" in all marketing (+52% trend match)\n2. **Add \"immunity\" keyword** to Spice Kit description (+134% search growth)\n3. **Launch block print co-ord set** — highest fashion trend with your existing supply chain\n\n> **Revenue Potential from Trend Alignment:** +₹2.4L/quarter by riding just the top 3 trends.\n\nWant me to create marketing content aligned with these trends?",

  // ============================================
  // MULTI-PLATFORM INTELLIGENCE (#8)
  // ============================================

  'Which platform gives me the best ROI?':
    "Here's your cross-platform performance analysis:\n\n## Platform ROI Comparison\n\n| Platform | Revenue | Spend | ROI | Conversion | Avg. Order | Trend |\n|----------|:-:|:-:|:-:|:-:|:-:|:---:|\n| **Instagram** | ₹4,26,000 | ₹52,000 | **8.2x** | 2.8% | ₹1,420 | +32% |\n| **WhatsApp** | ₹2,13,000 | ₹8,000 | **26.6x** | 14% | ₹1,380 | +45% |\n| **Direct Website** | ₹1,28,000 | ₹12,000 | **10.7x** | 3.2% | ₹1,520 | +12% |\n| **Creator Links** | ₹85,000 | ₹28,000 | **3.0x** | 1.8% | ₹1,180 | +67% |\n\n---\n\n**The Verdict:**\n\n**WhatsApp is your most efficient channel** — 26.6x ROI with almost no ad spend. But **Instagram drives the most total revenue** (50% of sales).\n\n---\n\n**Platform Deep Dive:**\n\n**Instagram (Volume King):**\n- 50% of revenue, growing 32%\n- Best for: Discovery, brand building, new customers\n- Weakness: High cost per acquisition (₹185/customer)\n- Optimize: Focus on Reels (4x better than static posts)\n\n**WhatsApp (Efficiency King):**\n- 25% of revenue, growing 45% (fastest!)\n- Best for: Repeat customers, direct sales, trust\n- Strength: 14% conversion rate (5x higher than Instagram!)\n- Optimize: Increase broadcast frequency to 3x/week\n\n**Direct Website (Quality King):**\n- 15% of revenue, highest AOV (₹1,520)\n- Best for: High-value customers, premium products\n- Optimize: SEO for long-tail keywords (\"handwoven kurta online\")\n\n**Creator Links (Growth King):**\n- 10% of revenue, growing 67% (biggest growth!)\n- Best for: New audience acquisition, brand trust\n- Optimize: Shift from flat-fee to commission model (better ROI)\n\n---\n\n**Recommended Budget Reallocation:**\n\n| Platform | Current Budget | Suggested | Why |\n|----------|:---:|:---:|-----|\n| Instagram | ₹52,000 | ₹48,000 | Slight trim, focus on Reels only |\n| WhatsApp | ₹8,000 | ₹15,000 | Double down on highest ROI channel |\n| Direct | ₹12,000 | ₹12,000 | Maintain SEO investment |\n| Creator Links | ₹28,000 | ₹25,000 | Switch to commission-based model |\n\n**Projected Impact: +₹68,000/month** from reallocation alone.\n\nWant me to implement this budget reallocation or dive deeper into any platform?",

  // ============================================
  // LEARNING & EDUCATION MODE (#10)
  // ============================================

  'Explain ROI like I am a beginner':
    "## What is ROI? A Simple Explanation\n\nThink of ROI like this:\n\n> You give me ₹100. I give you back ₹300.\n> Your ROI is **3x** (or 200% profit).\n\n**The Formula:**\n```\nROI = Revenue ÷ Cost\n\nExample from your business:\n- Silk Kurta Campaign spent: ₹18,000\n- Revenue earned: ₹73,800\n- ROI = 73,800 ÷ 18,000 = 4.1x\n```\n\n**What \"Good ROI\" Looks Like:**\n\n| ROI | Meaning | Your Campaigns |\n|:-:|---------|:---:|\n| < 1x | Losing money | None! |\n| 1x-2x | Breaking even | Spice Kit (1.8x) |\n| 2x-3x | Healthy profit | Coffee Blend (2.4x) |\n| 3x-5x | Great performance | **Kurti (4.1x)** |\n| 5x+ | Exceptional | Rare, but possible |\n\n**Your Best & Worst:**\n- Best ROI: Silk Kurta Campaign — **4.1x** (every ₹1 spent → ₹4.10 back)\n- Worst ROI: Coffee Blend — **1.8x** (still profitable, but room to improve)\n\n**Why It Matters for Your Business:**\n- With ₹1L monthly marketing budget\n- At 3x ROI → ₹3L revenue\n- At 4x ROI → ₹4L revenue\n- That **₹1L difference** comes from the same spend!\n\n**Simple Rule:** Always aim for 3x+ ROI on campaigns. Below 2x? Time to optimize or pause.\n\n> **Your Overall ROI: 3.2x** — This is above industry average (2.5x). You're doing great!\n\nWant me to explain any other business concept? I can break down CAC, LTV, ROAS, or conversion rates!",

  'Teach me Instagram marketing basics':
    "## Instagram Marketing 101 — For D2C Brands\n\nLet's break this down into what actually matters for your business:\n\n---\n\n### 1. The 3 Content Types That Work\n\n| Type | Purpose | Your Best Bet | Frequency |\n|------|---------|---------------|:-:|\n| **Reels** (15-30s) | Reach new people | BTS, styling, unboxing | 3-4x/week |\n| **Carousels** (5-8 slides) | Educate & save | Styling guides, tips | 2x/week |\n| **Stories** | Build trust | Polls, Q&A, daily updates | Daily |\n\n**The 80/20 Rule:**\n- 80% content (value, entertainment, education)\n- 20% selling (product posts, offers, CTA)\n\n> **Your insight:** Your BTS content gets **2.3x more engagement** than product shots. Show the craft, not just the product.\n\n---\n\n### 2. The Perfect Post Formula\n\n```\n [Hook] — Stop the scroll (first 3 seconds)\n [Value] — Give them something useful\n [CTA] — Tell them what to do next\n```\n\n**Example for your Coffee Blend:**\n- Hook: \"Your ₹15 morning coffee is better than Starbucks\"\n- Value: Show the brewing process, origin story\n- CTA: \"Link in bio to try it yourself\"\n\n---\n\n### 3. Hashtag Strategy\n\n| Category | Examples | Purpose |\n|----------|---------|----------|\n| Branded (1-2) | #YourBrandName | Build brand recognition |\n| Niche (3-4) | #ArtisanCoffeeIndia | Reach your target audience |\n| Broad (2-3) | #CoffeeLover | Maximum discovery |\n| Total per post | **6-8 hashtags** | Algorithm sweet spot |\n\n---\n\n### 4. What's Working Right Now (Feb 2025)\n\n- **Talking head reels** (founder sharing story) → +45% reach\n- **Before/after transformations** → +67% saves\n- **\"Day in the life\" content** → +38% engagement\n- **Customer testimonial screenshots** → +52% trust signals\n\n---\n\n### 5. Your Quick Wins\n\n1. Post Reels at **6-8 PM** (your audience peak time)\n2. Use **questions in captions** (3.2x more comments)\n3. Reply to **every comment** within 1 hour (+40% algorithm boost)\n4. Share **customer photos** in Stories (free content + social proof)\n\n> **Your Growth Potential:** With consistent posting (5x/week), you can reach 50K followers within 90 days. You're at 32K now.\n\nWant me to create a 30-day Instagram growth plan for your brand?",

  // ============================================
  // ADVANCED QUERYING & DATA EXPLORATION (#14)
  // ============================================

  'Show me sales by city':
    "Here's your geographical sales breakdown:\n\n## Sales by City — Last 30 Days\n\n| Rank | City | Revenue | Orders | AOV | Growth | Top Product |\n|:---:|------|:-:|:-:|:-:|:-:|----|\n| 1 | Mumbai | ₹2,38,560 | 172 | ₹1,387 | +28% | Ethnic Fusion Dress |\n| 2 | Delhi NCR | ₹1,87,440 | 135 | ₹1,388 | +22% | Printed Cotton Kurti |\n| 3 | Bangalore | ₹1,53,360 | 110 | ₹1,394 | +35% | Artisan Coffee Blend |\n| 4 | Pune | ₹1,02,240 | 73 | ₹1,400 | +18% | Ayurvedic Face Oil |\n| 5 | Hyderabad | ₹68,160 | 49 | ₹1,391 | +42% | Handmade Soy Candle |\n| 6 | Chennai | ₹42,600 | 31 | ₹1,374 | +15% | Organic Spice Kit |\n| 7 | Kolkata | ₹34,080 | 24 | ₹1,420 | +8% | Silk Hair Scrunchie |\n| 8 | Jaipur | ₹25,560 | 18 | ₹1,420 | +55% | Handwoven Table Runner |\n\n---\n\n**Key Insights:**\n\n1. **Mumbai dominates** with 28% of total revenue — your home market advantage\n2. **Hyderabad growing fastest** (+42%) — untapped potential\n3. **Jaipur is a surprise** — +55% growth, strong artisan product demand\n4. **Bangalore loves coffee** — your Coffee Blend is #1 product there\n\n**Regional Preferences:**\n- North (Delhi, Jaipur): Fashion-first (Kurti, Dress)\n- West (Mumbai, Pune): Diverse basket (highest AOV)\n- South (Bangalore, Hyderabad, Chennai): Food & Wellness\n- East (Kolkata): Accessories & Crafts\n\n> **Opportunity:** Hyderabad and Jaipur are growing 2x faster than your average. A ₹5,000 targeted Instagram campaign in these cities could generate ₹40,000+ in new revenue.\n\nWant me to create city-specific marketing strategies?",

  // ============================================
  // EXPORT & SHARING ENHANCEMENTS (#20)
  // ============================================

  'Create a PDF report for my business':
    "I'll generate a comprehensive business report for you:\n\n## Business Report — February 2025\n**Equator Intelligence Report | Prepared for Demo User**\n\n---\n\n**Executive Summary:**\n- Monthly Revenue: ₹8,52,000 (+24.6% MoM)\n- Net Profit: ₹2,71,320 (31.8% margin)\n- Orders: 612 (+25.2% MoM)\n- Customer Satisfaction: 4.6/5.0\n- Active Campaigns: 4 (avg. ROI 3.2x)\n\n---\n\n**Key Metrics at a Glance:**\n\n| Metric | This Month | Last Month | Change |\n|--------|:-:|:-:|:---:|\n| Revenue | ₹8.52L | ₹6.84L | +24.6% |\n| Orders | 612 | 489 | +25.2% |\n| New Customers | 180 | 142 | +26.8% |\n| Repeat Rate | 34% | 31% | +3pp |\n| AOV | ₹1,392 | ₹1,399 | -0.5% |\n| Creator ROI | 3.2x | 2.8x | +14.3% |\n\n**Top 5 Products, Top 5 Cities, Campaign Performance, Creator Analysis** — All included.\n\n---\n\n**Report Formats Available:**\n\n| Format | Best For | Status |\n|--------|----------|:---:|\n| PDF with charts | Investors, partners | Ready |\n| Excel spreadsheet | Detailed analysis | Ready |\n| WhatsApp summary | Quick share with team | Ready |\n| Presentation slides | Meetings, pitches | Ready |\n\n**Scheduled Reports:**\n- Weekly summary → Every Monday 9 AM (WhatsApp)\n- Monthly detailed → 1st of every month (Email + PDF)\n- Campaign reports → On completion (App notification)\n\n> **Share Options:** I can send this report via WhatsApp to your team, email it to investors, or create a public dashboard link.\n\nWhich format would you like, and who should I send it to?",

  // ============================================
  // ADVANCED CREATOR INTELLIGENCE (#17)
  // ============================================

  'Analyze creator performance in detail':
    "Here's your deep-dive creator intelligence report:\n\n## Creator Performance Analysis\n\n### Creator Scorecard\n\n| Creator | Score | Revenue | ROI | Reliability | Content Quality | Audience Fit |\n|---------|:---:|:-:|:-:|:-:|:-:|:-:|\n| Ananya Shah | **94** | ₹42,100 | 4.1x | 98% | Excellent | 92% match |\n| Aisha Khan | **87** | ₹28,400 | 3.2x | 95% | Very Good | 88% match |\n| Kavita Sharma | **82** | ₹24,800 | 2.8x | 100% | Good | 84% match |\n| Meera Joshi | **79** | ₹22,100 | 2.6x | 90% | Good | 80% match |\n| Sneha Mehta | **76** | ₹18,600 | 2.4x | 92% | Good | 82% match |\n| Divya Nair | **71** | ₹12,400 | 2.0x | 88% | Average | 76% match |\n\n---\n\n**Creator Deep Dive: Ananya Shah (Top Performer)**\n\n| Metric | Value | vs. Average |\n|--------|-------|:---:|\n| Followers | 45K | +50% |\n| Engagement Rate | 8.2% | +62% |\n| Avg. Reel Views | 52K | +73% |\n| Conversion Rate | 2.8% | +87% |\n| Avg. Revenue/Post | ₹14,033 | +94% |\n| Content Turnaround | 3 days | Same |\n| Brief Compliance | 98% | +15% |\n| Audience Demographics | Women 22-32, Metro | Perfect fit |\n\n**Authenticity Score: 97%** (No fake followers detected)\n\n---\n\n**Creator Fraud Check:**\n\n| Creator | Fake Followers | Engagement Bot Risk | Verdict |\n|---------|:-:|:-:|:---:|\n| Ananya Shah | 2.1% | Low | Authentic |\n| Aisha Khan | 3.4% | Low | Authentic |\n| Kavita Sharma | 1.8% | Very Low | Authentic |\n| Meera Joshi | 5.2% | Medium | Monitor |\n| Sneha Mehta | 2.9% | Low | Authentic |\n| Divya Nair | 8.1% | Medium | Review |\n\n> **Alert:** Divya Nair has 8.1% suspected fake followers. Her actual reach may be 15% lower than reported. Consider adjusting her rate.\n\n**Negotiation Guide:**\n\n| Creator | Current Rate | Fair Market Rate | Recommendation |\n|---------|:-:|:-:|---|\n| Ananya Shah | ₹8,000/reel | ₹10,000 | She's underpriced — lock in long-term deal |\n| Divya Nair | ₹6,000/reel | ₹4,500 | Overpaying — renegotiate based on actual performance |\n\nWant me to create a creator optimization plan or help with negotiations?",

  // ============================================
  // SENTIMENT & CONVERSATION ANALYTICS (#18)
  // ============================================

  'Show me customer sentiment analysis':
    "Here's your customer sentiment dashboard:\n\n## Customer Sentiment Analysis — Last 30 Days\n\n**Overall Sentiment: 4.6/5.0 (92% Positive)**\n\n| Sentiment | Messages | Percentage | Trend |\n|-----------|:-:|:-:|:---:|\n| Very Positive | 124 | 38% | +5% |\n| Positive | 178 | 54% | +2% |\n| Neutral | 18 | 5% | -3% |\n| Negative | 8 | 2% | -4% |\n| Very Negative | 2 | 1% | Same |\n\n---\n\n**Sentiment by Product:**\n\n| Product | Sentiment | Score | Common Praise | Common Complaint |\n|---------|:-:|:-:|------|------|\n| Coffee Blend | Very Positive | 4.8 | \"Amazing taste\" | \"Packaging could be better\" |\n| Face Oil | Very Positive | 4.7 | \"My skin loves it\" | \"Dropper quality\" |\n| Cotton Kurti | Positive | 4.5 | \"Great fabric\" | \"Size runs small\" |\n| Soy Candle | Positive | 4.6 | \"Burns long\" | \"Wick too thin\" |\n| Table Runner | Positive | 4.4 | \"Beautiful design\" | \"Slightly thin material\" |\n| Ceramic Mugs | Neutral | 4.1 | \"Unique design\" | \"Fragile packaging\" |\n\n---\n\n**Top Customer Complaints (Action Required):**\n\n| Issue | Mentions | Impact | Suggested Fix |\n|-------|:-:|--------|------|\n| \"Size runs small\" (Kurti) | 12 | ₹8,400 in returns | Update size chart + add \"Order 1 size up\" note |\n| \"Slow delivery to South\" | 8 | Customer satisfaction | Switch to local courier for Chennai/Hyderabad |\n| \"Fragile packaging\" (Mugs) | 6 | 3 damaged in transit | Add bubble wrap + \"Fragile\" sticker |\n| \"No tracking updates\" | 5 | Support queries | Enable auto WhatsApp tracking updates |\n\n---\n\n**Auto-Generated FAQ (from customer questions):**\n\n| # | Question | Frequency | Current AI Response Quality |\n|:---:|----------|:-:|:-:|\n| 1 | \"Size available hai?\" | 42 times | 94% accuracy |\n| 2 | \"Delivery kitne din mein?\" | 38 times | 92% accuracy |\n| 3 | \"COD available hai?\" | 35 times | 96% accuracy |\n| 4 | \"Return policy kya hai?\" | 28 times | 90% accuracy |\n| 5 | \"Organic/natural hai?\" | 22 times | 94% accuracy |\n\n**Response Time Analytics:**\n- Average first response: 12 seconds (AI) | 2.3 hours (manual)\n- AI handling rate: 78% of conversations\n- Customer satisfaction with AI: 91%\n\n> **Action Item:** Fix the Kurti sizing issue — it's your #1 complaint and costs ₹8,400/month in returns. A simple size chart update could reduce returns by 60%.\n\nWant me to help update product descriptions based on this feedback?",

  'Generate a sales report':
    "Here's your comprehensive sales report:\n\n##  Sales Report — February 2025\n\n**Revenue Summary:**\n| Period | Revenue | Orders | AOV |\n|--------|---------|--------|-----|\n| This Month | ₹8,52,000 | 612 | ₹1,392 |\n| Last Month | ₹6,84,000 | 489 | ₹1,399 |\n| Change | **+24.6%** ↑ | **+25.2%** ↑ | -0.5% |\n\n---\n\n** Top Products:**\n1. Handwoven Silk Kurta — ₹3,24,000 (38% of revenue)\n2. Artisan Coffee Blend — ₹1,68,000 (20%)\n3. Organic Face Serum — ₹1,12,000 (13%)\n4. Hand-poured Soy Candles — ₹96,000 (11%)\n5. Block Print Tote Bag — ₹78,000 (9%)\n\n** Top Cities:**\n1. Mumbai — 28% of orders\n2. Delhi NCR — 22%\n3. Bangalore — 18%\n4. Pune — 12%\n5. Hyderabad — 8%\n\n** Channel Performance:**\n| Channel | Revenue | % Share | Growth |\n|---------|---------|---------|--------|\n| Instagram | ₹4,26,000 | 50% | +32% |\n| WhatsApp | ₹2,13,000 | 25% | +45% |\n| Direct | ₹1,28,000 | 15% | +12% |\n| Creator Links | ₹85,000 | 10% | +67% |\n\n> **Key Insight:** WhatsApp commerce is your fastest-growing channel (+45%). Creator-driven sales show the highest growth trajectory (+67%).\n\nWant me to export this as PDF or dive deeper into any metric?",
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
        content: "Done! I've updated your campaign setup:\n\n **Campaign: Silk Kurta Summer Collection**\n- Budget: ₹15,000 over 7 days\n- Platforms: Instagram Reels + Stories + **WhatsApp Status**\n- WhatsApp adds ~15,000 extra reach through your existing contacts\n\n**Updated Projections:**\n\n| Metric | Before | After |\n|--------|--------|-------|\n| Reach | 85,000 | 1,00,000 |\n| Est. Orders | 120-150 | 140-170 |\n| Projected ROI | 3.5x | 3.8x |\n\nI'll start matching creators now. Your campaign will be live within 24 hours once creators confirm. I'll keep you updated!\n\n>  You'll get a WhatsApp notification when the first creator accepts.",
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
        content: "Smart thinking! Here's the extension pricing:\n\n**3-Day Extension Estimate:**\n\n| Item | Cost |\n|------|------|\n| Platform ads (3 days) | ₹6,500 |\n| Creator fees (continued) | ₹4,500 |\n| **Total Extension** | **₹11,000** |\n\n**But here's the best part:**\nIf your campaign hits 3x ROI by Day 5 (very likely based on projections), I'll automatically suggest the extension with optimized targeting based on real performance data.\n\n**Smart Auto-Extend Rule:**\n-  Auto-extend if ROI > 3x by Day 5\n-  Pause & notify you if ROI drops below 2x\n-  Daily performance reports at 9 AM\n\nWant me to enable smart auto-extend? You'll always get a confirmation before any extra spend.",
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
        content: "Partnership invites sent! \n\nHere's a deeper look at their content:\n\n**Ananya Shah — Content Analysis:**\n-  Avg. reel views: 52K (above niche average)\n-  Aesthetic: Clean, minimal, warm tones — matches your brand perfectly\n-  Comment sentiment: 96% positive\n-  Posts 4-5x/week consistently\n-  Avg. brand deal turnaround: 3 days\n\n**Priya Kapoor — Content Analysis:**\n-  Avg. reel views: 38K\n-  Aesthetic: Earthy, natural, lifestyle-focused\n-  Comment sentiment: 94% positive\n-  Posts 3-4x/week\n-  Avg. brand deal turnaround: 2 days\n\n> **Pro tip:** Priya has a higher engagement rate (12% vs 8.2%), which often leads to better conversion for D2C brands.\n\nI'll notify you the moment they respond! Expect replies within 24-48 hours.",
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
        content: "Great call! Here's my optimization plan for the Coffee Blend campaign:\n\n** Changes I'll Make:**\n\n1. **Creative Format** (biggest impact)\n   - Switch from static images → short-form video (15s reels)\n   - Expected CTR improvement: 1.2% → 3.5%\n\n2. **Audience Targeting**\n   - Narrow to 25-40 age group (your best coffee buyers)\n   - Add interest: specialty coffee, artisan food\n   - Remove underperforming locations\n\n3. **Creator Strategy**\n   - Current creator has 4.5% engagement\n   - Adding Priya Kapoor (12% engagement) for food content\n   - Split budget 60/40 between them\n\n4. **Timing**\n   - Shift posting to 8-10 AM (coffee consumption peak)\n   - Add weekend story series\n\n**Expected Outcome:**\n\n| Metric | Before | After |\n|--------|--------|-------|\n| CTR | 1.2% | 3.5% |\n| ROI | 1.8x | 2.8x |\n| Daily Revenue | ₹4,200 | ₹7,800 |\n\n> **Estimated additional revenue: ~₹22,000 over remaining campaign period**\n\nShall I apply these changes now? The optimized campaign will go live in 2 hours.",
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
        content: "Here are your captions:\n\n**Monday — Behind-the-scenes Reel:**\n\n> \"Every thread tells a story. \n> \n> Watch our master weavers bring your favorite Silk Kurta to life — from raw silk to the perfect drape.\n> \n> 12 hours of craft. One stunning piece.\n> \n> Shop the collection → Link in bio\n> \n> #HandwovenWithLove #ArtisanFashion #SilkKurta #MadeInIndia #SlowFashion #D2C\"\n\n---\n\n**Wednesday — Carousel (5 slides):**\n\n> \"5 ways to style your Silk Kurta this season \n> \n> Swipe → to find your perfect look:\n> \n> 1 Office Chic — Paired with tailored trousers\n> 2 Weekend Brunch — With denim & sneakers  \n> 3 Date Night — Statement earrings + heels\n> 4 Festival Ready — Full traditional with dupatta\n> 5 Airport Look — Comfy yet stunning\n> \n> Which style is your favorite? Comment below! \n> \n> #StyleGuide #KurtaStyling #IndianFashion #OOTD #FashionInspo\"\n\n**Caption Notes:**\n-  Optimized for algorithm: question CTA drives 3x more comments\n- # Hashtag mix: 5 broad (100K+) + 5 niche (10K-50K)\n-  Best to post: Mon 6:30 PM, Wed 7:00 PM\n\nWant me to schedule these automatically?",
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
        content: "Great question! Here's the WhatsApp deep-dive:\n\n##  WhatsApp Commerce — Growth Analysis\n\n**Why it's booming (+45% MoM):**\n\n1. **Direct Catalog Sharing** — 78% of your WhatsApp orders come from catalog links shared in groups\n2. **Status Views** — Your daily status updates get 2,400 avg. views (up from 1,100 last month)\n3. **Quick Replies** — AI auto-responses converted 34% of inquiries into sales\n4. **Trust Factor** — Repeat purchase rate on WhatsApp is 42% vs 18% on Instagram\n\n**Customer Journey on WhatsApp:**\n\n| Step | Conversion Rate |\n|------|----------------|\n| Sees Status/Message | 100% |\n| Clicks Catalog | 38% |\n| Sends Inquiry | 22% |\n| Places Order | 14% |\n| Repeat Purchase | 42% |\n\n** Recommendation:**\nYour WhatsApp conversion funnel is 3x better than industry average. I recommend:\n- Increase status posting to 3x/day (currently 1x)\n- Launch a \"VIP WhatsApp Club\" with exclusive drops\n- Use broadcast lists for flash sales\n\n> **Projected Impact:** +₹1.2L additional monthly revenue within 30 days\n\nWant me to set up the VIP WhatsApp automation?",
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
        content: "All done! Here's what I sent:\n\n **Priya S.** — Delivery update with tracking link\n **Amit K.** — Bulk pricing quote (15% off for 50+ units)\n **Neha M.** — Return policy details (7-day easy returns)\n **Vikram R.** — Stock availability confirmation\n **Sneha D.** — Thank you + 10% loyalty discount code\n\n**Response Stats:**\n-  Avg. reply time: Instant (vs 2.3 hour average)\n-  Tone: Friendly & professional\n-  Language: Auto-detected (3 Hindi, 2 English)\n\n> **Sneha left a 5-star review!** I included a gentle request for a product photo review — these boost sales by 18% on average.\n\nAll conversations are saved. You can review and edit any reply from the Conversations page.",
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
  {
    id: 'conv-forecast',
    title: 'Revenue Forecast Q2',
    preview: 'Projected ₹28.4L - ₹34.2L next quarter',
    timestamp: '1 day ago',
    category: 'analytics',
    messages: [
      {
        id: 'fc-1',
        role: 'user',
        content: 'What is my revenue forecast for next quarter?',
        timestamp: new Date(Date.now() - 86400000),
      },
      {
        id: 'fc-2',
        role: 'assistant',
        content: aiResponses['What is my revenue forecast for next quarter?'],
        timestamp: new Date(Date.now() - 86390000),
        confidence: 87,
      },
      {
        id: 'fc-3',
        role: 'user',
        content: 'What about the festive season? Will I have enough stock?',
        timestamp: new Date(Date.now() - 86200000),
      },
      {
        id: 'fc-4',
        role: 'assistant',
        content: aiResponses['Will I have enough stock for the festive season?'],
        timestamp: new Date(Date.now() - 86100000),
        confidence: 91,
      },
    ],
  },
  {
    id: 'conv-profit',
    title: 'Profit & Financial Review',
    preview: 'Net profit ₹2.71L, 31.8% margin',
    timestamp: '1 day ago',
    category: 'analytics',
    messages: [
      {
        id: 'pf-1',
        role: 'user',
        content: 'What is my profit margin?',
        timestamp: new Date(Date.now() - 100000000),
      },
      {
        id: 'pf-2',
        role: 'assistant',
        content: aiResponses['What is my profit margin?'],
        timestamp: new Date(Date.now() - 99990000),
        confidence: 94,
      },
      {
        id: 'pf-3',
        role: 'user',
        content: 'How much GST do I need to pay this quarter?',
        timestamp: new Date(Date.now() - 99800000),
      },
      {
        id: 'pf-4',
        role: 'assistant',
        content: aiResponses['How much GST do I need to pay this quarter?'],
        timestamp: new Date(Date.now() - 99700000),
        confidence: 90,
      },
    ],
  },
  {
    id: 'conv-customers',
    title: 'Customer Intelligence Report',
    preview: 'VIP customers, churn risk, segments',
    timestamp: '2 days ago',
    category: 'insights',
    messages: [
      {
        id: 'ci-1',
        role: 'user',
        content: 'Who are my top customers?',
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 'ci-2',
        role: 'assistant',
        content: aiResponses['Who are my top customers?'],
        timestamp: new Date(Date.now() - 172790000),
        confidence: 93,
      },
      {
        id: 'ci-3',
        role: 'user',
        content: 'Which customers are likely to churn?',
        timestamp: new Date(Date.now() - 172600000),
      },
      {
        id: 'ci-4',
        role: 'assistant',
        content: aiResponses['Which customers are likely to churn?'],
        timestamp: new Date(Date.now() - 172500000),
        confidence: 88,
      },
    ],
  },
  {
    id: 'conv-bundles',
    title: 'Product Bundling Strategy',
    preview: 'AI bundle recommendations, +28% AOV',
    timestamp: '3 days ago',
    category: 'products',
    messages: [
      {
        id: 'bd-1',
        role: 'user',
        content: 'What products should I bundle together?',
        timestamp: new Date(Date.now() - 259200000),
      },
      {
        id: 'bd-2',
        role: 'assistant',
        content: aiResponses['What products should I bundle together?'],
        timestamp: new Date(Date.now() - 259190000),
        confidence: 91,
      },
    ],
  },
  {
    id: 'conv-briefing',
    title: 'Daily Business Briefing',
    preview: 'Yesterday: ₹32,400 revenue, 3 actions needed',
    timestamp: 'Today',
    category: 'insights',
    messages: [
      {
        id: 'br-1',
        role: 'user',
        content: 'Give me my daily briefing',
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 'br-2',
        role: 'assistant',
        content: aiResponses['Give me my daily briefing'],
        timestamp: new Date(Date.now() - 3590000),
        confidence: 95,
      },
    ],
  },
  {
    id: 'conv-platform-roi',
    title: 'Platform ROI Comparison',
    preview: 'WhatsApp 26.6x ROI, Instagram volume king',
    timestamp: '2 days ago',
    category: 'analytics',
    messages: [
      {
        id: 'pr-1',
        role: 'user',
        content: 'Which platform gives me the best ROI?',
        timestamp: new Date(Date.now() - 172800000),
      },
      {
        id: 'pr-2',
        role: 'assistant',
        content: aiResponses['Which platform gives me the best ROI?'],
        timestamp: new Date(Date.now() - 172790000),
        confidence: 92,
      },
    ],
  },
  {
    id: 'conv-sentiment',
    title: 'Customer Sentiment Dashboard',
    preview: '92% positive, top complaints identified',
    timestamp: '3 days ago',
    category: 'messages',
    messages: [
      {
        id: 'se-1',
        role: 'user',
        content: 'Show me customer sentiment analysis',
        timestamp: new Date(Date.now() - 259200000),
      },
      {
        id: 'se-2',
        role: 'assistant',
        content: aiResponses['Show me customer sentiment analysis'],
        timestamp: new Date(Date.now() - 259190000),
        confidence: 90,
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

  // === PREDICTIVE ANALYTICS & FORECASTING ===
  if (lowerQuery.includes('forecast') || lowerQuery.includes('predict') || lowerQuery.includes('project') || lowerQuery.includes('next quarter') || lowerQuery.includes('next month')) {
    return aiResponses['What is my revenue forecast for next quarter?'];
  }
  if (lowerQuery.includes('stock') && (lowerQuery.includes('festiv') || lowerQuery.includes('diwali') || lowerQuery.includes('season') || lowerQuery.includes('enough'))) {
    return aiResponses['Will I have enough stock for the festive season?'];
  }
  if (lowerQuery.includes('reorder') || lowerQuery.includes('restock') || (lowerQuery.includes('stock') && lowerQuery.includes('when'))) {
    return aiResponses['When should I reorder my bestsellers?'];
  }

  // === FINANCIAL INTELLIGENCE ===
  if (lowerQuery.includes('profit') || lowerQuery.includes('margin') || lowerQuery.includes('profitab')) {
    return aiResponses['What is my profit margin?'];
  }
  if (lowerQuery.includes('gst') || lowerQuery.includes('tax') || lowerQuery.includes('filing')) {
    return aiResponses['How much GST do I need to pay this quarter?'];
  }
  if (lowerQuery.includes('expense') || (lowerQuery.includes('cost') && lowerQuery.includes('revenue'))) {
    return aiResponses['Show me expenses vs revenue'];
  }
  if (lowerQuery.includes('break') && lowerQuery.includes('even')) {
    return aiResponses['What is the break-even for my campaign?'];
  }

  // === SMART RECOMMENDATIONS ===
  if (lowerQuery.includes('bundle') || lowerQuery.includes('cross-sell') || lowerQuery.includes('upsell') || lowerQuery.includes('combo')) {
    return aiResponses['What products should I bundle together?'];
  }
  if (lowerQuery.includes('best time') || lowerQuery.includes('when to post') || lowerQuery.includes('optimal time') || lowerQuery.includes('posting time')) {
    return aiResponses['What is the best time to post on Instagram?'];
  }
  if (lowerQuery.includes('repeat') || lowerQuery.includes('buy again') || lowerQuery.includes('retention') || lowerQuery.includes('loyal')) {
    return aiResponses['Which customers are likely to buy again?'];
  }

  // === PROACTIVE AI & GOALS ===
  if (lowerQuery.includes('briefing') || lowerQuery.includes('daily brief') || lowerQuery.includes('morning update') || lowerQuery.includes('what happened')) {
    return aiResponses['Give me my daily briefing'];
  }
  if (lowerQuery.includes('goal') || lowerQuery.includes('target') || lowerQuery.includes('milestone')) {
    return aiResponses['Set a business goal'];
  }

  // === CUSTOMER INTELLIGENCE ===
  if (lowerQuery.includes('top customer') || lowerQuery.includes('best customer') || lowerQuery.includes('vip') || lowerQuery.includes('lifetime value') || lowerQuery.includes('ltv')) {
    return aiResponses['Who are my top customers?'];
  }
  if (lowerQuery.includes('churn') || lowerQuery.includes('losing customer') || lowerQuery.includes('at risk') || lowerQuery.includes('inactive')) {
    return aiResponses['Which customers are likely to churn?'];
  }

  // === CONTENT GENERATION ===
  if (lowerQuery.includes('caption') || lowerQuery.includes('hashtag') || lowerQuery.includes('write a post')) {
    return aiResponses['Generate Instagram captions for my products'];
  }
  if (lowerQuery.includes('reel') && lowerQuery.includes('script') || lowerQuery.includes('video script')) {
    return aiResponses['Write a reel script for my product'];
  }

  // === ALERTS & MONITORING ===
  if (lowerQuery.includes('alert') || lowerQuery.includes('notify') || lowerQuery.includes('monitor') || lowerQuery.includes('watch')) {
    return aiResponses['Set up alerts for my business'];
  }

  // === COMPETITIVE INTELLIGENCE ===
  if (lowerQuery.includes('pricing') && lowerQuery.includes('compet') || lowerQuery.includes('price comparison') || lowerQuery.includes('price compare')) {
    return aiResponses['How does my pricing compare to competitors?'];
  }
  if (lowerQuery.includes('trending') || lowerQuery.includes('trend') && lowerQuery.includes('product')) {
    return aiResponses['What are trending products in my category?'];
  }

  // === MULTI-PLATFORM INTELLIGENCE ===
  if (lowerQuery.includes('platform') || lowerQuery.includes('whatsapp vs') || lowerQuery.includes('instagram vs') || lowerQuery.includes('channel')) {
    return aiResponses['Which platform gives me the best ROI?'];
  }

  // === LEARNING & EDUCATION ===
  if (lowerQuery.includes('explain') || lowerQuery.includes('what is') || lowerQuery.includes('teach me') || lowerQuery.includes('how does') || lowerQuery.includes('like i am')) {
    if (lowerQuery.includes('roi') || lowerQuery.includes('return on')) {
      return aiResponses['Explain ROI like I am a beginner'];
    }
    if (lowerQuery.includes('instagram') || lowerQuery.includes('marketing') || lowerQuery.includes('social media')) {
      return aiResponses['Teach me Instagram marketing basics'];
    }
    return aiResponses['Explain ROI like I am a beginner'];
  }

  // === GEOGRAPHIC & ADVANCED QUERIES ===
  if (lowerQuery.includes('city') || lowerQuery.includes('location') || lowerQuery.includes('region') || lowerQuery.includes('geographic')) {
    return aiResponses['Show me sales by city'];
  }

  // === EXPORT & REPORTING ===
  if (lowerQuery.includes('pdf') || lowerQuery.includes('export') || lowerQuery.includes('download') || lowerQuery.includes('share report')) {
    return aiResponses['Create a PDF report for my business'];
  }

  // === CREATOR ANALYSIS ===
  if ((lowerQuery.includes('creator') || lowerQuery.includes('influencer')) && (lowerQuery.includes('analyz') || lowerQuery.includes('performance') || lowerQuery.includes('score') || lowerQuery.includes('fraud') || lowerQuery.includes('fake'))) {
    return aiResponses['Analyze creator performance in detail'];
  }

  // === SENTIMENT & FEEDBACK ===
  if (lowerQuery.includes('sentiment') || lowerQuery.includes('feedback') || lowerQuery.includes('complaint') || lowerQuery.includes('review') || lowerQuery.includes('satisfaction')) {
    return aiResponses['Show me customer sentiment analysis'];
  }

  // === EXISTING ROUTES (lower priority) ===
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

  return `Great question! Let me analyze your business data to help with that.\n\nBased on your store performance this week:\n\n##  Quick Overview\n\n| Metric | Value | Trend |\n|--------|-------|-------|\n| Sales | ₹1.44L | +18% ↑ |\n| Orders | 847 | +22% ↑ |\n| Reviews | 4.6 | 94% positive |\n| Creator Matches | 3 new | Active |\n| Response Time | 12 min | -40% ↓ |\n\n**I can help you with:**\n1. Launch or optimize marketing campaigns\n2. Find and manage creator partnerships\n3. Add products and manage inventory\n4. Auto-reply to customer messages\n5. Generate detailed analytics reports\n6. Competitive intelligence analysis\n7. Content calendar planning\n8. Set up automated workflows\n\nWhat would you like to explore?`;
}
