import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20', 10);

    const entries = await prisma.gameLeaderboard.findMany({
      take: limit,
      orderBy: [
        { totalScore: 'desc' },
        { createdAt: 'asc' } // Tie-breaker: whoever got the score first wins
      ],
      select: {
        id: true,
        playerName: true,
        totalScore: true,
        survived: true,
        createdAt: true,
      }
    });

    return NextResponse.json({ entries }, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch leaderboard:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}