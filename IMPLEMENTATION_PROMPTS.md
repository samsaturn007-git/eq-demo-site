# 🛠️ IMPLEMENTATION PROMPTS
## Step-by-Step Instructions for AI-First Transformation

---

## 🎯 HOW TO USE THIS DOCUMENT

This document contains **copy-paste ready prompts** for:
- AI coding assistants (Claude, Cursor, Copilot)
- Designers (for UI mockups)
- Developers (for implementation)

Each prompt is self-contained and can be used independently.

---

## 📋 PROMPT 1: BUILD AI CHAT INTERFACE (Frontend)

### For Claude/Cursor/Copilot:

```
I need to build a conversational AI interface for a B2B SaaS marketing platform.
This will be the PRIMARY interface where users interact via natural language.

CONTEXT:
- Platform: Next.js 16, TypeScript, Tailwind CSS
- AI: Anthropic Claude 3.5 Sonnet (already integrated at /lib/ai.ts)
- Users: Non-technical SMB owners in India (Hindi/Hinglish/English)
- Goal: "Cursor for Digital Marketing" - AI-first, mobile-optimized

REQUIREMENTS:

1. CREATE NEW COMPONENT: /src/components/ai-interface/AIChat.tsx

Features:
- Full-screen chat interface (mobile-first)
- Natural language input (text + voice)
- Typing indicators
- Quick action suggestions (chips)
- Message history
- Real-time AI responses
- Inline actions (buttons within AI messages)
- Context awareness (knows user's business, products, campaigns)

2. DESIGN SPECIFICATIONS:

Layout:
- Header: "AI Marketing Assistant" with mode toggle
- Body: Scrollable message list
- Footer: Input area with voice button

Message Types:
- User messages (right-aligned, blue bubble)
- AI messages (left-aligned, dark bubble with gradient)
- System messages (center, gray, small)
- Action cards (embedded buttons/links)

Quick Actions (suggestion chips):
- "Launch a campaign"
- "Find creators"
- "Check my stats"
- "Reply to customers"
- Custom suggestions based on context

Voice Input:
- Web Speech API integration
- Auto-detect language (English/Hindi/Hinglish)
- Visual feedback while recording
- Fallback to text if not supported

3. INTERACTION FLOW:

Example conversation:
User: "I want to promote my silk kurta"
AI: "Great! I'll help you launch a campaign. Let me find the best creators..."
    [Shows loading animation]
AI: "Found 3 perfect matches! Here they are:"
    [Shows creator cards with "Invite" buttons]
User: [Taps "Invite All"]
AI: "Done! I've sent personalized briefs to all 3 creators."
    [View Campaign] button

4. STATE MANAGEMENT:

Use existing AppContext, add:
- conversationHistory: Message[]
- aiThinking: boolean
- quickSuggestions: Suggestion[]
- currentTask: Task | null

5. ACCESSIBILITY:

- Screen reader friendly (ARIA labels)
- Keyboard navigation (Tab, Enter, Escape)
- High contrast text (WCAG AA)
- Large touch targets (48x48px minimum)
- Voice input as first-class feature

6. MOBILE OPTIMIZATION:

- Touch-optimized (no hover states)
- Bottom input area (thumb-friendly)
- Swipe to dismiss keyboard
- Haptic feedback on actions
- Works offline (show cached messages)

7. INTEGRATION POINTS:

Connect to existing APIs:
- POST /api/ai/chat - Send user message, get AI response
- GET /api/context - Get user's business context
- POST /api/actions/[action] - Execute tasks

CODE STRUCTURE:

```typescript
interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: Date
  actions?: Action[]  // Inline buttons
  metadata?: any
}

interface Action {
  label: string
  type: "primary" | "secondary"
  onClick: () => void
  icon?: React.ReactNode
}

interface Suggestion {
  icon: React.ReactNode
  text: string
  prompt: string
}
```

DESIGN TOKENS:

```css
--ai-bubble-user: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
--ai-bubble-assistant: #1f2937
--ai-bubble-radius: 18px
--ai-text-size: 16px
--ai-spacing: 16px
--touch-target: 48px
```

PLEASE GENERATE:
1. Full AIChat.tsx component
2. VoiceInput.tsx component
3. QuickActions.tsx component
4. Message.tsx component (renders different message types)
5. Updated AppContext.tsx with conversation state
6. API route: /api/ai/chat (integrates with existing /lib/ai.ts)

INSPIRATION:
- WhatsApp chat UI (familiar to users)
- ChatGPT interface (conversational flow)
- Perplexity (inline actions, source citations)
- Intercom (smooth animations, delightful UX)

Make it feel magical, fast, and effortless. This is replacing complex dashboards,
so it MUST be intuitive for someone who's never used SaaS before.
```

