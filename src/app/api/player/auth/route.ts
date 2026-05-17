// src/app/api/player/auth/route.ts
export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

// ✅ Error 3 fixed — ! guarantees string, removes undefined
const JWT_SECRET = process.env.PLAYER_JWT_SECRET!

export async function POST(req: Request) {
  try {
    const { playerNumber, pin } = await req.json()

    if (!playerNumber || !pin) {
      return NextResponse.json(
        { error: 'Player number and PIN required' },
        { status: 400 }
      )
    }

    // ✅ Errors 1 & 2 fixed — pin now exists in schema, so select works
    const player = await prisma.player.findUnique({
      where: { playerNumber: String(playerNumber) },
      select: {
        id: true,
        playerNumber: true,
        name: true,
        isRegistered: true,
        pin: true,        // ← works now that pin exists in schema
      },
    })

    // ✅ player.pin now valid — type includes string | null
    if (!player || player.pin !== pin) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const token = jwt.sign(
      { playerId: player.id, playerNumber: player.playerNumber },
      JWT_SECRET,         // ✅ guaranteed string — no more overload error
      { expiresIn: '8h' }
    )

    cookies().set('player-token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 8,
      path: '/',
    })

    return NextResponse.json({
      success: true,
      player: {
        playerNumber: player.playerNumber,
        name: player.name,
        isRegistered: player.isRegistered,
        // ✅ pin is never returned to the client
      },
    })
  } catch (error) {
    console.error('Player auth error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}