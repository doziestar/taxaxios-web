import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@infrastructure/auth/AuthProvider";
import { ProtectedRoute } from "@presentation/components/ProtectedRoute";
import { Layout } from "@presentation/layouts/Layout";
import { ErrorFallback } from "@presentation/components/ErrorFallback";
import { AdminDashboard } from "@presentation/features/admin/pages/AdminDashboard";
import { AdminUsers } from "@presentation/features/admin/pages/AdminUsers";
import { LoginPage } from "@presentation/features/auth/pages/LoginPage";
import { NotFoundPage } from "@presentation/pages/NotFoundPage";
import { LandingPage } from "@presentation/pages/LandingPage";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function AdminApp() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute requiredRole="admin">
                <Layout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route
                      path=""
                      element={<Navigate to="dashboard" replace />}
                    />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <QueryClientProvider client={queryClient}>
        <AdminApp />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
);
