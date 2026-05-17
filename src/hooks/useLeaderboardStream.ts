'use client'
import { useEffect, useState } from 'react'

export function useLeaderboardStream() {
  const [data, setData] = useState<any[]>([])
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const es = new EventSource('/api/leaderboard/stream')

    es.onopen = () => {
      setConnected(true)
    }

    es.onmessage = (e) => {
      const msg = JSON.parse(e.data)
      if (msg.type === 'leaderboard') {
        setData(msg.data)
      }
    }

    es.onerror = () => {
      setConnected(false)
    }

    return () => {
      es.close()
    }
  }, [])

  return { data, connected }
}