'use client'
import { useLeaderboardStream } from '@/hooks/useLeaderboardStream'

export default function BoardPage() {
  // This uses the hook you just created!
  const { data, connected } = useLeaderboardStream()

  return (
    <div className="p-4 text-white">
      <h1 className="text-2xl font-bold mb-4">Live Leaderboard</h1>
      
      <p className="mb-4 text-sm">
        Status: {connected ? <span className="text-green-500">🟢 Connected</span> : <span className="text-red-500">🔴 Disconnected</span>}
      </p>

      <div className="space-y-2">
        {data.length === 0 && <p className="text-zinc-400">Loading players...</p>}
        
        {data.map((player: any) => (
          <div key={player.playerNumber} className="border border-zinc-700 bg-zinc-900 p-3 rounded flex justify-between items-center">
            <div>
              <span className="font-bold text-red-500 mr-3">#{player.rank}</span>
              <span>{player.name}</span>
            </div>
            <div className="text-zinc-400">
              XP: <span className="text-white font-bold">{player.xp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}