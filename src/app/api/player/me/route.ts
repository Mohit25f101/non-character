export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import { calculateXP, calculateLevel, checkAchievements, xpToNextLevel } from '@/lib/xp'

const JWT_SECRET = process.env.PLAYER_JWT_SECRET || 'fallback-secret-for-dev'

export async function GET() {
  try {
    const token = cookies().get('player-token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const payload = jwt.verify(token, JWT_SECRET) as { playerId: string }
    const player = await prisma.player.findUnique({
      where: { id: payload.playerId },
      include: { rounds: true, xpRecord: true, achievements: true }
    })
    if (!player) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const xp = calculateXP(player.rounds)
    const level = calculateLevel(xp)
    const progress = xpToNextLevel(xp)
    const earnedTypes = checkAchievements(
      player.rounds.map(r => ({ round: r.round, status: r.status })),
      player.isRegistered
    )

    // Upsert XP record + achievements (fire-and-forget, don't block response)
    prisma.playerXP.upsert({
      where: { playerId: player.id },
      update: { xp, level },
      create: { playerId: player.id, xp, level }
    }).catch(console.error)

    for (const type of earnedTypes) {
      prisma.achievement.upsert({
        where: { playerId_type: { playerId: player.id, type: type as any } },
        update: {},
        create: { playerId: player.id, type: type as any }
      }).catch(console.error)
    }

    return NextResponse.json({ ...player, xp, level, progress, earnedAchievements: earnedTypes })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}