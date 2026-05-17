import React from 'react'

type GlowButtonProps = {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export function GlowButton({
  variant = 'primary',
  children,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
}: GlowButtonProps) {
  // ✅ Declared once, outside any block
  const baseStyles =
    'inline-flex items-center justify-center px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed'

  // ✅ variantStyles declared once using a plain object lookup — no if/else scope issues
  const variantMap: Record<string, string> = {
    primary:   'bg-red-600/20 border border-red-600 text-red-500 hover:bg-red-600/30',
    secondary: 'bg-white/5 border border-white/20 text-white hover:bg-white/10',
    danger:    'bg-red-900/30 border border-red-700 text-red-400 hover:bg-red-900/50',
    ghost:     'bg-transparent border border-transparent text-white/60 hover:text-white',
  }

  const variantStyles = variantMap[variant] ?? variantMap.primary

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  )
}

export default GlowButton