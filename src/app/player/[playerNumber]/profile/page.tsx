'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, QrCode, User } from 'lucide-react'
import { ROUND_ORDER, ROUND_LABELS } from '@/lib/constants'

export default function ProfilePage({ params }: { params: { playerNumber: string } }) {
  const [player, setPlayer] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/players/${params.playerNumber}`)
      .then(r => {
        if (r.status === 401) { router.push('/player/login'); return null }
        if (!r.ok) throw new Error('Failed to load profile')
        return r.json()
      })
      .then(data => { if (data) setPlayer(data) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [params.playerNumber, router])

  const handleLogout = () => {
    document.cookie = 'player-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    router.push('/player/login')
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (error || !player) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <p className="text-sm text-red-500 font-bold">{error || 'Player not found'}</p>
      <button onClick={() => router.push('/player/login')} className="h-btn-ghost text-sm">
        ← Back to login
      </button>
    </div>
  )

  const isEliminated = player.rounds?.some((r: any) => r.status === 'ELIMINATED')
  const survivedCount = player.rounds?.filter((r: any) => r.status === 'SURVIVED').length ?? 0

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Profile</h1>
        <p className="text-xs text-red-900/60 font-bold uppercase tracking-widest mt-1">
          Your identity in the protocol
        </p>
      </div>

      {/* Photo + identity card */}
      <div className="h-card p-6 flex flex-col items-center text-center space-y-4">
        <div className={`w-24 h-24 rounded-full overflow-hidden border-4 flex-shrink-0 ${
          isEliminated ? 'border-red-600/50 grayscale opacity-60' : 'border-red-500/50'
        }`}>
          {player.photoUrl ? (
            <img src={player.photoUrl} className="w-full h-full object-cover" alt="Player photo" />
          ) : (
            <div className="w-full h-full bg-red-950/20 flex items-center justify-center">
              <User className="w-10 h-10 text-red-900/40" />
            </div>
          )}
        </div>

        <div>
          <h2 className={`text-xl font-black uppercase tracking-tighter ${
            isEliminated ? 'line-through text-red-900/40' : 'text-white'
          }`}>
            {player.name || 'Unregistered'}
          </h2>
          <p className="text-xs font-bold text-red-900/60 uppercase tracking-widest mt-1">
            Player #{player.playerNumber}
          </p>
          <div className="mt-3">
            {!player.isRegistered ? (
              <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-red-950/20 text-red-900 border border-red-900/10">
                PENDING REGISTRATION
              </span>
            ) : isEliminated ? (
              <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-red-600/10 text-red-500 border border-red-600/20">
                ELIMINATED
              </span>
            ) : (
              <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-green-500/10 text-green-500 border border-green-500/20">
                SURVIVING
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="h-card p-4 text-center">
          <p className="text-2xl font-black text-white">{survivedCount}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-900/60 mt-1">Rounds Survived</p>
        </div>
        <div className="h-card p-4 text-center">
          <p className="text-2xl font-black text-white">{7 - survivedCount}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-900/60 mt-1">Remaining</p>
        </div>
      </div>

      {/* QR code section */}
      {player.qrToken && (
        <div className="h-card p-5 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <QrCode className="w-4 h-4 text-red-500" />
            <span className="text-xs font-black uppercase tracking-widest text-red-900/60">Your QR Code</span>
          </div>
          <div className="flex justify-center">
            <div className="w-40 h-40 bg-white rounded-lg overflow-hidden p-2">
              <img
                src={`/api/qr/${player.qrToken}`}
                alt="Player QR code"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <p className="text-[10px] text-center text-red-900/40 font-bold uppercase tracking-wider">
            Show this at check-in stations
          </p>
        </div>
      )}

      {/* Round history */}
      <div className="h-card p-5 space-y-3">
        <p className="text-xs font-black uppercase tracking-widest text-red-900/60">Round Results</p>
        <div className="space-y-2">
          {ROUND_ORDER.map((roundName, idx) => {
            const r = player.rounds?.find((rr: any) => rr.round === roundName)
            const status = r?.status ?? 'PENDING'
            return (
              <div key={roundName} className="flex items-center justify-between py-2 border-b border-red-900/10 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-red-900/30 w-4">{idx + 1}</span>
                  <span className="text-xs font-bold text-white">
                    {ROUND_LABELS[roundName as keyof typeof ROUND_LABELS]}
                  </span>
                </div>
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border ${
                  status === 'SURVIVED'
                    ? 'text-green-500 border-green-500/20 bg-green-500/10'
                    : status === 'ELIMINATED'
                    ? 'text-red-500 border-red-600/20 bg-red-600/10'
                    : 'text-red-900/30 border-red-900/10'
                }`}>
                  {status}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Login PIN reminder */}
      <div className="h-card p-4 border border-red-900/10 bg-red-950/10">
        <p className="text-[10px] font-black uppercase tracking-widest text-red-900/40 mb-1">Login PIN</p>
        <p className="text-sm font-black text-white font-mono">
          {player.playerNumber.padStart(4, '0')}
        </p>
        <p className="text-[9px] text-red-900/30 mt-1 uppercase tracking-wider font-bold">
          Keep this safe — it is your portal access code
        </p>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-3 border border-red-900/20 text-red-900/60 hover:text-red-500 hover:border-red-500/30 transition-colors text-xs font-black uppercase tracking-widest"
      >
        <LogOut className="w-4 h-4" /> Sign Out
      </button>
    </div>
  )
}
