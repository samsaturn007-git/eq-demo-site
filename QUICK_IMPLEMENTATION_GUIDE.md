# ⚡ QUICK IMPLEMENTATION GUIDE
## Start Building in 30 Minutes

---

## 🎯 GOAL

Transform Equator from dashboard-heavy SaaS to "Cursor for Digital Marketing"
- **Primary Interface:** AI conversation (like ChatGPT)
- **Two Modes:** Simple (AI-first) and Advanced (dashboard)
- **Mobile-First:** Touch-optimized, voice-enabled
- **Target Users:** Non-technical SMB owners in India

---

## 🚀 STEP 1: BUILD AI CHAT (Day 1)

### 1.1 Create New Component Structure

```bash
mkdir -p src/components/ai-interface
mkdir -p src/lib/ai/tasks
```

### 1.2 Build Basic AI Chat Component

**File: `src/components/ai-interface/AIChat.tsx`**

```tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Mic, Sparkles } from 'lucide-react'
import { useApp } from '@/context/AppContext'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useApp()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: '1',
        role: 'assistant',
        content: `Hi ${user?.name || 'there'}! 👋\n\nI'm your AI marketing assistant. I can help you:\n• Launch campaigns\n• Find creators\n• Reply to customers\n• Track your stats\n\nWhat would you like to do?`,
        timestamp: new Date()
      }])
    }
  }, [])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    try {
      // Call AI API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          conversationHistory: messages,
          userId: user?.id
        })
      })

      const data = await response.json()

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('AI chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-950">
      {/* Header */}
      <div className="flex items-center gap-2 p-4 border-b border-gray-800">
        <Sparkles className="w-6 h-6 text-indigo-500" />
        <h1 className="text-lg font-semibold text-white">AI Marketing Assistant</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-gray-800 text-gray-100'
              }`}
            >
              <p className="whitespace-pre-wrap text-base leading-relaxed">
                {msg.content}
              </p>
              <span className="text-xs opacity-60 mt-2 block">
                {msg.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type or speak your request..."
            className="flex-1 bg-gray-800 text-white rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mt-3 overflow-x-auto">
          {[
            'Launch a campaign',
            'Find creators',
            'Check my stats',
            'Reply to customers'
          ].map(action => (
            <button
              key={action}
              onClick={() => setInput(action)}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full text-sm whitespace-nowrap"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
```

### 1.3 Create AI Chat API Route

**File: `src/app/api/ai/chat/route.ts`**

```typescript
import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { prisma } from '@/lib/prisma'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!
})

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory, userId } = await req.json()

    // Get user context
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        products: true,
        campaigns: true
      }
    })

    // Build context for AI
    const systemPrompt = `You are an AI marketing assistant for ${user?.businessName || 'a business'}.
You help with:
- Creating campaigns
- Finding and matching creators
- Replying to customers
- Tracking analytics

User's business: ${user?.businessName}
Category: ${user?.category}
Products: ${user?.products.length} products
Active campaigns: ${user?.campaigns.filter(c => c.status === 'ACTIVE').length}

Be friendly, helpful, and concise. Use simple language.
When users ask to do something, acknowledge and guide them through it.`

    // Format conversation history
    const messages = conversationHistory.map((msg: any) => ({
      role: msg.role,
      content: msg.content
    }))

    // Add current message
    messages.push({
      role: 'user',
      content: message
    })

    // Call Claude
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages
    })

    const aiResponse = response.content[0].type === 'text'
      ? response.content[0].text
      : 'I apologize, but I encountered an error.'

    return NextResponse.json({ response: aiResponse })

  } catch (error) {
    console.error('AI chat error:', error)
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    )
  }
}
```

### 1.4 Test Basic Chat

```bash
npm run dev
```

Navigate to: `http://localhost:3000` and test the AI chat!

**Test prompts:**
- "Hi, what can you do?"
- "Show me my campaigns"
- "Help me launch a campaign"
- "Find creators for my products"

