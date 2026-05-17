import React from 'react'
import Link from 'next/link'
import { Logo } from '@/components/layout/Logo'

const portals = [
  {
    href: '/admin/login',
    label: 'Admin Portal',
    desc: 'Secure management console for system operators.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    color: 'border-red-900/30 hover:border-red-500',
    labelColor: 'group-hover:text-red-500',
    arrowColor: 'text-red-900 group-hover:text-red-500',
  },
  {
    href: '/volunteer/login',
    label: 'Crew Portal',
    desc: 'Field access for real-time player verification.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'border-red-900/30 hover:border-red-500',
    labelColor: 'group-hover:text-red-500',
    arrowColor: 'text-red-900 group-hover:text-red-500',
  },
  {
    href: '/player/login',
    label: 'Player Portal',
    desc: 'Check your status, round progress, leaderboard and achievements.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: 'border-red-900/30 hover:border-red-500',
    labelColor: 'group-hover:text-red-500',
    arrowColor: 'text-red-900 group-hover:text-red-500',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#051919] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <Logo className="justify-center mb-8 scale-150" />
          <p className="text-red-900/60 max-w-xl mx-auto text-sm uppercase tracking-[0.4em] font-bold">
            Unified Event Protocol &amp; Verification
          </p>
        </div>

        {/* Portal cards — 3 columns on md+, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {portals.map((portal) => (
            <Link
              key={portal.href}
              href={portal.href}
              className={`group relative flex flex-col p-8 h-full bg-[#0a2424] border ${portal.color} hover:border-red-500 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.4)]`}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-colors" />

              {/* Icon */}
              <div className="w-14 h-14 border border-red-900/30 group-hover:border-red-500/50 flex items-center justify-center mb-6 text-red-900/50 group-hover:text-red-500 transition-all relative z-10">
                {portal.icon}
              </div>

              <h2 className={`text-base font-black text-white uppercase tracking-[0.2em] mb-3 ${portal.labelColor} transition-colors relative z-10`}>
                {portal.label}
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 relative z-10 flex-1">
                {portal.desc}
              </p>

              <div className={`mt-auto flex items-center text-[10px] font-black uppercase tracking-[0.3em] ${portal.arrowColor} transition-colors relative z-10`}>
                Initiate Sequence
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
