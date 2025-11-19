import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from 'react-error-boundary'
import { HelmetProvider } from 'react-helmet-async'
import { ErrorFallback } from '@presentation/components/ErrorFallback'
import { LandingPage } from '@presentation/pages/LandingPage'
import { LoginPage } from '@presentation/features/auth/pages/LoginPage'
import { NotFoundPage } from '@presentation/pages/NotFoundPage'
import { TaxCalculatorPage } from '@presentation/pages/TaxCalculatorPage'
import { PricingPage } from '@presentation/pages/PricingPage'
import { FeaturesPage } from '@presentation/pages/FeaturesPage'
import { AboutPage } from '@presentation/pages/AboutPage'
import { ContactPage } from '@presentation/pages/ContactPage'
import { FAQPage } from '@presentation/pages/FAQPage'
import './index.css'

function LandingApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/calculator" element={<TaxCalculatorPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <LandingApp />
      </ErrorBoundary>
    </HelmetProvider>
  </StrictMode>,
)