---

## 🚀 STEP 2: ADD MODE SWITCHING (Day 2)

### 2.1 Create Mode Context

**File: `src/context/ModeContext.tsx`**

```tsx
'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Mode = 'simple' | 'advanced'

interface ModeContextType {
  mode: Mode
  setMode: (mode: Mode) => void
  toggleMode: () => void
}

const ModeContext = createContext<ModeContextType | undefined>(undefined)

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>('simple')

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('preferredMode') as Mode
    if (saved) setModeState(saved)
  }, [])

  // Save to localStorage
  const setMode = (newMode: Mode) => {
    setModeState(newMode)
    localStorage.setItem('preferredMode', newMode)
  }

  const toggleMode = () => {
    setMode(mode === 'simple' ? 'advanced' : 'simple')
  }

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  )
}

export function useMode() {
  const context = useContext(ModeContext)
  if (!context) {
    throw new Error('useMode must be used within ModeProvider')
  }
  return context
}
```

### 2.2 Create Mode Toggle Button

**File: `src/components/mode-switch/ModeToggle.tsx`**

```tsx
'use client'

import { Zap, BarChart3 } from 'lucide-react'
import { useMode } from '@/context/ModeContext'

export function ModeToggle() {
  const { mode, toggleMode } = useMode()

  return (
    <button
      onClick={toggleMode}
      className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
      title={`Switch to ${mode === 'simple' ? 'Advanced' : 'Simple'} Mode`}
    >
      {mode === 'simple' ? (
        <>
          <BarChart3 className="w-4 h-4" />
          <span className="text-sm">Advanced Mode</span>
        </>
      ) : (
        <>
          <Zap className="w-4 h-4" />
          <span className="text-sm">Simple Mode</span>
        </>
      )}
    </button>
  )
}
```

### 2.3 Update AppShell to Use Modes

**File: `src/components/AppShell.tsx`** (update existing)

```tsx
'use client'

import { useApp } from '@/context/AppContext'
import { useMode } from '@/context/ModeContext'
import { AIChat } from '@/components/ai-interface/AIChat'
import { ModeToggle } from '@/components/mode-switch/ModeToggle'
// ... existing imports

export function AppShell() {
  const { currentPage, isAuthenticated } = useApp()
  const { mode } = useMode()

  // ... existing auth checks

  // Simple Mode: Show AI Chat
  if (mode === 'simple' && isAuthenticated) {
    return (
      <div className="relative">
        {/* Mode toggle in top-right */}
        <div className="absolute top-4 right-4 z-10">
          <ModeToggle />
        </div>

        {/* Full-screen AI chat */}
        <AIChat />

        <ToastContainer />
      </div>
    )
  }

  // Advanced Mode: Show existing dashboard
  return (
    <>
      <div className="flex h-screen bg-bg-primary overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />

          {/* Add mode toggle to top bar */}
          <div className="absolute top-4 right-20">
            <ModeToggle />
          </div>

          <main id="main-content" className="flex-1 overflow-y-auto">
            {renderPage()}
          </main>
        </div>
      </div>

      <AIAssistant />
      <CommandPalette />
      <KeyboardShortcuts />
      <ToastContainer />
    </>
  )
}
```

### 2.4 Wrap App with ModeProvider

**File: `src/app/layout.tsx`** (update existing)

```tsx
import { ModeProvider } from '@/context/ModeContext'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <ModeProvider>
            {children}
          </ModeProvider>
        </AppProvider>
      </body>
    </html>
  )
}
```

---

## 🚀 STEP 3: ADD CONVERSATIONAL TASKS (Days 3-4)

### 3.1 Create Task Handler System

**File: `src/lib/ai/tasks/taskRouter.ts`**

