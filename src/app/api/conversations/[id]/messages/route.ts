import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateConversationResponse } from '@/lib/ai';

// GET messages for a conversation
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: conversationId } = await params;

    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Get messages error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST send message (with AI auto-response)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: conversationId } = await params;
    const body = await request.json();
    const { content, sender, useAI = true } = body;

    if (!content || !sender) {
      return NextResponse.json(
        { error: 'Content and sender are required' },
        { status: 400 }
      );
    }

    // Get conversation details
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        user: {
          select: {
            businessName: true,
            name: true,
          },
        },
      },
    });

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      );
    }

    // Create user message
    const userMessage = await prisma.message.create({
      data: {
        conversationId,
        sender,
        content,
      },
    });

    // Generate AI response if enabled and sender is CUSTOMER
    let aiMessage = null;
    if (useAI && sender === 'CUSTOMER') {
      // Get conversation history
      const messages = await prisma.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: 'asc' },
        take: 10, // Last 10 messages for context
      });

      // Format for AI
      const aiMessages = messages.map((msg: { sender: string; content: string }) => ({
        role: msg.sender === 'CUSTOMER' ? 'user' as const : 'assistant' as const,
        content: msg.content,
      }));

      // Generate response
      const aiResponse = await generateConversationResponse({
        messages: aiMessages,
        productContext: conversation.productContext || undefined,
        businessContext: conversation.user.businessName || conversation.user.name,
      });

      // Save AI response
      aiMessage = await prisma.message.create({
        data: {
          conversationId,
          sender: 'AI',
          content: aiResponse.response,
          confidence: aiResponse.confidence,
        },
      });

      // Update conversation status
      await prisma.conversation.update({
        where: { id: conversationId },
        data: {
          aiHandled: true,
          aiConfidence: aiResponse.confidence,
          lastMessageAt: new Date(),
          isUnread: false,
        },
      });
    }

    return NextResponse.json({
      success: true,
      userMessage,
      aiMessage,
    });
  } catch (error) {
    console.error('Send message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