---

## 📋 PROMPT 2: BUILD MODE SWITCHING SYSTEM

### For Claude/Cursor/Copilot:

```
I need to implement a two-mode system: SIMPLE (AI-first) and ADVANCED (dashboard).

CONTEXT:
- Existing app has complex dashboards (keep for Advanced Mode)
- Need new Simple Mode with AI chat as primary interface
- Users should be able to switch between modes seamlessly
- Preference should persist across sessions

REQUIREMENTS:

1. CREATE MODE SYSTEM:

/src/components/mode-switch/ModeToggle.tsx
- Toggle switch in top-right corner
- Icons: ⚡ (Simple) and 📊 (Advanced)
- Keyboard shortcut: Cmd/Ctrl + Shift + A
- Tooltip: "Switch to [other mode]"
- Smooth transition animation

2. CREATE LAYOUT COMPONENTS:

/src/components/mode-switch/SimpleLayout.tsx
- Full-screen AI chat interface
- Minimal UI, focus on conversation
- Quick stats bar at top (collapsible)
- No sidebar, no complex navigation
- Mobile-first design

/src/components/mode-switch/AdvancedLayout.tsx
- Existing dashboard layout (current AppShell.tsx)
- Sidebar navigation
- Top bar with stats
- AI Assistant as sidebar panel (not primary)
- Desktop-optimized

3. STATE MANAGEMENT:

Add to AppContext:
```typescript
interface AppState {
  mode: "simple" | "advanced"
  setMode: (mode: "simple" | "advanced") => void
}

// Persist to localStorage
useEffect(() => {
  localStorage.setItem("preferredMode", mode)
}, [mode])
```

4. SMART MODE SUGGESTIONS:

Show suggestion to try other mode based on:
- User in Simple Mode for 10+ actions → Suggest Advanced Mode
- User struggling with Advanced Mode → Suggest Simple Mode
- First-time user → Default to Simple Mode
- Power user (>50 actions/week) → Suggest Advanced Mode

5. TRANSITION ANIMATION:

Smooth fade/slide between modes:
- 300ms duration
- Preserve context (don't reset state)
- Show loading indicator during transition
- Maintain scroll position where possible

6. ONBOARDING:

First-time users see modal:
"Choose your experience:
 ⚡ Simple - AI does the work (Recommended for beginners)
 📊 Advanced - Full control (For experienced users)

 You can switch anytime!"

CODE STRUCTURE:

```typescript
// Mode context
const ModeContext = createContext<{
  mode: "simple" | "advanced"
  setMode: (mode: "simple" | "advanced") => void
  toggleMode: () => void
}>()

// Usage in AppShell.tsx
const { mode } = useMode()

return mode === "simple" ? (
  <SimpleLayout>
    <AIChat />
  </SimpleLayout>
) : (
  <AdvancedLayout>
    <Sidebar />
    <Dashboard />
  </AdvancedLayout>
)
```

PLEASE GENERATE:
1. ModeToggle.tsx component
2. SimpleLayout.tsx component
3. AdvancedLayout.tsx component
4. ModeContext.tsx hook
5. Updated AppShell.tsx with mode switching
6. ModeOnboarding.tsx modal
7. CSS animations for smooth transitions

VISUAL DESIGN:
- Toggle switch with smooth animation
- Clear icons/labels for each mode
- Keyboard shortcut indicator
- Tooltip with benefits of each mode
- Non-intrusive, always accessible
```

---

## 📋 PROMPT 3: MOBILE-FIRST REDESIGN

### For Claude/Cursor/Copilot:

