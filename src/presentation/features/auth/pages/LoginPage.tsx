import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@infrastructure/auth/AuthProvider'
import { Button } from '@presentation/components/ui/Button'
import { Card } from '@presentation/components/ui/Card'
import { LandingHeader } from '@presentation/components/LandingHeader'
import { LandingFooter } from '@presentation/components/LandingFooter'
import { FileText } from 'lucide-react'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password)
      // Redirect based on user role
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      const role = user.role || 'user'
      navigate(`/${role}/dashboard`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background-canvas flex flex-col">
      <LandingHeader />
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md card-padding">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-widget bg-primary text-primary-foreground">
              <FileText className="h-6 w-6" />
            </div>
            <h1 className="text-title-h2 text-text-primary">TaxAxios</h1>
          </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-input rounded-md bg-background"
              placeholder="Enter your password"
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
          <div className="mt-4 text-center">
            <p className="text-paragraph-s text-text-tertiary">
              Don't have an account?{' '}
              <Link to="/" className="text-primary hover:underline">
                Get Started
              </Link>
            </p>
          </div>
        </form>
        </Card>
      </div>
      <LandingFooter />
    </div>
  )
}

