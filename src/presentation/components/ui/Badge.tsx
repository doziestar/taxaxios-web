import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@shared/utils/cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?:
    | 'pending'
    | 'processed'
    | 'failed'
    | 'active'
    | 'inactive'
    | 'approved'
    | 'rejected'
    | 'draft'
    | 'submitted'
    | 'paye'
    | 'wht'
    | 'vat'
    | 'nhf'
    | 'corporate'
    | 'pension'
  size?: 'sm' | 'md' | 'lg'
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'pending', size = 'md', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-pill border font-medium',
          {
            // Status variants
            'badge-pending': variant === 'pending',
            'badge-processed': variant === 'processed',
            'badge-failed': variant === 'failed',
            'badge-active': variant === 'active',
            'badge-inactive': variant === 'inactive',
            'badge-processed': variant === 'approved',
            'badge-failed': variant === 'rejected',
            'bg-status-draft/20 text-status-draft border-status-draft/30': variant === 'draft',
            'bg-status-submitted/20 text-status-submitted border-status-submitted/30':
              variant === 'submitted',
            // Tax type variants
            'badge-paye': variant === 'paye',
            'badge-wht': variant === 'wht',
            'badge-vat': variant === 'vat',
            'badge-nhf': variant === 'nhf',
            'badge-corporate': variant === 'corporate',
            'badge-pension': variant === 'pension',
            // Sizes
            'px-2 py-0.5 text-subheading-xs': size === 'sm',
            'px-3 py-1 text-label-s': size === 'md',
            'px-4 py-1.5 text-label-m': size === 'lg',
          },
          className,
        )}
        {...props}
      />
    )
  },
)

Badge.displayName = 'Badge'

