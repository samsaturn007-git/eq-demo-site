export const translations = {
  en: {
    greeting_morning: 'Good morning',
    greeting_afternoon: 'Good afternoon',
    greeting_evening: 'Good evening',
    voice_placeholder: 'Tap to speak...',
    quick_actions: 'Quick Actions',
    ask_anything: 'Ask me anything about your business...',
    powered_by: 'Powered by Equator AI',
    send: 'Send',
    clear_conversation: 'Clear conversation',
    switch_to_dashboard: 'Dashboard',
    switch_to_ai: 'AI Mode',
    settings: 'Settings',
    logout: 'Logout',
    confidence: 'confidence',
  },
  hi: {
    greeting_morning: '\u0938\u0941\u092A\u094D\u0930\u092D\u093E\u0924',
    greeting_afternoon: '\u0928\u092E\u0938\u094D\u0924\u0947',
    greeting_evening: '\u0936\u0941\u092D \u0938\u0902\u0927\u094D\u092F\u093E',
    voice_placeholder: '\u092C\u094B\u0932\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u091F\u0948\u092A \u0915\u0930\u0947\u0902...',
    quick_actions: '\u0924\u094D\u0935\u0930\u093F\u0924 \u0915\u093E\u0930\u094D\u092F',
    ask_anything: '\u0905\u092A\u0928\u0947 \u0935\u094D\u092F\u0935\u0938\u093E\u092F \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u0915\u0941\u091B \u092D\u0940 \u092A\u0942\u091B\u0947\u0902...',
    powered_by: 'Equator AI \u0926\u094D\u0935\u093E\u0930\u093E \u0938\u0902\u091A\u093E\u0932\u093F\u0924',
    send: '\u092D\u0947\u091C\u0947\u0902',
    clear_conversation: '\u092C\u093E\u0924\u091A\u0940\u0924 \u0938\u093E\u092B\u093C \u0915\u0930\u0947\u0902',
    switch_to_dashboard: '\u0921\u0948\u0936\u092C\u094B\u0930\u094D\u0921',
    switch_to_ai: 'AI \u092E\u094B\u0921',
    settings: '\u0938\u0947\u091F\u093F\u0902\u0917\u094D\u0938',
    logout: '\u0932\u0949\u0917 \u0906\u0909\u091F',
    confidence: '\u0935\u093F\u0936\u094D\u0935\u093E\u0938',
  },
  hinglish: {
    greeting_morning: 'Suprabhat',
    greeting_afternoon: 'Namaste',
    greeting_evening: 'Shubh sandhya',
    voice_placeholder: 'Bolne ke liye tap karein...',
    quick_actions: 'Quick Actions',
    ask_anything: 'Apne business ke baare mein kuch bhi poochein...',
    powered_by: 'Powered by Equator AI',
    send: 'Bhejein',
    clear_conversation: 'Baatcheet saaf karein',
    switch_to_dashboard: 'Dashboard',
    switch_to_ai: 'AI Mode',
    settings: 'Settings',
    logout: 'Log out',
    confidence: 'confidence',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function detectLanguage(text: string): 'en' | 'hi' | 'hinglish' {
  // Check for Devanagari script
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  // Check for common Hindi words in Latin script
  if (/\b(hai|nahi|kya|chahiye|kitne|haan|nahi|accha|theek|karein|batao)\b/i.test(text)) return 'hinglish';
  return 'en';
}