```typescript
import { handleCreateCampaign } from './createCampaign'
import { handleFindCreators } from './findCreators'
import { handleCheckStats } from './checkStats'

export interface TaskContext {
  userId: string
  userMessage: string
  conversationHistory: any[]
}

export async function routeTask(context: TaskContext) {
  const message = context.userMessage.toLowerCase()

  // Intent detection (simple keyword matching for MVP)
  if (message.includes('campaign') || message.includes('launch') || message.includes('promote')) {
    return handleCreateCampaign(context)
  }

  if (message.includes('creator') || message.includes('influencer') || message.includes('find')) {
    return handleFindCreators(context)
  }

  if (message.includes('stat') || message.includes('analytic') || message.includes('performance')) {
    return handleCheckStats(context)
  }

  // Default: general conversation
  return null
}
```

### 3.2 Implement Create Campaign Task

**File: `src/lib/ai/tasks/createCampaign.ts`**

```typescript
import { prisma } from '@/lib/prisma'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

export async function handleCreateCampaign(context: any) {
  const { userId, userMessage } = context

  // Get user's products
  const products = await prisma.product.findMany({
    where: { userId },
    take: 5
  })

  if (products.length === 0) {
    return {
      response: "I'd love to help you create a campaign! But first, let's add a product.\n\nWhat product would you like to promote?",
      nextStep: 'collect_product'
    }
  }

  // Extract product mention
  const productMentioned = products.find(p =>
    userMessage.toLowerCase().includes(p.name.toLowerCase())
  )

  if (!productMentioned) {
    const productList = products.map(p => `• ${p.name}`).join('\n')
    return {
      response: `Great! Which product would you like to promote?\n\n${productList}`,
      nextStep: 'select_product'
    }
  }

  // Auto-create campaign with smart defaults
  const campaign = await prisma.campaign.create({
    data: {
      userId,
      productId: productMentioned.id,
      name: `${productMentioned.name} Campaign`,
      description: `Promote ${productMentioned.name} to relevant creators`,
      budget: 15000, // Smart default
      duration: 14, // 2 weeks default
      commission: 15, // 15% default
      status: 'DRAFT'
    }
  })

  // Find matching creators (simplified)
  const creators = await prisma.creatorProfile.findMany({
    where: { category: productMentioned.category },
    take: 3
  })

  const creatorList = creators.length > 0
    ? creators.map(c => `• ${c.name} (${c.followers.toLocaleString()} followers)`).join('\n')
    : 'I\'ll help you find creators!'

  return {
    response: `🎉 Campaign created successfully!\n\n✓ Product: ${productMentioned.name}\n✓ Budget: ₹15,000\n✓ Duration: 2 weeks\n✓ Commission: 15%\n\n${creators.length > 0 ? `I found ${creators.length} matching creators:\n${creatorList}\n\nShould I send them invitations?` : 'Want me to find creators for this campaign?'}`,
    campaignId: campaign.id,
    nextStep: creators.length > 0 ? 'invite_creators' : 'find_creators'
  }
}
```

### 3.3 Update AI Chat API to Use Task Router

**File: `src/app/api/ai/chat/route.ts`** (update)

```typescript
import { routeTask } from '@/lib/ai/tasks/taskRouter'

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory, userId } = await req.json()

    // Try to route to specific task handler
    const taskResult = await routeTask({
      userId,
      userMessage: message,
      conversationHistory
    })

    if (taskResult) {
      return NextResponse.json({ response: taskResult.response })
    }

    // Otherwise, use general AI conversation
    // ... existing AI conversation code
  } catch (error) {
    // ... error handling
  }
}
```

---

## 🚀 STEP 4: MOBILE OPTIMIZATION (Day 5)

### 4.1 Make AI Chat Mobile-Responsive

**Update: `src/components/ai-interface/AIChat.tsx`**

Add to the component:

