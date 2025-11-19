import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@shared/utils/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'hover'
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass-card rounded-card text-card-foreground',
          {
            'shadow-card': variant === 'default',
            'shadow-elevated': variant === 'elevated',
            'glass-card-hover shadow-card': variant === 'hover',
          },
          className,
        )}
        {...props}
      />
    )
  },
)

Card.displayName = 'Card'
