export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

import { redis } from '@/lib/redis'

export async function GET() {
  const encoder = new TextEncoder()
  let closed = false

  const stream = new ReadableStream({
    async start(controller) {

      const send = (data: object) => {
        if (closed) return

        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify(data)}\n\n`
          )
        )
      }

      // Send initial ping
      send({
        type: 'connected',
        ts: Date.now()
      })

      // Poll Redis every 10 seconds
      const interval = setInterval(async () => {

        try {

          const cached = await redis.get('leaderboard:v1')

          if (cached) {

            send({
              type: 'leaderboard',
              data: JSON.parse(cached as string),
              ts: Date.now()
            })

          }

        } catch {
          // ignore
        }

      }, 10_000)

      // Cleanup
      return () => {
        closed = true
        clearInterval(interval)
      }
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    }
  })
}