'use client'
import React, { useEffect, useState } from 'react'

const BADGE_META: Record<string, { label: string; desc: string; emoji: string }> = {
  FIRST_SCAN:       { label: 'Registered', desc: 'Entered the protocol', emoji: '🎟' },
  SURVIVED_ROUND_1: { label: 'Treasure Hunter', desc: 'Passed the Preliminary', emoji: '🗺' },
  SURVIVED_ROUND_3: { label: 'Hitchhiker', desc: 'Passed Hitch Hike', emoji: '🚌' },
  SURVIVOR:         { label: 'Survivor', desc: 'Passed 5 or more rounds', emoji: '🛡' },
  FINALIST:         { label: 'Finalist', desc: 'Reached The Wright Way', emoji: '✈' },
  CHAMPION:         { label: 'Paradox Champion', desc: 'Survived all 7 rounds', emoji: '👑' },
  SPEED_DEMON:      { label: 'Speed Demon', desc: 'One of the first registered', emoji: '⚡' },
}

const ALL_TYPES = Object.keys(BADGE_META)

export default function BadgesPage() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetch('/api/player/achievements').then(r => r.json()).then(setData)
  }, [])

  const earned = new Set<string>(data?.computed ?? [])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Achievements</h1>
        <p className="text-xs text-red-900/60 font-bold uppercase tracking-widest mt-1">
          {earned.size} / {ALL_TYPES.length} unlocked
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {ALL_TYPES.map(type => {
          const meta = BADGE_META[type]
          const isEarned = earned.has(type)
          return (
            <div key={type} className={`h-card p-4 flex items-center gap-4 transition-all ${isEarned ? 'border-yellow-500/30' : 'opacity-40'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 ${isEarned ? 'bg-yellow-500/20' : 'bg-red-950/20'}`}>
                {isEarned ? meta.emoji : '🔒'}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-black uppercase tracking-wider ${isEarned ? 'text-white' : 'text-red-900/60'}`}>{meta.label}</p>
                <p className="text-xs text-red-900/40 font-bold mt-0.5">{meta.desc}</p>
              </div>
              {isEarned && (
                <span className="text-[9px] font-black text-yellow-500 uppercase tracking-widest border border-yellow-500/30 px-2 py-1">
                  EARNED
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}