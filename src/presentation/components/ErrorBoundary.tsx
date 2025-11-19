import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary'
import { ErrorFallback } from './ErrorFallback'
import type { ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: React.ComponentType<{ error: Error; resetErrorBoundary: () => void }>
}

export function ErrorBoundary({ children, fallback = ErrorFallback }: ErrorBoundaryProps) {
  return (
    <ReactErrorBoundary FallbackComponent={fallback}>
      {children}
    </ReactErrorBoundary>
  )
}