```
Redesign the app to be mobile-first while maintaining desktop functionality.

CONTEXT:
- 62% of target users (SMBs) access on mobile
- Current UI is desktop-focused
- Touch targets too small
- Text too dense
- Need complete mobile overhaul

REQUIREMENTS:

1. MOBILE HOME SCREEN:

/src/components/mobile-optimized/MobileHome.tsx

Layout:
┌──────────────────────────┐
│ ☀️ Good morning, User!   │  ← Personalized greeting
├──────────────────────────┤
│ 🎤 [Voice input button]  │  ← Prominent voice button
│ [Type your request...]   │  ← Large input field
├──────────────────────────┤
│ 💡 Quick Actions         │
│ ┌────┐ ┌────┐ ┌────┐   │  ← Large, tappable cards
│ │ 📱 │ │ 🎨 │ │ 📊 │   │
│ └────┘ └────┘ └────┘   │
├──────────────────────────┤
│ 📈 Today's Snapshot      │
│ • 2.4K views today       │  ← Key metrics only
│ • 15 new messages        │
│ • ₹18K revenue this week │
│ [See Details →]          │
└──────────────────────────┘

2. TOUCH OPTIMIZATION:

All interactive elements:
- Minimum 48x48px touch target
- 8px minimum spacing between targets
- No hover-dependent functionality
- Long-press for secondary actions
- Swipe gestures for navigation

3. BOTTOM NAVIGATION:

/src/components/mobile-optimized/BottomNavBar.tsx

Fixed bottom bar with 4 tabs:
[🏠 Home] [💬 Chat] [🔔 Alerts] [👤 Profile]

Active state: Color + icon fill
Label appears on active tab only
Badge count on Chat and Alerts

4. SWIPEABLE CARDS:

/src/components/mobile-optimized/SwipeableCards.tsx

Replace data tables with cards:
- Swipe left: Delete/Archive
- Swipe right: Quick action
- Tap: View details
- Long-press: More options

Example - Campaign Card:
┌────────────────────────┐
│ 🎨 Summer Sale         │
│ 📊 2.4K views          │
│ 💰 ₹18K revenue        │
│ [View Details →]       │
└────────────────────────┘

5. MOBILE-OPTIMIZED FORMS:

- One field per screen (wizard style)
- Large input fields (56px height)
- Number pad for numeric input
- Date picker for dates
- Auto-capitalize, auto-correct
- Progress indicator (1 of 5)

6. TYPOGRAPHY:

- Minimum 16px font (no smaller)
- Line height 1.6 for readability
- Sufficient contrast (4.5:1 minimum)
- System fonts for fast rendering
- Bold for emphasis, not small text

7. PERFORMANCE:

- Lazy load images
- Infinite scroll with pagination
- Pull-to-refresh
- Offline mode (service worker)
- Fast 3G optimization

RESPONSIVE BREAKPOINTS:

```css
/* Mobile first */
@media (min-width: 640px) {  /* sm: tablet portrait */
  /* Slightly larger cards, 2 columns */
}

@media (min-width: 768px) {  /* md: tablet landscape */
  /* 3 columns, show sidebar option */
}

@media (min-width: 1024px) { /* lg: desktop */
  /* Full dashboard, sidebar visible */
}
```

PLEASE GENERATE:
1. MobileHome.tsx component
2. BottomNavBar.tsx component
3. SwipeableCards.tsx component
4. MobileCampaignCard.tsx, MobileCreatorCard.tsx
5. MobileForm.tsx wrapper (wizard-style forms)
6. useSwipeGesture.ts hook
7. Responsive CSS with mobile-first approach
8. Service worker for offline mode

TOUCH GESTURES:

```typescript
// Swipe detection
const useSwipe = (onSwipeLeft, onSwipeRight) => {
  // Detect swipe direction and distance
  // Trigger action if >50px and <300ms
}

// Long press
const useLongPress = (callback, duration = 500) => {
  // Trigger callback after duration
  // Cancel on move or release
}
```

Make it feel native, fast, and touch-friendly. Users should be able to
do everything one-handed while running their business.
```

---

## 📋 PROMPT 4: CONVERSATIONAL TASK FLOWS

### For Claude/Cursor/Copilot:

```
Implement conversational flows for the 5 most common user tasks.

CONTEXT:
- Users interact via natural language
- AI executes tasks behind the scenes
- Show visual feedback for each step
- Make it feel magical and effortless

TASKS TO IMPLEMENT:

1. CREATE CAMPAIGN
2. FIND CREATORS
3. REPLY TO CUSTOMER
4. CHECK STATS
5. ADD PRODUCT

REQUIREMENTS:

For each task, create:
- Intent detection (parse user message)
- AI conversation script (multi-turn if needed)
- Background task execution
- Visual feedback
- Success confirmation

EXAMPLE: CREATE CAMPAIGN FLOW

/src/lib/ai/tasks/createCampaign.ts

```typescript
interface CampaignTask {
  // Collect via conversation
  productId?: string
  budget?: number
  duration?: number
  targetCreators?: string[]

