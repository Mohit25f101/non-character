'use client'
import React, { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'

export default function StatsPage() {
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    fetch('/api/player/stats').then(r => r.json()).then(setStats)
  }, [])

  if (!stats) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const chartData = stats.roundTimeline?.map((r: any) => ({
    name: r.round.split(' ')[0],
    value: r.status === 'SURVIVED' ? 1 : r.status === 'ELIMINATED' ? -1 : 0,
    status: r.status,
  })) ?? []

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tighter text-white">Your Stats</h1>
        <p className="text-xs text-red-900/60 font-bold uppercase tracking-widest mt-1">Performance overview</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Rounds Survived', value: `${stats.survivedRounds}/7` },
          { label: 'Event Ranking', value: `Top ${Math.round((stats.survivedRounds / 7) * 100)}%` },
        ].map(({ label, value }) => (
          <div key={label} className="h-card p-4 text-center">
            <p className="text-2xl font-black text-white">{value}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-900/60 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="h-card p-5">
        <p className="text-xs font-black uppercase tracking-widest text-red-900/60 mb-4">Round-by-round</p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={chartData} barSize={28}>
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#4a1515' }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((entry: any, i: number) => (
                <Cell key={i} fill={
                  entry.status === 'SURVIVED' ? '#22c55e' :
                  entry.status === 'ELIMINATED' ? '#ef4444' : '#1a3030'
                } />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {stats.eliminatedAt && (
        <div className="h-card p-4 border border-red-600/30 bg-red-600/5">
          <p className="text-xs font-black uppercase tracking-widest text-red-900/60">Eliminated at</p>
          <p className="text-base font-bold text-red-500 mt-1">{stats.eliminatedAt}</p>
        </div>
      )}
    </div>
  )
}