import { Outlet } from 'react-router-dom'
import { Sidebar } from '@presentation/components/Sidebar'
import { Header } from '@presentation/components/Header'
import type { ReactNode } from 'react'

interface LayoutProps {
  children?: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  )
}