  // Auto-filled by AI
  name?: string
  description?: string
  commission?: number
}

async function handleCreateCampaign(
  userMessage: string,
  context: UserContext
): Promise<AIResponse> {

  // Step 1: Parse intent
  const intent = await parseIntent(userMessage)

  // Step 2: Check what info we have
  const task: CampaignTask = {
    productId: extractProductMention(userMessage, context.products)
  }

  // Step 3: Ask for missing info
  if (!task.budget) {
    return {
      message: "Great! What's your budget for this campaign?",
      suggestions: [
        "₹10,000 (Recommended for fashion)",
        "₹25,000",
        "₹50,000",
        "Custom amount"
      ],
      nextStep: "collect_budget"
    }
  }

  if (!task.duration) {
    return {
      message: "Perfect! How long should this campaign run?",
      suggestions: [
        "1 week",
        "2 weeks (Recommended)",
        "1 month",
        "Custom duration"
      ],
      nextStep: "collect_duration"
    }
  }

  // Step 4: Execute task
  showVisualFeedback("Creating your campaign...")

  const campaign = await api.campaigns.create({
    ...task,
    name: generateCampaignName(task.productId),
    commission: calculateOptimalCommission(task.budget)
  })

  // Step 5: Match creators (show progress)
  showVisualFeedback("Finding perfect creators...")
  const matches = await api.creators.findMatches(campaign.id)

  // Step 6: Send briefs
  showVisualFeedback("Sending personalized briefs...")
  await sendCreatorBriefs(matches)

  // Step 7: Success response
  return {
    message: `🎉 Campaign launched successfully!

    ✓ Budget: ₹${task.budget}
    ✓ Duration: ${task.duration} weeks
    ✓ Creators: ${matches.length} matched
    ✓ Expected reach: ${calculateReach(matches)}

    I've sent briefs to all creators. You'll be notified when they respond.`,
    actions: [
      { label: "View Campaign", onClick: () => navigate("/campaigns") },
      { label: "Track Progress", onClick: () => navigate("/analytics") }
    ]
  }
}
```

VISUAL FEEDBACK COMPONENT:

/src/components/ai-interface/TaskExecutor.tsx

Shows what AI is doing in real-time:
┌──────────────────────────────┐
│ 🤖 Working on it...          │
│                              │
│ ✓ Created campaign           │
│ ⏳ Finding creators...       │
│ ⏺ Sending briefs             │
└──────────────────────────────┘

Animated checkmarks, progress bars, smooth transitions.

IMPLEMENT ALL 5 TASKS:

1. createCampaign.ts
2. findCreators.ts
3. replyToCustomer.ts
4. checkStats.ts
5. addProduct.ts

Each should:
- Handle natural language variations
- Ask minimum questions
- Use smart defaults
- Show progress visually
- Confirm success clearly

INTENT PARSING:

```typescript
const intentPatterns = {
  create_campaign: [
    /launch.*campaign/i,
    /promote.*product/i,
    /start.*marketing/i,
    /new campaign/i
  ],
  find_creators: [
    /find.*creator/i,
    /search.*influencer/i,
    /match.*creator/i
  ],
  // ... more patterns
}

async function detectIntent(message: string): Promise<Intent> {
  // Use AI for robust detection
  const result = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    messages: [{
      role: "user",
      content: `Classify intent: "${message}"
                Options: create_campaign, find_creators, reply_customer,
                check_stats, add_product, general_question`
    }]
  })
  return parseIntentResponse(result)
}
```

PLEASE GENERATE:
1. All 5 task handlers (createCampaign.ts, etc.)
2. TaskExecutor.tsx component (visual feedback)
3. intentDetection.ts (robust intent parsing)
4. conversationManager.ts (multi-turn conversation state)
5. Updated AIChat.tsx to use these task handlers
6. Unit tests for each task flow

Make conversations feel natural, smart, and efficient. The AI should
anticipate needs and minimize back-and-forth.
```

---

## 📋 PROMPT 5: PROGRESSIVE DISCLOSURE SYSTEM

### For Claude/Cursor/Copilot:

