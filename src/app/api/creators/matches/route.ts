import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateCreatorMatches } from '@/lib/ai';

// GET creator matches for a business user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Get user's business info
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        category: true,
        businessName: true,
        targetAudience: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get all active creators
    const creators = await prisma.creatorProfile.findMany({
      where: {
        status: 'ACTIVE',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            instagram: true,
          },
        },
      },
    });

    // Generate AI-powered matches
    const aiMatches = await generateCreatorMatches({
      productCategory: user.category || '',
      businessDescription: user.businessName ?? undefined,
      targetAudience: user.targetAudience ?? undefined,
      creators: creators.map((c: { id: string; user: { name: string }; followers: number; engagementRate: number; categories: string[] }) => ({
        id: c.id,
        name: c.user.name,
        followers: c.followers,
        engagementRate: c.engagementRate,
        categories: c.categories,
      })),
    });

    // Create or update matches in database
    const matches = await Promise.all(
      aiMatches.map(async (match: { creatorId: string; matchScore: number; reasons: string[] }) => {
        const creator = creators.find((c: { id: string }) => c.id === match.creatorId);
        if (!creator) return null;

        // Check if match already exists
        const existingMatch = await prisma.creatorMatch.findFirst({
          where: {
            creatorId: match.creatorId,
            businessUserId: userId,
          },
        });

        if (existingMatch) {
          // Update existing match
          return prisma.creatorMatch.update({
            where: { id: existingMatch.id },
            data: {
              matchScore: match.matchScore,
              matchReasons: match.reasons,
            },
            include: {
              creator: {
                include: {
                  user: {
                    select: {
                      name: true,
                      instagram: true,
                    },
                  },
                },
              },
            },
          });
        } else {
          // Create new match
          return prisma.creatorMatch.create({
            data: {
              creatorId: match.creatorId,
              businessUserId: userId,
              matchScore: match.matchScore,
              matchReasons: match.reasons,
              estimatedEarnings: creator.monthlyEarnings * 0.3, // 30% of their average
              estimatedReach: creator.followers * (creator.engagementRate / 100),
              audienceOverlap: 0,
              status: 'PENDING',
            },
            include: {
              creator: {
                include: {
                  user: {
                    select: {
                      name: true,
                      instagram: true,
                    },
                  },
                },
              },
            },
          });
        }
      })
    );

    return NextResponse.json({
      matches: matches.filter(Boolean),
    });
  } catch (error) {
    console.error('Get creator matches error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST approve/reject creator match
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { matchId, status } = body;

    if (!matchId || !status) {
      return NextResponse.json(
        { error: 'Match ID and status are required' },
        { status: 400 }
      );
    }

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    const match = await prisma.creatorMatch.update({
      where: { id: matchId },
      data: { status },
      include: {
        creator: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    // If approved, send notification to creator
    if (status === 'APPROVED') {
      await prisma.notification.create({
        data: {
          userId: match.creator.userId,
          type: 'CREATOR_MATCH',
          title: 'New Collaboration Opportunity!',
          message: 'A business has approved your match. Check your opportunities!',
          icon: 'sparkles',
        },
      });
    }

    return NextResponse.json({
      success: true,
      match,
      message: `Creator ${status.toLowerCase()} successfully`,
    });
  } catch (error) {
    console.error('Update match error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