```tsx
// Add voice input button
const [isRecording, setIsRecording] = useState(false)

const startVoiceInput = () => {
  if ('webkitSpeechRecognition' in window) {
    const recognition = new (window as any).webkitSpeechRecognition()
    recognition.continuous = false
    recognition.lang = 'en-IN'

    recognition.onstart = () => setIsRecording(true)
    recognition.onend = () => setIsRecording(false)

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
    }

    recognition.start()
  } else {
    alert('Voice input not supported in this browser')
  }
}

// Update input section:
<div className="flex gap-2">
  <button
    onClick={startVoiceInput}
    className={`${isRecording ? 'bg-red-600' : 'bg-gray-800'} hover:bg-gray-700 text-white rounded-full p-3`}
  >
    <Mic className="w-5 h-5" />
  </button>
  <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
    placeholder="Type or speak..."
    className="flex-1 bg-gray-800 text-white rounded-full px-6 py-3 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
  <button
    onClick={handleSend}
    disabled={!input.trim() || isTyping}
    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 disabled:opacity-50 min-w-[48px] min-h-[48px]"
  >
    <Send className="w-5 h-5" />
  </button>
</div>
```

### 4.2 Add Mobile-Friendly Touch Targets

```css
/* Add to globals.css */
@media (max-width: 640px) {
  /* Larger touch targets */
  button {
    min-width: 48px;
    min-height: 48px;
  }

  /* Larger text */
  input {
    font-size: 16px; /* Prevents zoom on iOS */
  }

  /* Bottom input stays above keyboard */
  .chat-input {
    position: sticky;
    bottom: 0;
  }
}
```

---

## 📊 STEP 5: TEST & ITERATE

### 5.1 Test Checklist

- [ ] AI responds to greetings
- [ ] Can create campaign via chat
- [ ] Can find creators via chat
- [ ] Can check stats via chat
- [ ] Mode toggle works
- [ ] Conversation persists
- [ ] Mobile responsive
- [ ] Voice input works
- [ ] Touch targets are large enough
- [ ] Loading states visible
- [ ] Error handling works

### 5.2 Test with Real Users

Invite 3-5 SMB owners to test:
1. Can they figure it out without instructions?
2. Do they prefer Simple or Advanced mode?
3. Does voice input work for them?
4. Any confusing interactions?

---

## 🎯 SUCCESS CRITERIA

After Steps 1-5, you should have:
- ✅ Working AI chat interface
- ✅ Simple/Advanced mode switching
- ✅ At least 3 conversational tasks (campaign, creators, stats)
- ✅ Mobile-optimized layout
- ✅ Voice input enabled
- ✅ Real AI responses using Claude

**Time to Complete:** 5 days (1 day per step)

---

## 📚 WHAT'S NEXT?

After this foundation:
1. Add more conversational tasks (reply to customers, add products, etc.)
2. Implement progressive disclosure (inline controls)
3. Add multilingual support (Hindi/Hinglish)
4. Enhance analytics with AI insights
5. Add proactive AI suggestions
6. Implement visual feedback for long tasks
7. Full accessibility audit

Refer to:
- [TRANSFORMATION_STRATEGY.md](./TRANSFORMATION_STRATEGY.md) - Full vision
- [IMPLEMENTATION_PROMPTS.md](./IMPLEMENTATION_PROMPTS.md) - Detailed prompts

---

## 🆘 TROUBLESHOOTING

**AI not responding:**
- Check `ANTHROPIC_API_KEY` in `.env`
- Verify API credits at console.anthropic.com
- Check browser console for errors

**Mode toggle not working:**
- Clear localStorage
- Check ModeProvider is wrapping app
- Verify context imports

**Voice input not working:**
- Only works on HTTPS (or localhost)
- Check browser permissions
- Try Chrome/Edge (best support)

**Mobile layout broken:**
- Test in actual device browser, not just resize
- Check viewport meta tag in layout
- Verify touch target sizes (48x48px minimum)

---

## 🎉 YOU'RE READY!

Follow these 5 steps and you'll have a working AI-first SaaS in less than a week.

**Remember:** Start simple, test early, iterate based on feedback.

Good luck! 🚀