```
Implement a progressive disclosure system that reveals complexity gradually.

CONTEXT:
- Start with simplest interface
- Reveal options only when needed
- Prevent decision paralysis
- Maintain power user access

REQUIREMENTS:

THREE LAYERS OF COMPLEXITY:

Layer 1: AI Chat (Default)
- Pure natural language
- No visible settings
- AI makes decisions
- Clean, minimal

Layer 2: Inline Controls (Contextual)
- Appear when AI asks for input
- Sliders, toggles, quick buttons
- Temporary, hide when done
- Example: Budget slider when creating campaign

Layer 3: Advanced Mode (Opt-in)
- Full dashboard
- All settings visible
- Power user features
- Manual control

IMPLEMENTATION:

1. INLINE CONTROLS SYSTEM:

/src/components/ai-interface/InlineControls.tsx

```typescript
interface InlineControl {
  type: "slider" | "toggle" | "select" | "buttons"
  label: string
  value: any
  options?: any[]
  onChange: (value: any) => void
  suggestion?: string  // AI's recommended value
}

// Example usage in AI conversation:
AI: "What's your campaign budget?"
    [Shows inline slider]
    ₹5K ←====●=====→ ₹50K
    💡 Recommended: ₹15K based on your product
```

2. CONTEXTUAL REVEAL:

Show settings only when relevant:

```typescript
const showAdvancedOptions = (context: Context) => {
  // Beginner user, first campaign
  if (context.userLevel === "beginner" && context.taskCount < 5) {
    return false  // Hide all advanced options
  }

  // User explicitly asks
  if (context.lastMessage.includes("more options") ||
      context.lastMessage.includes("customize")) {
    return true  // Show advanced options
  }

  // AI determines need
  if (context.taskComplexity > 0.7) {
    return true  // Task needs advanced control
  }

  return false
}
```

3. SMART DEFAULTS:

AI chooses good defaults so users don't have to:

```typescript
const smartDefaults = {
  campaign: {
    duration: calculateOptimalDuration(product, seasonality),
    budget: suggestBudgetRange(product.price, competition),
    commission: calculateCommissionRate(industry, productMargin),
    targeting: analyzeAudienceFit(product, topCreators)
  }
}

// User can override by asking:
// "Make campaign longer" or "Increase budget"
```

4. GRADUAL FEATURE INTRODUCTION:

Unlock features as users progress:

```typescript
interface FeatureUnlock {
  feature: string
  condition: "task_count" | "time_active" | "explicit_request"
  threshold?: number
}

const featureUnlocks: FeatureUnlock[] = [
  { feature: "bulk_operations", condition: "task_count", threshold: 20 },
  { feature: "custom_reports", condition: "task_count", threshold: 50 },
  { feature: "api_access", condition: "explicit_request" },
  { feature: "white_label", condition: "explicit_request" }
]

// Show unlock notification:
"🎉 You've launched 20 campaigns!
 Unlocked: Bulk operations
 [Learn More] [Try Now]"
```

5. DISCOVERABILITY:

Help users find features without overwhelming them:

```typescript
// AI proactively suggests features
if (userRepeatsTask(3, "find_creators")) {
  ai.suggest("💡 Tip: I can automatically match creators for you. Want to enable auto-matching?")
}

if (userSpends(5, "checking_stats")) {
  ai.suggest("💡 Tip: I can send you daily stats summaries. Want to set that up?")
}
```

6. MODE TRANSITION SUGGESTIONS:

Detect when user might benefit from other mode:

```typescript
// Suggest Advanced Mode
if (user.in_simple_mode &&
    user.asks_for("detailed analytics", 3) &&
    user.task_count > 50) {

  showSuggestion({
    message: "You're using advanced features often. Want to try Advanced Mode for more control?",
    actions: [
      "Show me Advanced Mode",
      "No, I like Simple Mode"
    ]
  })
}

// Suggest Simple Mode
if (user.in_advanced_mode &&
    user.navigation_difficulty > 0.7 &&
    user.mostly_uses_basic_features) {

  showSuggestion({
    message: "Most of what you do can be done faster in Simple Mode. Want to try it?",
    actions: [
      "Try Simple Mode",
      "I prefer Advanced Mode"
    ]
  })
}
```

COMPONENT EXAMPLES:

InlineSlider:
```tsx
<InlineSlider
  label="Campaign Budget"
  min={5000}
  max={100000}
  value={budget}
  onChange={setBudget}
  suggestion={15000}
  suggestionReason="Based on your product price"
  format={(v) => `₹${v.toLocaleString()}`}
