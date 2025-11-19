import { NavLink } from 'react-router-dom'
import { useAuth } from '@infrastructure/auth/AuthProvider'
import { cn } from '@shared/utils/cn'
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Building2,
  User as UserIcon,
} from 'lucide-react'

interface NavItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string }>
}

const getNavItems = (role: string): NavItem[] => {
  const baseItems: Record<string, NavItem[]> = {
    admin: [
      { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Users', path: '/admin/users', icon: Users },
    ],
    bank: [
      { label: 'Dashboard', path: '/bank/dashboard', icon: LayoutDashboard },
      { label: 'Transactions', path: '/bank/transactions', icon: CreditCard },
    ],
    company: [
      { label: 'Dashboard', path: '/company/dashboard', icon: LayoutDashboard },
      { label: 'Documents', path: '/company/documents', icon: FileText },
    ],
    user: [
      { label: 'Dashboard', path: '/user/dashboard', icon: LayoutDashboard },
      { label: 'Profile', path: '/user/profile', icon: UserIcon },
    ],
  }

  return baseItems[role] || []
}

export function Sidebar() {
  const { user } = useAuth()
  const navItems = getNavItems(user?.role || '')

  return (
    <aside className="w-64 bg-card border-r flex flex-col">
      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold capitalize">{user?.role} Portal</h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

