export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import { ROUND_ORDER, ROUND_LABELS } from '@/lib/constants'

const JWT_SECRET = process.env.PLAYER_JWT_SECRET || 'fallback-secret-for-dev'

export async function GET() {
  try {
    const token = cookies().get('player-token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { playerId } = jwt.verify(token, JWT_SECRET) as { playerId: string }

    const [player, totalRegistered] = await Promise.all([
      prisma.player.findUnique({ where: { id: playerId }, include: { rounds: true, scans: true } }),
      prisma.player.count({ where: { isRegistered: true } })
    ])
    if (!player) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const survived = player.rounds.filter(r => r.status === 'SURVIVED').length
    const eliminated = player.rounds.some(r => r.status === 'ELIMINATED')
    const eliminatedAt = eliminated
      ? ROUND_LABELS[player.rounds.find(r => r.status === 'ELIMINATED')!.round]
      : null

    const roundTimeline = ROUND_ORDER.map(r => ({
      round: ROUND_LABELS[r],
      status: player.rounds.find(rr => rr.round === r)?.status ?? 'PENDING',
    }))

    return NextResponse.json({
      survivedRounds: survived,
      totalRounds: 7,
      eliminatedAt,
      roundTimeline,
      totalRegistered,
      scanCount: player.scans.length,
    })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}