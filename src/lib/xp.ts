export const XP_TABLE = {
  REGISTERED:          50,
  SURVIVED_ROUND:     100,
  ELIMINATED_HONORABLY: 25,
  CHAMPION_BONUS:     500,
} as const

export function calculateXP(
  rounds: { status: string }[]
): number {
  let xp = XP_TABLE.REGISTERED
  for (const r of rounds) {
    if (r.status === 'SURVIVED')
      xp += XP_TABLE.SURVIVED_ROUND
    if (r.status === 'ELIMINATED')
      xp += XP_TABLE.ELIMINATED_HONORABLY
  }
  if (rounds.every(r => r.status === 'SURVIVED'))
    xp += XP_TABLE.CHAMPION_BONUS
  return xp
}

// Level 1 = 0–199, Level 2 = 200–499, +300 each
export function calculateLevel(xp: number): number {
  if (xp < 200) return 1
  return Math.floor((xp - 200) / 300) + 2
}

export function xpToNextLevel(xp: number) {
  const level = calculateLevel(xp)
  const thresholds =
    [0,200,500,800,1100,1400,1700,2000,Infinity]
  return {
    current: xp,
    needed: thresholds[level] ?? Infinity,
    level,
  }
}

export function checkAchievements(
  rounds: { round: string; status: string }[],
  isRegistered: boolean
): string[] {
    const earned: string[] = []
  if (isRegistered) earned.push('FIRST_SCAN')
  const s = rounds.filter(r => r.status === 'SURVIVED')
  if (s.some(r => r.round === 'PRELIMINARY'))
    earned.push('SURVIVED_ROUND_1')
  if (s.some(r => r.round === 'HITCH_HIKE'))
    earned.push('SURVIVED_ROUND_3')
  if (s.length >= 5) earned.push('SURVIVOR')
  if (s.some(r => r.round === 'THE_WRIGHT_WAY'))
    earned.push('FINALIST')
  if (s.length === 7) earned.push('CHAMPION')
  return earned
}