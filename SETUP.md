# Equator Platform - Complete Setup Guide 🚀

This guide will walk you through setting up the Equator AI B2B SaaS platform from scratch.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Running the Application](#running-the-application)
6. [API Integrations](#api-integrations)
7. [Testing](#testing)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ and npm
- **PostgreSQL** database (local or cloud)
- **Git** for version control

Optional but recommended:
- **Prisma CLI** (`npm install -g prisma`)
- **Vercel CLI** for deployment (`npm install -g vercel`)

---

## 🚀 Quick Start

Get up and running in 3 commands:

```bash
# 1. Install dependencies
npm install

# 2. Set up database and seed data
npm run setup

# 3. Start development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

**Business User:**
- Email: `demo@business.com`
- Password: `demo123`

**Creator User:**
- Email: `sneha@creator.com`
- Password: `creator123`

---

## 🔐 Environment Configuration

### 1. Copy the environment template

The `.env` file already contains a local Prisma Postgres database. For production, you'll need to update these values.

### 2. Required Environment Variables

#### Database
```env
DATABASE_URL="your-postgresql-connection-string"
```

**Local Development:**
- Use the existing Prisma Postgres URL (already configured)
- OR use your own PostgreSQL database:
  ```
  DATABASE_URL="postgresql://user:password@localhost:5432/equator"
  ```

**Production (Recommended):**
- [Supabase](https://supabase.com) - Free PostgreSQL hosting
- [Railway](https://railway.app) - Easy deployment + database
- [Neon](https://neon.tech) - Serverless PostgreSQL

#### Authentication
```env
NEXTAUTH_SECRET="-here"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a secure secret:
```bash
openssl rand -base64 32
```

#### AI Integration (Choose One)

**Option 1: Anthropic Claude (Recommended)**
```env
ANTHROPIC_API_KEY="sk-ant-api03-..."
```
Get your API key: [https://console.anthropic.com](https://console.anthropic.com)

**Option 2: OpenAI**
```env
OPENAI_API_KEY="sk-..."
```
Get your API key: [https://platform.openai.com](https://platform.openai.com)

#### Payment Gateway (Razorpay)
```env
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your_secret"
```
Get your keys: [https://dashboard.razorpay.com/app/keys](https://dashboard.razorpay.com/app/keys)

**Test Mode:** Use test keys for development (start with `rzp_test_`)

#### WhatsApp Business API (Optional)
```env
TWILIO_ACCOUNT_SID="ACxxxx"
TWILIO_AUTH_TOKEN="your_auth_token"
TWILIO_WHATSAPP_NUMBER="whatsapp:+14155238886"
```
Get credentials: [https://www.twilio.com/console](https://www.twilio.com/console)

#### Instagram Graph API (Optional)
```env
INSTAGRAM_APP_ID="your_app_id"
INSTAGRAM_APP_SECRET="your_app_secret"
```
Create an app: [https://developers.facebook.com](https://developers.facebook.com)

---

## 🗄️ Database Setup

### Step 1: Generate Prisma Client

```bash
npm run db:generate
```

This generates the Prisma Client based on your schema.

### Step 2: Push Schema to Database

```bash
npm run db:push
```

This creates all tables in your database without running migrations.

**OR** use migrations (recommended for production):

```bash
npm run db:migrate
```

### Step 3: Seed Database with Demo Data

```bash
npm run db:seed
```

This populates your database with:
- ✅ 1 Business user + 3 Creator users
- ✅ 3 Products (Fashion category)
- ✅ 1 Active campaign
- ✅ 3 Creator matches
- ✅ 2 Conversations with AI messages
- ✅ 2 Orders
- ✅ 30 days of analytics data
- ✅ 3 AI-generated insights
- ✅ Notifications, earnings, and more

### Step 4: Verify Setup

Open Prisma Studio to browse your data:

```bash
npm run db:studio
```

This opens a visual database browser at [http://localhost:5555](http://localhost:5555).

### Database Commands Reference

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push schema to database (dev) |
| `npm run db:migrate` | Create and run migrations |
| `npm run db:seed` | Seed database with demo data |
| `npm run db:studio` | Open Prisma Studio (database GUI) |
| `npm run db:reset` | Reset database and re-seed |
| `npm run setup` | Full setup (install + generate + push + seed) |

---

## 💻 Running the Application

### Development Mode

```bash
npm run dev
```

App runs at: [http://localhost:3000](http://localhost:3000)

Features:
- Hot reload on file changes
- Detailed error messages
- Prisma query logging
- Fast refresh for React components

### Production Build

```bash
npm run build
npm run start
```

This creates an optimized production build.

### Development Tips

1. **Auto-restart on backend changes:** The dev server auto-restarts when you modify API routes

2. **Database changes:** After updating `schema.prisma`:
   ```bash
   npm run db:push
   npm run db:generate
   ```

3. **Clear cache if needed:**
   ```bash
   rm -rf .next
   npm run dev
   ```

---

## 🔌 API Integrations

### 1. AI Integration (Anthropic Claude)

**Setup Steps:**

1. Create an account at [console.anthropic.com](https://console.anthropic.com)
2. Generate an API key
3. Add to `.env`:
   ```env
   ANTHROPIC_API_KEY="sk-ant-api03-..."
   ```
4. Restart your dev server

**What It Powers:**
- ✅ AI-powered customer conversations (Hinglish support)
- ✅ Smart creator matching algorithm
- ✅ Business insights generation
- ✅ Campaign optimization suggestions

**Cost:** ~$0.003 per conversation (Claude 3.5 Sonnet)

### 2. Payment Gateway (Razorpay)

**Setup Steps:**

1. Sign up at [razorpay.com](https://razorpay.com)
2. Go to Settings → API Keys
3. Generate Test Keys
4. Add to `.env`:
   ```env
   RAZORPAY_KEY_ID="rzp_test_..."
   RAZORPAY_KEY_SECRET="..."
   ```

**What It Powers:**
- ✅ Order payment processing
- ✅ Creator payouts
- ✅ Commission tracking
- ✅ Refund handling

**Test Mode:** Use test keys to simulate payments without real money

**Test Card:**
- Card Number: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date

### 3. WhatsApp Business API (Optional)

**Setup Steps:**

1. Create Twilio account: [twilio.com](https://www.twilio.com)
2. Get WhatsApp sandbox credentials
3. Add to `.env`:
   ```env
   TWILIO_ACCOUNT_SID="AC..."
   TWILIO_AUTH_TOKEN="..."
   TWILIO_WHATSAPP_NUMBER="whatsapp:+14155238886"
   ```

**What It Powers:**
- ✅ Real WhatsApp message sync
- ✅ Customer conversation automation
- ✅ Order notifications via WhatsApp

**Cost:** $0.005 per message (Twilio pricing)

### 4. Instagram DM Integration (Optional)

**Setup Steps:**

1. Create Facebook App: [developers.facebook.com](https://developers.facebook.com)
2. Add Instagram Basic Display + Instagram Messaging products
3. Get App ID and Secret
4. Add to `.env`:
   ```env
   INSTAGRAM_APP_ID="..."
   INSTAGRAM_APP_SECRET="..."
   ```

**Limitations:**
- Requires Instagram Business Account
- Needs manual review by Facebook
- Only works with connected accounts

---

## 🧪 Testing

### API Endpoints Testing

Use `curl` or Postman to test API routes:

**Register User:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@123",
    "name": "Test User",
    "role": "BUSINESS"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@business.com",
    "password": "demo123"
  }'
```

**Get Products:**
```bash
curl http://localhost:3000/api/products?userId=<user_id>
```

### Frontend Testing

1. **Business Dashboard:**
   - Login as `demo@business.com`
   - Check KPIs (revenue, active creators, conversations)
   - View products, campaigns, analytics

2. **Creator Dashboard:**
   - Login as `sneha@creator.com`
   - Check earnings, opportunities, collaborations
   - View creator score and performance

3. **AI Conversations:**
   - Go to Conversations page
   - Send a test message
   - Verify AI auto-response appears

---

## 🚀 Deployment

### Option 1: Vercel (Recommended)

**Easiest for Next.js apps**

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard

4. Connect your PostgreSQL database (Supabase/Neon/Railway)

**Database:**
- Use Supabase (free tier): [supabase.com](https://supabase.com)
- Or Neon (serverless): [neon.tech](https://neon.tech)

### Option 2: Railway

**All-in-one: App + Database**

1. Sign up at [railway.app](https://railway.app)
2. Create new project from GitHub
3. Add PostgreSQL plugin
4. Set environment variables
5. Deploy automatically

### Option 3: Self-Hosted (VPS)

1. Set up Ubuntu/Debian VPS
2. Install Node.js, PostgreSQL, Nginx
3. Clone repo and install dependencies
4. Build production:
   ```bash
   npm run build
   ```
5. Run with PM2:
   ```bash
   npm install -g pm2
   pm2 start npm --name "equator" -- start
   ```

### Pre-Deployment Checklist

- [ ] Update `NEXTAUTH_URL` to your domain
- [ ] Generate strong `NEXTAUTH_SECRET`
- [ ] Use production database (not local)
- [ ] Switch Razorpay to live keys
- [ ] Set up error monitoring (Sentry)
- [ ] Configure analytics (Vercel Analytics/Google Analytics)
- [ ] Test payment flow end-to-end
- [ ] Test AI conversation responses
- [ ] Verify email notifications work

---

## 🐛 Troubleshooting

### Database Connection Issues

**Error:** `Can't reach database server`

**Solutions:**
```bash
# Check if Prisma Postgres is running
npx prisma dev

# OR connect to external database
# Update DATABASE_URL in .env

# Regenerate client
npm run db:generate
```

### Prisma Client Not Generated

**Error:** `@prisma/client did not initialize yet`

**Solution:**
```bash
npm run db:generate
```

### Migration Errors

**Error:** `Migration failed`

**Solution:**
```bash
# Reset database and start fresh
npm run db:reset
```

⚠️ **Warning:** This deletes all data!

### AI Not Responding

**Error:** `AI conversation error`

**Solutions:**
1. Check `ANTHROPIC_API_KEY` is set correctly
2. Verify API key has credits
3. Check console for detailed error
4. Try OpenAI as fallback (set `OPENAI_API_KEY`)

### Seed Script Fails

**Error:** `Seed command failed`

**Solutions:**
```bash
# Ensure database is accessible
npm run db:push

# Run seed manually
npx tsx prisma/seed.ts
```

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

---

## 📚 Additional Resources

### Project Structure

```
/src
├── /app
│   ├── /api              # API routes
│   │   ├── /auth         # Authentication
│   │   ├── /products     # Product management
│   │   ├── /campaigns    # Campaign management
│   │   ├── /conversations # Messaging with AI
│   │   └── /creators     # Creator matching
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── /components
│   ├── AppShell.tsx      # Main app container
│   ├── /pages            # Page components
│   └── [UI components]   # Reusable UI
├── /lib
│   ├── prisma.ts         # Prisma client singleton
│   ├── ai.ts             # AI utilities (Claude/OpenAI)
│   ├── auth.ts           # Auth utilities
│   └── payments.ts       # Razorpay integration
├── /context
│   └── AppContext.tsx    # Global state management
└── /data                 # Mock data (legacy - now using DB)
```

### Database Schema

Key models:
- **User** - Business users and creators
- **CreatorProfile** - Creator-specific data
- **Product** - Product catalog
- **Campaign** - Marketing campaigns
- **Conversation** - Customer messaging
- **Message** - Individual messages
- **Order** - Purchase orders
- **Earning** - Creator earnings
- **Analytics** - Business intelligence data

View full schema: [prisma/schema.prisma](prisma/schema.prisma)

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Create new user |
| `/api/auth/login` | POST | Authenticate user |
| `/api/products` | GET/POST | Manage products |
| `/api/campaigns` | GET/POST | Manage campaigns |
| `/api/conversations` | GET/POST | Get/create conversations |
| `/api/conversations/[id]/messages` | GET/POST | Send messages (AI auto-response) |
| `/api/creators/matches` | GET/POST | AI-powered creator matching |

### Key Features Implemented

✅ **Authentication**
- User registration & login
- Password hashing with bcrypt
- Role-based access (Business/Creator)

✅ **Products**
- Product catalog management
- Inventory tracking
- Performance metrics

✅ **Campaigns**
- Campaign creation & management
- Creator assignment
- Performance tracking

✅ **AI-Powered Features**
- Conversation automation (Hinglish support)
- Smart creator matching
- Business insights generation

✅ **Payments**
- Razorpay integration
- Order processing
- Creator commission tracking

✅ **Analytics**
- 30-day revenue trends
- Conversion tracking
- Creator performance metrics

---

## 🤝 Support

Need help? Here's how to get support:

1. **Check the troubleshooting section** above
2. **Review error logs** in the console
3. **Check Prisma logs** for database issues
4. **Verify environment variables** are set correctly

---

## 🎉 Next Steps

After setup, you can:

1. **Customize branding** - Update colors, logo, business name
2. **Add more products** - Use the Products page or API
3. **Invite real creators** - Have them sign up with `CREATOR` role
4. **Configure real APIs** - Connect WhatsApp, Instagram
5. **Deploy to production** - Follow deployment guide above
6. **Set up monitoring** - Use Sentry for error tracking

Happy building! 🚀
