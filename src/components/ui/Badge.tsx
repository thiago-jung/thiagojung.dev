// /src/components/ui/Badge.tsx
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  [
    'inline-flex items-center',
    'font-mono text-xs font-medium tracking-wide',
    'rounded-md border',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'bg-accent-subtle border-accent/20 text-accent',
        warm: 'bg-warm-subtle border-warm/20 text-warm',
        neutral: 'bg-white/5 border-border text-text-secondary',
      },
      size: {
        sm: 'px-2 py-0.5 text-[10px]',
        md: 'px-3 py-1',
        lg: 'px-4 py-1.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}
