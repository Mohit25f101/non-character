export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import { checkAchievements } from '@/lib/xp'

const JWT_SECRET = process.env.PLAYER_JWT_SECRET || 'fallback-secret-for-dev'

export async function GET() {
  try {
    const token = cookies().get('player-token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { playerId } = jwt.verify(token, JWT_SECRET) as { playerId: string }
    const player = await prisma.player.findUnique({
      where: { id: playerId },
      include: { rounds: true, achievements: { orderBy: { earnedAt: 'asc' } } }
    })
    if (!player) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    const earned = checkAchievements(
      player.rounds.map(r => ({ round: r.round, status: r.status })),
      player.isRegistered
    )
    return NextResponse.json({ achievements: player.achievements, computed: earned })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}