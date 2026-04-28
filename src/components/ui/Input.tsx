import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const inputVariants = cva(
  [
    'flex w-full min-h-10 border text-sm transition-colors',
    'bg-[var(--prophero-elevated)] text-[var(--prophero-text-primary)]',
    'border-[var(--prophero-border)]',
    'placeholder:text-[var(--prophero-text-muted)]',
    'focus-visible:outline-none focus-visible:border-[var(--prophero-border-focus)]',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--prophero-surface-hover)]',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium',
  ],
  {
    variants: {
      variant: {
        default:
          'rounded-[var(--prophero-radius-md)] px-3 py-2 shadow-[var(--prophero-shadow-sm)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, type = 'text', ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant }), className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'
