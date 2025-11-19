import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@shared/utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-element-gap">
        {label && (
          <label className="text-label-m text-text-primary peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {label}
          </label>
        )}
        <input
          className={cn(
            'flex h-14 w-full rounded-input border border-background-divider bg-background-card',
            'px-4 py-3 text-paragraph-m text-text-primary',
            'ring-offset-background-canvas file:border-0 file:bg-transparent file:text-paragraph-m file:font-medium',
            'placeholder:text-text-tertiary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-canvas',
            'transition-all duration-200',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-actions-destructive focus-visible:ring-actions-destructive'
              : 'focus-visible:border-primary',
            className,
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-label-s text-actions-destructive">{error}</p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
