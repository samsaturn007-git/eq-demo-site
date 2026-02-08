import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all campaigns for a user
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

    const campaigns = await prisma.campaign.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            imageUrl: true,
            price: true,
          },
        },
        creators: {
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
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ campaigns });
  } catch (error) {
    console.error('Get campaigns error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create new campaign
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      productId,
      name,
      description,
      budget,
      commission,
      startDate,
      endDate,
      targetLocations,
    } = body;

    // Validation
    if (!userId || !productId || !name || !budget || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const campaign = await prisma.campaign.create({
      data: {
        userId,
        productId,
        name,
        description,
        budget: parseFloat(budget),
        commission: commission || 15,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        targetLocations: targetLocations || [],
        status: 'DRAFT',
      },
      include: {
        product: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        campaign,
        message: 'Campaign created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create campaign error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
