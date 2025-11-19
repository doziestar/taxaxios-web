import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@infrastructure/auth/AuthProvider'
import { ProtectedRoute } from '@presentation/components/ProtectedRoute'
import { Layout } from '@presentation/layouts/Layout'

// Admin routes
import { AdminDashboard } from '@presentation/features/admin/pages/AdminDashboard'
import { AdminUsers } from '@presentation/features/admin/pages/AdminUsers'

// Bank routes
import { BankDashboard } from '@presentation/features/bank/pages/BankDashboard'
import { BankTransactions } from '@presentation/features/bank/pages/BankTransactions'

// Company routes
import { CompanyDashboard } from '@presentation/features/company/pages/CompanyDashboard'
import { CompanyDocuments } from '@presentation/features/company/pages/CompanyDocuments'

// User routes
import { UserDashboard } from '@presentation/features/user/pages/UserDashboard'
import { UserProfile } from '@presentation/features/user/pages/UserProfile'

// Auth routes
import { LoginPage } from '@presentation/features/auth/pages/LoginPage'
import { NotFoundPage } from '@presentation/pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Admin routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute requiredRole="admin">
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Bank routes */}
          <Route
            path="/bank/*"
            element={
              <ProtectedRoute requiredRole="bank">
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<BankDashboard />} />
                    <Route path="transactions" element={<BankTransactions />} />
                    <Route path="" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Company routes */}
          <Route
            path="/company/*"
            element={
              <ProtectedRoute requiredRole="company">
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<CompanyDashboard />} />
                    <Route path="documents" element={<CompanyDocuments />} />
                    <Route path="" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* User routes */}
          <Route
            path="/user/*"
            element={
              <ProtectedRoute requiredRole="user">
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<UserDashboard />} />
                    <Route path="profile" element={<UserProfile />} />
                    <Route path="" element={<Navigate to="dashboard" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

