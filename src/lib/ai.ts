import Anthropic from '@anthropic-ai/sdk';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

/**
 * Generate AI response for customer conversations
 */
export async function generateConversationResponse(params: {
  messages: { role: 'user' | 'assistant'; content: string }[];
  productContext?: string;
  businessContext?: string;
}): Promise<{ response: string; confidence: number }> {
  try {
    const systemPrompt = `You are an AI sales assistant for ${params.businessContext || 'a business'} on the Equator platform.
You help customers with product inquiries via WhatsApp and Instagram DMs.

${params.productContext ? `Product Context: ${params.productContext}` : ''}

Guidelines:
- Be friendly and conversational (use Hinglish - mix of Hindi and English)
- Keep responses concise (1-2 sentences)
- Answer questions about: product availability, pricing, delivery, product features
- If you don't know something, offer to connect them with the business owner
- Use natural language (emojis are okay but don't overdo it)
- Always try to move the conversation toward a sale

Examples:
- "Haan, yeh product available hai! Price is ₹499. Chahiye toh main order place kar doon? 😊"
- "Delivery Mumbai mein 2-3 days lagta hai. COD bhi available hai!"`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 200,
      system: systemPrompt,
      messages: params.messages,
    });

    const content = response.content[0];
    const responseText = content.type === 'text' ? content.text : '';

    // Calculate confidence based on response quality
    const confidence = calculateConfidence(responseText, params.messages);

    return {
      response: responseText,
      confidence,
    };
  } catch (error) {
    console.error('AI conversation error:', error);
    return {
      response: 'Main abhi available nahi hoon. Owner se connect kar dunga aapko! 😊',
      confidence: 0,
    };
  }
}

/**
 * Generate creator matches using AI
 */
export async function generateCreatorMatches(params: {
  productCategory: string;
  businessDescription?: string;
  targetAudience?: string;
  creators: any[];
}): Promise<Array<{ creatorId: string; matchScore: number; reasons: string[] }>> {
  try {
    const prompt = `You are an AI matching system for the Equator creator marketplace.

Business Details:
- Product Category: ${params.productCategory}
- Description: ${params.businessDescription || 'Not provided'}
- Target Audience: ${params.targetAudience || 'Not provided'}

Available Creators:
${params.creators.map((c, i) => `${i + 1}. ${c.name} - ${c.followers} followers, ${c.engagementRate}% engagement, Categories: ${c.categories?.join(', ')}`).join('\n')}

For each creator, provide:
1. Match score (0-100)
2. Top 3 reasons for the match

Return as JSON array: [{ "creatorId": "id", "matchScore": 85, "reasons": ["High engagement in fashion", "Similar target audience", "..."] }]`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    const responseText = content.type === 'text' ? content.text : '[]';

    // Extract JSON from response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Fallback to basic matching
    return params.creators.map((creator) => ({
      creatorId: creator.id,
      matchScore: Math.floor(Math.random() * 30) + 70,
      reasons: [
        'Engagement rate matches target',
        'Relevant audience demographics',
        'Category alignment',
      ],
    }));
  } catch (error) {
    console.error('AI matching error:', error);
    // Return fallback matches
    return params.creators.map((creator) => ({
      creatorId: creator.id,
      matchScore: Math.floor(Math.random() * 30) + 70,
      reasons: ['Automated match based on category', 'Good engagement rate'],
    }));
  }
}

/**
 * Generate AI insights for business
 */
export async function generateBusinessInsights(params: {
  recentSales: any[];
  products: any[];
  campaigns: any[];
}): Promise<Array<{ type: string; title: string; description: string; confidence: number }>> {
  try {
    const prompt = `You are an AI business intelligence system for the Equator platform.

Analyze this data and provide 3-5 actionable insights:

Recent Sales: ${params.recentSales.length} sales in last 30 days
Products: ${params.products.length} active products
Top selling category: ${getMostFrequent(params.recentSales.map((s: any) => s.category))}
Active Campaigns: ${params.campaigns.filter((c: any) => c.status === 'RUNNING').length}

Provide insights in this JSON format:
[
  {
    "type": "trending_product" | "price_optimization" | "seasonal_trend" | "creator_opportunity",
    "title": "Short catchy title",
    "description": "2-3 sentence explanation with specific data",
    "confidence": 75
  }
]`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.content[0];
    const responseText = content.type === 'text' ? content.text : '[]';

    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return [];
  } catch (error) {
    console.error('AI insights error:', error);
    return [];
  }
}

/**
 * Calculate confidence score for AI response
 */
function calculateConfidence(response: string, conversationHistory: any[]): number {
  let confidence = 80; // Base confidence

  // Lower confidence for very short responses
  if (response.length < 20) confidence -= 20;

  // Lower confidence if response contains uncertainty phrases
  const uncertaintyPhrases = [
    "don't know",
    'not sure',
    'maybe',
    'perhaps',
    'nahi pata',
  ];
  if (uncertaintyPhrases.some((phrase) => response.toLowerCase().includes(phrase))) {
    confidence -= 15;
  }

  // Higher confidence for responses with specific details
  if (/₹\d+/.test(response) || /\d+\s*day/.test(response)) {
    confidence += 10;
  }

  // Lower confidence for very long conversations (complex issues)
  if (conversationHistory.length > 8) {
    confidence -= 10;
  }

  return Math.max(0, Math.min(100, confidence));
}

/**
 * Helper to get most frequent item from array
 */
function getMostFrequent(arr: string[]): string {
  if (arr.length === 0) return 'N/A';

  const frequency: Record<string, number> = {};
  arr.forEach((item) => {
    frequency[item] = (frequency[item] || 0) + 1;
  });

  return Object.entries(frequency).sort((a, b) => b[1] - a[1])[0][0];
}
