import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { RoundResult } from '@/types/engine.types';

type GameSessionClient = PrismaClient & {
  gameSession?: any;
  gameRound?: any;
  gameLeaderboard?: any;
};

const prisma = new PrismaClient() as GameSessionClient;

interface SubmitPayload {
  sessionId: string;
  playerName: string;
  totalScore: number;
  survived: boolean;
  roundsCompleted: number;
  rounds: RoundResult[];
}

export async function POST(request: Request) {
  try {
    const body: SubmitPayload = await request.json();
    const { sessionId, totalScore, survived, roundsCompleted, rounds } = body;

    // 1. Verify the session exists and is ACTIVE
    const session = await prisma.gameSession.findUnique({
      where: { id: sessionId },
    });

    if (!session || session.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'Invalid or expired session.' }, { status: 400 });
    }

    // 2. Server-side score validation (trust but verify)
    const computedTotal = rounds.reduce((sum, r) => sum + r.score, 0);
    if (computedTotal !== totalScore) {
       console.warn(`Score mismatch for session ${sessionId}. Client: ${totalScore}, Server: ${computedTotal}`);
    }

    // 3. Use a transaction to ensure all data writes together
    await prisma.$transaction(async (tx) => {
      const txAny = tx as any;

      // Create the round records
      if (rounds.length > 0) {
        await txAny.gameRound.createMany({
          data: rounds.map((r) => ({
            sessionId,
            roundIndex: r.roundIndex,
            gameId: `game-${r.roundIndex}`, // We'll refine this when games are built
            score: r.score,
            timeTaken: r.timeTaken,
            survived: r.survived,
            metadata: r.metadata,
          })),
        });
      }

      // Update the session
      await txAny.gameSession.update({
        where: { id: sessionId },
        data: {
          totalScore: computedTotal,
          survived,
          roundsCompleted,
          completedAt: new Date(),
          status: 'COMPLETE',
        },
      });

      // Upsert the leaderboard entry
      const existingEntry = await txAny.gameLeaderboard.findUnique({
        where: { sessionId },
      });

      if (!existingEntry) {
         await txAny.gameLeaderboard.create({
            data: {
                sessionId,
                playerName: session.playerName,
                totalScore: computedTotal,
                survived,
                roundsCompleted
            }
         });
      }
    });

    return NextResponse.json({ success: true, totalScore: computedTotal }, { status: 200 });

  } catch (error) {
    console.error('Failed to submit session:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}