'use client'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import Link from 'next/link'
import {
  LayoutDashboard, Trophy, Medal,
  History, BarChart2, User, LogOut
} from 'lucide-react'

export default function PlayerLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { playerNumber: string }
}) {
  const path = usePathname()
  const router = useRouter()
  const base = `/player/${params.playerNumber}`

  const nav = [
    { href: `${base}/home`,    label: 'Home',        icon: LayoutDashboard },
    { href: `${base}/board`,   label: 'Board',       icon: Trophy },
    { href: `${base}/badges`,  label: 'Badges',      icon: Medal },
    { href: `${base}/history`, label: 'History',     icon: History },
    { href: `${base}/stats`,   label: 'Stats',       icon: BarChart2 },
    { href: `${base}/profile`, label: 'Profile',     icon: User },
  ]

  const logout = () => {
    document.cookie =
      'player-token=;expires=Thu,01 Jan 1970 00:00:00 UTC;path=/'
    router.push('/player/login')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-14 sticky top-0 z-40 bg-[#0a2424]
        border-b border-border flex items-center justify-between px-4">
        <span className="font-black text-white uppercase
          tracking-[0.2em] text-sm">
          Player <span className="text-red-500">
            #{params.playerNumber}
          </span>
        </span>
        <button onClick={logout}
          className="text-xs text-red-900/60
            hover:text-red-500 flex items-center gap-1">
          <LogOut className="w-4 h-4"/> Exit
        </button>
      </header>
      <main className="flex-1 pb-20 px-4 py-6
        max-w-md mx-auto w-full">
        {children}
      </main>
      <nav className="fixed bottom-0 inset-x-0 h-16 bg-[#0a2424]
        border-t border-red-900/20 flex items-center
        justify-around z-40">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href}
            className={`flex flex-col items-center gap-1
              text-[10px] font-bold uppercase tracking-widest
              ${path === href
                ? 'text-red-500'
                : 'text-slate-500 hover:text-red-400'
              }`}>
            <Icon className="w-5 h-5"/>{label}
          </Link>
        ))}
      </nav>
    </div>
  )
}