/>
```

InlineToggle:
```tsx
<InlineToggle
  label="Auto-approve creator matches"
  value={autoApprove}
  onChange={setAutoApprove}
  description="I'll automatically invite high-match creators"
  suggestion={false}
  suggestionReason="Review matches first for your first campaign"
/>
```

PLEASE GENERATE:
1. InlineControls.tsx (slider, toggle, select, buttons)
2. SmartDefaults.ts (AI-powered default values)
3. FeatureUnlock.ts (progressive feature reveals)
4. SuggestionEngine.ts (contextual feature discovery)
5. ModeTransitionSuggestor.ts (detect when to suggest mode switch)
6. Updated AIChat.tsx to use inline controls
7. Analytics to track feature discovery and usage

PRINCIPLES:
- Never show all options at once
- Reveal based on user level and context
- Use AI to choose good defaults
- Make advanced features discoverable, not hidden
- Smooth transition from simple to advanced
```

---

## 📋 PROMPT 6: ACCESSIBILITY & MULTILINGUAL

### For Claude/Cursor/Copilot:

```
Make the AI interface fully accessible and support Hindi/Hinglish/English.

CONTEXT:
- Target users: SMBs in India
- Many prefer Hindi or Hinglish (Hindi written in Latin script)
- Must comply with accessibility standards
- Voice-first interaction is critical

REQUIREMENTS:

1. VOICE INPUT/OUTPUT:

/src/components/ai-interface/VoiceInput.tsx

```typescript
interface VoiceInputProps {
  onTranscript: (text: string, language: string) => void
  languages: string[]  // ["en-IN", "hi-IN", "hi-Latn"]
  autoDetect: boolean
}

// Web Speech API integration
const recognition = new (window as any).webkitSpeechRecognition()
recognition.continuous = false
recognition.interimResults = false
recognition.lang = "en-IN"  // Start with English India

// Auto-detect language
recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript
  const detectedLang = detectLanguage(transcript)
  onTranscript(transcript, detectedLang)
}
```

Voice Output (Text-to-Speech):
```typescript
const speak = (text: string, language: string) => {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = language
  utterance.rate = 0.9  // Slightly slower for clarity
  speechSynthesis.speak(utterance)
}
```

2. LANGUAGE DETECTION:

/src/lib/ai/languageDetection.ts

```typescript
const detectLanguage = (text: string): Language => {
  // Devanagari script → Hindi
  if (/[\u0900-\u097F]/.test(text)) {
    return "hi"
  }

  // Hindi words in Latin script → Hinglish
  const hindiWords = ["kya", "hai", "ka", "ki", "aur", "ke", "me", "se"]
  const hasHindiWords = hindiWords.some(word =>
    text.toLowerCase().includes(word)
  )
  if (hasHindiWords) {
    return "hi-Latn"  // Hinglish
  }

  // Default to English
  return "en"
}

// AI responds in same language
const respondInUserLanguage = async (
  userMessage: string,
  detectedLang: Language
) => {
  const systemPrompt = getLanguagePrompt(detectedLang)

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }]
  })

  return response
}

const getLanguagePrompt = (lang: Language) => {
  const prompts = {
    "en": "Respond in clear, simple English.",
    "hi": "हिंदी में जवाब दें। सरल भाषा का उपयोग करें।",
    "hi-Latn": "Respond in Hinglish (Hindi words in English script). Example: 'Haan, aapka campaign ready hai!'"
  }
  return prompts[lang]
}
```

3. MULTILINGUAL UI:

/src/lib/translations.ts

```typescript
const translations = {
  en: {
    greeting: "Good morning",
    placeholder: "Type or speak your request...",
    quickActions: {
      launchCampaign: "Launch Campaign",
      findCreators: "Find Creators",
      checkStats: "Check Stats"
    }
  },
  hi: {
    greeting: "सुप्रभात",
    placeholder: "अपना प्रश्न टाइप करें या बोलें...",
    quickActions: {
      launchCampaign: "अभियान शुरू करें",
      findCreators: "क्रिएटर खोजें",
      checkStats: "आंकड़े देखें"
    }
  },
  "hi-Latn": {
    greeting: "Suprabhat",
    placeholder: "Apna sawal type karein ya bolein...",
    quickActions: {
      launchCampaign: "Campaign Launch Karein",
      findCreators: "Creator Khojein",
      checkStats: "Stats Dekhein"
    }
  }
}

