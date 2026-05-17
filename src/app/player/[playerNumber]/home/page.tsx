'use client'
import React, { useEffect, useState } from 'react'
import { Trophy, Zap, Star, Target } from 'lucide-react'
import { ROUND_ORDER, ROUND_LABELS } from '@/lib/constants'

export default function PlayerHome({ params }: { params: { playerNumber: string } }) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/player/me')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const isEliminated = data?.rounds?.some((r: any) => r.status === 'ELIMINATED')
  const survived = data?.rounds?.filter((r: any) => r.status === 'SURVIVED').length ?? 0
  const { xp = 0, level = 1, progress } = data ?? {}
  const pct = progress ? Math.min(100, Math.round(((xp - (progress.needed - 300)) / 300) * 100)) : 0

  return (
    <div className="space-y-5">
      {/* Status card */}
      <div className={`h-card p-5 border-2 ${isEliminated ? 'border-red-600/40' : 'border-green-500/40'}`}>
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ${isEliminated ? 'grayscale opacity-60' : ''}`}>
            {data?.photoUrl
              ? <img src={data.photoUrl} className="w-full h-full object-cover" alt="" />
              : <div className="w-full h-full bg-red-950/20 flex items-center justify-center text-red-900 font-black">{params.playerNumber}</div>
            }
          </div>
          <div>
            <p className="text-lg font-black text-white uppercase tracking-tighter">{data?.name}</p>
            <p className={`text-xs font-bold uppercase tracking-widest mt-1 ${isEliminated ? 'text-red-500' : 'text-green-500'}`}>
              {isEliminated ? '⚰ Eliminated' : '✦ Surviving'}
            </p>
          </div>
        </div>
      </div>

      {/* XP + Level */}
      <div className="h-card p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-bold text-white uppercase tracking-widest">Level {level}</span>
          </div>
          <span className="text-xs text-red-900/60 font-bold">{xp} XP</span>
        </div>
        <div className="h-2 bg-red-950/30 rounded-full overflow-hidden">
          <div className="h-full bg-yellow-500 rounded-full transition-all duration-1000" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-[10px] text-red-900/40 font-bold uppercase tracking-wider">{progress?.needed - xp > 0 ? `${progress?.needed - xp} XP to level ${level + 1}` : 'Max level reached'}</p>
      </div>

      {/* Round progress grid */}
      <div className="h-card p-5 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-widest text-red-900/60">Round Progress</span>
          <span className="text-xs text-white font-bold">{survived}/7</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {ROUND_ORDER.map((r, i) => {
            const status = data?.rounds?.find((rr: any) => rr.round === r)?.status ?? 'PENDING'
            return (
              <div key={r} title={ROUND_LABELS[r]} className={`aspect-square rounded-sm flex items-center justify-center text-[9px] font-black ${
                status === 'SURVIVED' ? 'bg-green-500 text-green-950' :
                status === 'ELIMINATED' ? 'bg-red-600 text-white' :
                'bg-red-950/20 text-red-900/30'
              }`}>{i + 1}</div>
            )
          })}
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Rounds Survived', value: survived, icon: Target, color: 'text-green-500' },
          { label: 'XP Earned', value: xp, icon: Star, color: 'text-yellow-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="h-card p-4 text-center space-y-2">
            <Icon className={`w-5 h-5 mx-auto ${color}`} />
            <p className="text-2xl font-black text-white">{value}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-900/60">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}