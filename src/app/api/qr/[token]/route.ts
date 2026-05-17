export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import QRCode from 'qrcode'
import { generateQRBuffer } from '@/lib/qr'

export async function GET(
  request: Request,
  { params }: { params: { token: string } }
) {
  try {
    const token = params.token
    if (!token) {
      return NextResponse.json({ error: 'Token is required' }, { status: 400 })
    }

    const buffer = await generateQRBuffer(token)
    const tokenUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/p/${params.token}`
    const qrImageBuffer = await QRCode.toBuffer(tokenUrl)
    return new Response(qrImageBuffer as BodyInit, {
  status: 200,
  headers: {
    'Content-Type': 'image/png',
    'Cache-Control': 'public, max-age=3600',
  },
})
  } catch (error) {
    console.error('QR generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate QR code' },
      { status: 500 }
    )
  }
}
