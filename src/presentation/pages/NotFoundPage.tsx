import { Link } from 'react-router-dom'
import { Button } from '@presentation/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
        <Link to="/login">
          <Button>Go to Login</Button>
        </Link>
      </div>
    </div>
  )
}

