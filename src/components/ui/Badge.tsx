import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center font-medium transition-colors',
  {
    variants: {
      variant: {
        module:
          'rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase bg-[var(--brand-blue-soft)] text-[var(--prophero-blue-300)] border border-[rgba(32,80,246,0.25)]',
        ops: 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[var(--brand-blue-soft)] text-[var(--prophero-blue-300)] border border-[rgba(32,80,246,0.25)]',
        rev: 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[rgba(74,222,128,0.12)] text-[var(--prophero-green-400)] border border-[var(--prophero-green-800)]',
        neutral:
          'rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[var(--prophero-surface-hover)] text-[var(--prophero-text-secondary)] border border-[var(--prophero-border)]',
        product:
          'rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, className }))}
        {...props}
      />
    )
  }
)
Badge.displayName = 'Badge'

export { Badge, badgeVariants }
