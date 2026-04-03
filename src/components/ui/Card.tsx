// /src/components/ui/Card.tsx
'use client'

import { useRef, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { throttle } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enable mouse-following glow effect on hover */
  glowOnHover?: boolean
  /** Accent color for glow — defaults to accent */
  glowColor?: string
}

export function Card({
  className,
  glowOnHover = false,
  glowColor = 'var(--color-accent)',
  children,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback(
    throttle((e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || !glowOnHover) return
      const rect = cardRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      cardRef.current.style.setProperty('--glow-x', `${x}px`)
      cardRef.current.style.setProperty('--glow-y', `${y}px`)
    }, 16), // ~60fps
    [glowOnHover]
  )

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return
    cardRef.current.style.removeProperty('--glow-x')
    cardRef.current.style.removeProperty('--glow-y')
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={glowOnHover ? handleMouseMove : undefined}
      onMouseLeave={glowOnHover ? handleMouseLeave : undefined}
      className={cn(
        'relative rounded-xl border border-border bg-surface/50',
        'transition-colors duration-150',
        'hover:border-border-hover',
        glowOnHover && [
          'before:pointer-events-none before:absolute before:inset-0',
          'before:rounded-xl before:opacity-0 hover:before:opacity-100',
          'before:transition-opacity before:duration-300',
          'before:bg-[radial-gradient(300px_circle_at_var(--glow-x)_var(--glow-y),var(--color-accent-glow),transparent)]',
        ],
        className
      )}
      {...props}
    >
      {/* Content sits above the glow pseudo-element */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
