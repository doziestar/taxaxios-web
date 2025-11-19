import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@shared/utils/cn'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-canvas',
          'disabled:pointer-events-none disabled:opacity-50',
          {
            // Primary - Cobalt filled pill
            'bg-primary text-primary-foreground rounded-button h-14 px-6 shadow-elevated hover:bg-primary-hover hover:shadow-card-hover active:bg-primary-pressed':
              variant === 'default',
            // Destructive
            'bg-actions-destructive text-white rounded-button h-14 px-6 hover:bg-actions-destructive/90':
              variant === 'destructive',
            // Outline - Ghost with border
            'border border-primary text-primary bg-transparent rounded-button h-14 px-6 hover:bg-primary/10':
              variant === 'outline',
            // Secondary
            'bg-background-panel text-text-primary rounded-button h-14 px-6 hover:bg-background-card':
              variant === 'secondary',
            // Ghost
            'text-text-primary rounded-button h-14 px-6 hover:bg-background-card':
              variant === 'ghost',
            // Link
            'text-primary underline-offset-4 hover:underline p-0 h-auto':
              variant === 'link',
            // Sizes
            'h-10 px-4 text-label-m': size === 'sm',
            'h-14 px-6 text-label-l': size === 'default',
            'h-16 px-8 text-label-xl': size === 'lg',
            'h-11 w-11 p-0': size === 'icon',
          },
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)

Button.displayName = 'Button'
