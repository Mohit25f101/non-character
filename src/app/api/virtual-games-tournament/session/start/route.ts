import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; //



export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { playerName } = body;

    if (!playerName || playerName.length < 2 || playerName.length > 24) {
      return NextResponse.json(
        { error: 'Invalid player name. Must be between 2 and 24 characters.' },
        { status: 400 }
      );
    }

    // Create a new ACTIVE session
    const session = await prisma.gameSession.create({
  data: {
    playerId: body.playerId,     // <-- ADDED THIS
    playerName: body.playerName,
    gameType: body.gameType,     // <-- ADDED THIS
    startedAt: new Date(),
  }
})

    return NextResponse.json({ sessionId: session.id }, { status: 200 });
  } catch (error) {
    console.error('Failed to start session:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}