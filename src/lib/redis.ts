// Upstash Redis (edge-compatible) — or use ioredis for Node
import { Redis } from '@upstash/redis'

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// Invalidate leaderboard cache after any round update
export async function invalidateLeaderboard() {
  await redis.del('leaderboard:v1')
}

// Called from admin round update API after status change
// import { invalidateLeaderboard } from '@/lib/redis'