export function XPBar({ xp, level, needed }: {
  xp: number; level: number; needed: number
}) {
  const prev =
    level === 1 ? 0
    : level === 2 ? 200
    : 200 + (level - 2) * 300
  const range = needed - prev
  const pct = Math.min(100,
    Math.round(((xp - prev) / range) * 100)
  )

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-yellow-500">
          Level {level}
        </span>
        <span className="text-red-900/60">
          {xp} / {needed} XP
        </span>
      </div>
      <div className="h-2 bg-red-950/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-yellow-500 rounded-full
            transition-all duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}