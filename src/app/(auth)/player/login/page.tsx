// src/app/(auth)/player/login/page.tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function PlayerLogin() {
  const [playerNumber, setPlayerNumber] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // ✅ Change from /^\d{3}$/ to allow 1-4 digits
if (!/^\d{1,4}$/.test(playerNumber.trim())) {
  setError('Enter a valid player number (1-4 digits)');
  return;
}
    if (!pin.trim()) {
      setError('PIN is required')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/player/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerNumber: playerNumber.trim(),
          pin: pin.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Login failed')
        return
      }

      router.push(`/player/${playerNumber.trim()}/home`)
    } catch {
      setError('Connection error — try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-black uppercase tracking-tighter text-white">
            Player Login
          </h1>
          <p className="text-xs text-red-900/40 mt-2 uppercase tracking-widest">
            Enter your number and PIN
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-red-900/60 block mb-2">
              Player Number
            </label>
<input
  type="text" 
  inputMode="numeric"
  maxLength={4} // ✅ Changed from 3 to 4
  pattern="[0-9]{1,4}"
  placeholder="e.g. 1555"
  value={playerNumber}
  onChange={e => setPlayerNumber(e.target.value.replace(/\D/g, ''))} // Strips letters/spaces
  className="w-full bg-red-950/10 border border-red-900/30 text-white placeholder:text-red-900/30 rounded-sm px-4 py-3 text-lg font-mono tracking-widest focus:outline-none focus:border-red-500/50"
  required
/>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-red-900/60 block mb-2">
              PIN
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              placeholder="••••"
              value={pin}
              onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-red-950/10 border border-red-900/30
                text-white placeholder:text-red-900/30 rounded-sm px-4 py-3
                text-lg font-mono tracking-widest focus:outline-none
                focus:border-red-500/50"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-red-500 font-bold uppercase tracking-wider">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-600/20 border border-red-600
              text-red-500 font-black uppercase tracking-widest text-sm
              hover:bg-red-600/30 transition-colors disabled:opacity-40"
          >
            {loading ? 'Authenticating...' : 'Enter'}
          </button>
        </form>
      </div>
    </div>
  )
}