// React hook
const useTranslation = () => {
  const [lang, setLang] = useState<Language>(detectBrowserLanguage())

  const t = (key: string) => {
    return get(translations[lang], key) || get(translations.en, key)
  }

  return { t, lang, setLang }
}
```

4. SCREEN READER OPTIMIZATION:

```tsx
// Semantic HTML
<main role="main" aria-label="AI Marketing Assistant">

  {/* Live region for AI responses */}
  <div
    aria-live="polite"
    aria-atomic="true"
    role="log"
  >
    {messages.map(msg => (
      <div
        key={msg.id}
        role={msg.role === "user" ? "note" : "status"}
        aria-label={`${msg.role}: ${msg.content}`}
      >
        {msg.content}
      </div>
    ))}
  </div>

  {/* Input form */}
  <form
    role="search"
    aria-label="Send message to AI assistant"
    onSubmit={handleSubmit}
  >
    <label htmlFor="ai-input" className="sr-only">
      Your message
    </label>
    <input
      id="ai-input"
      type="text"
      aria-describedby="input-help"
      aria-required="false"
      placeholder={t("placeholder")}
    />
    <button
      type="submit"
      aria-label="Send message"
    >
      <Send aria-hidden="true" />
      <span className="sr-only">Send</span>
    </button>
  </form>

</main>
```

5. KEYBOARD NAVIGATION:

```typescript
// Keyboard shortcuts
const useKeyboardShortcuts = () => {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Focus input
      if (e.key === "/" && !isInputFocused()) {
        e.preventDefault()
        focusInput()
      }

      // Voice input
      if (e.key === "v" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        startVoiceInput()
      }

      // Toggle mode
      if (e.key === "a" && e.shiftKey && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        toggleMode()
      }

      // Escape to stop
      if (e.key === "Escape") {
        stopAI()
        closeModal()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])
}

// Focus management
const useFocusTrap = (isOpen: boolean) => {
  // Trap focus within modal when open
  // Return focus when closed
}
```

6. HIGH CONTRAST MODE:

```css
/* High contrast theme */
@media (prefers-contrast: high) {
  :root {
    --bg-primary: #000000;
    --text-primary: #ffffff;
    --ai-bubble: #ffffff;
    --ai-text: #000000;
    --border-color: #ffffff;
    --focus-ring: 4px solid #ffffff;
  }
}

/* Focus indicators */
*:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}

