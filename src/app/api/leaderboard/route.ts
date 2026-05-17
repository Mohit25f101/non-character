// src/app/api/leaderboard/route.ts
export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { redis } from '@/lib/redis'
import { calculateXP } from '@/lib/xp'

const CACHE_KEY = 'leaderboard:v1'
const CACHE_TTL = 30

export async function GET() {
  try {
    // Try cache first
    const cached = await redis.get<string>(CACHE_KEY).catch(() => null)
    if (cached) {
      return NextResponse.json({ leaderboard: JSON.parse(cached) })
    }

    // ✅ Explicitly select only the fields the frontend needs to show
const players = await prisma.player.findMany({
  where: { isRegistered: true },
  select: {
    playerNumber: true, // Safe display number
    name: true,         // Safe display name
    photoUrl: true,     // Safe public photo link
    rounds: {
      select: {
        round: true,
        status: true
      }
    }
  },
  orderBy: { playerNumber: 'asc' }
});

    const ranked = players
      .map(p => ({
        // ✅ Only construct the exact shape the frontend renders
        playerNumber: p.playerNumber,
        name: p.name,
        photoUrl: p.photoUrl,
        xp: calculateXP(p.rounds),
        survivedRounds: p.rounds.filter(r => r.status === 'SURVIVED').length,
        isEliminated: p.rounds.some(r => r.status === 'ELIMINATED'),
        // rank added below after sort
      }))
      .sort((a, b) => b.xp - a.xp || b.survivedRounds - a.survivedRounds)
      .map((p, i) => ({ ...p, rank: i + 1 }))

    // Cache the already-sanitised shape — not the raw DB result
    redis.setex(CACHE_KEY, CACHE_TTL, JSON.stringify(ranked)).catch(() => null)

    return NextResponse.json({ leaderboard: ranked })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}