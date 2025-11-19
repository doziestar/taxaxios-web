import { useAuth } from '@infrastructure/auth/AuthProvider'
import { LogOut, User } from 'lucide-react'
import { Button } from '@presentation/components/ui/Button'

export function Header() {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold">TaxAxios</h1>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">
            {user?.firstName} {user?.lastName}
          </span>
          <span className="text-xs text-muted-foreground capitalize">({user?.role})</span>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </header>
  )
}

