import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { AuthUser, User } from '@domain/models/User'
import { authService } from '@application/services/authService'
import { useAuthStore } from '@application/stores/authStore'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, setUser, clearUser } = useAuthStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing auth on mount
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
      } catch {
        clearUser()
      }
    }
    setIsLoading(false)
  }, [setUser, clearUser])

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password)
    if (response.success && response.data) {
      const authUser = response.data as AuthUser
      localStorage.setItem('auth_token', authUser.token)
      if (authUser.refreshToken) {
        localStorage.setItem('refresh_token', authUser.refreshToken)
      }
      localStorage.setItem('user', JSON.stringify(authUser))
      setUser(authUser)
    } else {
      throw new Error(response.error?.message || 'Login failed')
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } finally {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('user')
      clearUser()
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

