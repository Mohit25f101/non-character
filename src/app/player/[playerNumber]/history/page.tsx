'use client'
import React, { useEffect, useState } from 'react'
import { ROUND_ORDER, ROUND_LABELS } from '@/lib/constants'
import { Check, X, Clock } from 'lucide-react'

export default function HistoryPage() {
  const [player, setPlayer] = useState<any>(null)

  useEffect(() => {
    fetch('/api/player/me').then(r => r.json()).then(setPlayer)
  }, [])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Round History</h1>
        <p className="text-xs text-red-900/60 font-bold uppercase tracking-widest mt-1">Your journey through the protocol</p>
      </div>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-red-900/20" />

        <div className="space-y-4">
          {ROUND_ORDER.map((roundName, idx) => {
            const r = player?.rounds?.find((rr: any) => rr.round === roundName)
            const status = r?.status ?? 'PENDING'
            return (
              <div key={roundName} className="flex items-start gap-4 relative">
                {/* Timeline dot */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2 z-10 ${
                  status === 'SURVIVED' ? 'bg-green-500/20 border-green-500' :
                  status === 'ELIMINATED' ? 'bg-red-600/20 border-red-600' :
                  'bg-red-950/20 border-red-900/20'
                }`}>
                  {status === 'SURVIVED' && <Check className="w-4 h-4 text-green-500" />}
                  {status === 'ELIMINATED' && <X className="w-4 h-4 text-red-600" />}
                  {status === 'PENDING' && <Clock className="w-4 h-4 text-red-900/30" />}
                </div>

                <div className={`h-card p-4 flex-1 ${status === 'PENDING' ? 'opacity-40' : ''}`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-red-900/40">Round {idx + 1}</p>
                      <p className="text-sm font-bold text-white mt-0.5">{ROUND_LABELS[roundName]}</p>
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 border ${
                      status === 'SURVIVED' ? 'text-green-500 border-green-500/30 bg-green-500/10' :
                      status === 'ELIMINATED' ? 'text-red-500 border-red-600/30 bg-red-600/10' :
                      'text-red-900/30 border-red-900/10'
                    }`}>
                      {status}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}