/* Skip link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--bg-primary);
  color: var(--text-primary);
  padding: 8px;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

7. REDUCED MOTION:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

PLEASE GENERATE:
1. VoiceInput.tsx with multi-language support
2. VoiceOutput.tsx (text-to-speech)
3. languageDetection.ts (auto-detect Hindi/Hinglish/English)
4. translations.ts (i18n for UI)
5. AccessibilityWrapper.tsx (ARIA, focus management)
6. KeyboardShortcuts.tsx (keyboard navigation)
7. HighContrastTheme.css
8. Updated AIChat.tsx with voice and multilingual support

TESTING:
- Test with screen readers (NVDA, VoiceOver)
- Test keyboard-only navigation
- Test voice input in all 3 languages
- Test high contrast mode
- Test with reduced motion
- WCAG 2.1 Level AA compliance

Make it usable for everyone, regardless of language, ability, or device.
```

---

## 📋 PROMPT 7: ANALYTICS & INSIGHTS TRANSFORMATION

### For Designers (Figma):

```
Design an AI-first analytics experience that surfaces insights, not just data.

CURRENT PROBLEM:
- Complex dashboards with 20+ charts
- Users don't know what data means
- No actionable insights
- Desktop-only

NEW APPROACH:
- AI summarizes what matters
- Natural language explanations
- Actionable recommendations
- Mobile-friendly

DESIGNS NEEDED:

1. SIMPLE MODE ANALYTICS:

Screen 1: Daily Summary
┌────────────────────────────────────┐
│ 📊 Today's Performance             │
├────────────────────────────────────┤
│ 🤖 AI Insights:                    │
│                                    │
│ "Great day! Your silk kurta       │
│ campaign is performing 34% above  │
│ average. The Instagram reels from │
│ Ananya are driving most sales.    │
│ Consider increasing budget by     │
│ ₹5K to maximize momentum."        │
│                                    │
│ [Increase Budget] [Tell Me More]  │
├────────────────────────────────────┤
│ 📈 Quick Stats:                    │
│ • 2,431 views (+23%)              │
│ • 156 clicks (+18%)               │
│ • ₹18,400 revenue (+34%)          │
│ • 12 orders (+42%)                │
└────────────────────────────────────┘

Screen 2: Conversational Deep Dive
User: "Why is Ananya's post doing so well?"
AI: "Ananya's reel has 8.2% engagement (3x platform average).
     Here's why it's working:

     ✓ Posted at 7pm (peak time for her audience)
     ✓ Used trending audio (currently 2.4M uses)
     ✓ Showed product in lifestyle context
     ✓ Clear CTA in caption

     Want me to brief other creators to follow this formula?"

2. DATA VISUALIZATION:

- Show 1 key chart at a time
- Annotate with AI insights
- Explain what chart means in plain language
- Highlight anomalies automatically

Example Chart:
[Line graph showing revenue trend]
💡 "Revenue jumped 34% on Day 3 when Ananya posted.
    This pattern suggests video content drives more sales
    than static posts for your products."

3. MOBILE ANALYTICS CARDS:

Swipeable cards, one metric each:
┌─────────────────┐
│ 📊 Total Views  │
│                 │
│    2,431        │
│    +23% ↑       │
│                 │
│ Above average   │
│ for fashion     │
└─────────────────┘
[Swipe for next →]

4. ACTIONABLE INSIGHTS:

Every insight has action button:
"Sales slowing in last 2 days"
[Boost Campaign] [Find More Creators] [Ask Why]

5. PREDICTIVE ANALYTICS:

"Based on current trend, you'll reach:
 • ₹50K revenue by end of week
 • 200 orders by month end
 • 85% budget utilization

 Want to adjust campaign?"

DESIGN SPECS:

Colors:
- Positive trend: #10b981 (green)
- Negative trend: #ef4444 (red)
- Neutral: #6b7280 (gray)
- AI insight: #6366f1 (indigo)

Typography:
- Numbers: 48px, bold
- Labels: 14px, medium
- AI text: 16px, regular
- Insights: 18px, medium

Layout:
- Single column on mobile
- Maximum 3 items visible at once
- Ample white space
- Large touch targets

DELIVERABLES:
- Figma mockups for 5 analytics screens
- Mobile and desktop versions
- Light and dark themes
- Interaction prototypes
- Design system tokens

INSPIRATION:
- Superhuman (AI summaries)
- Notion AI (inline insights)
- Linear (minimal, focused)
- Arc Browser (clean, modern)
```

---

## 📋 SUMMARY: USING THESE PROMPTS

### Step 1: Review Strategy Document
Read [TRANSFORMATION_STRATEGY.md](./TRANSFORMATION_STRATEGY.md) first

### Step 2: Use Prompts in Order
1. AI Chat Interface (Foundation)
2. Mode Switching (Simple ↔ Advanced)
3. Mobile Optimization
4. Conversational Tasks
5. Progressive Disclosure
6. Accessibility & i18n
7. Analytics Transformation

### Step 3: Test with Real Users
- 5-10 SMB owners (target audience)
- Non-technical users preferred
- Mobile devices primarily
- Observe, don't instruct

### Step 4: Iterate Rapidly
- Ship weekly improvements
- A/B test variations
- Collect feedback continuously
- Measure success metrics

---

## 🎯 EXPECTED TIMELINE

- **Week 1-2:** Core AI interface + basic tasks
- **Week 3:** Mode switching system
- **Week 4:** Mobile optimization
- **Week 5:** Enhanced AI + more tasks
- **Week 6:** Progressive disclosure
- **Week 7:** Accessibility & i18n
- **Week 8:** Polish + testing
- **Week 9-10:** Beta testing with real users
- **Week 11-12:** Refinements + launch

Total: **12 weeks to production**

---

## 📞 NEED HELP?

Each prompt is designed to be:
- ✅ Copy-paste ready
- ✅ Self-contained
- ✅ Detailed enough for AI coding assistants
- ✅ Includes code examples
- ✅ Specifies design requirements

Use with:
- Claude Code / Claude Sonnet
- GitHub Copilot
- Cursor AI
- Or any AI coding assistant

---

**Version:** 1.0
**Last Updated:** 2026-02-09
**Status:** Ready to Use
