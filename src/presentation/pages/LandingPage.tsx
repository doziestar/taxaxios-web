import { Link } from 'react-router-dom'
import { Button } from '@presentation/components/ui/Button'
import { Card } from '@presentation/components/ui/Card'
import { SEO } from '@shared/components/SEO'
import {
  Shield,
  Zap,
  Users,
  Building2,
  CreditCard,
  FileText,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Lock,
  Globe,
} from 'lucide-react'

export function LandingPage() {
  const features = [
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Bank-level security with full compliance for all tax regulations',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Process transactions and documents in real-time with instant updates',
    },
    {
      icon: Users,
      title: 'Multi-Role Support',
      description: 'Seamless experience for admins, banks, companies, and users',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights and reporting for better decision making',
    },
    {
      icon: Lock,
      title: 'Role-Based Access',
      description: 'Granular permissions ensuring data security and privacy',
    },
    {
      icon: Globe,
      title: 'Cloud-Based',
      description: 'Access your data from anywhere, anytime with cloud infrastructure',
    },
  ]

  const benefits = [
    'Streamlined tax processing workflow',
    'Real-time transaction tracking',
    'Automated document management',
    'Comprehensive audit trails',
    'Multi-tenant architecture',
    '24/7 system availability',
  ]

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'TaxAxios',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Premium tax & payroll automation platform with intelligent compliance, effortless sophistication, and data-driven insights.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
    },
    featureList: [
      'Tax Management',
      'Payroll Automation',
      'Tax Compliance',
      'Document Management',
      'Analytics Dashboard',
      'Multi-Role Support',
    ],
  }

  return (
    <>
      <SEO
        title="Modern Tax Management Platform"
        description="Streamline your tax operations with TaxAxios - a comprehensive platform designed for businesses, banks, and financial institutions. Secure, fast, and reliable tax management with intelligent compliance."
        keywords={[
          'tax management',
          'payroll automation',
          'tax compliance',
          'tax software',
          'payroll software',
          'financial management',
          'tax automation',
          'business tax',
          'corporate tax',
        ]}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-background-canvas">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 glass-card border-b border-background-divider">
          <div className="container mx-auto safe-area">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-widget bg-primary text-primary-foreground">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="text-title-h6 font-semibold text-text-primary">TaxAxios</span>
              </div>
              <div className="flex items-center gap-4">
                <Link to="/calculator">
                  <Button variant="ghost" size="sm">
                    Calculator
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button variant="ghost" size="sm">
                    Pricing
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="sm">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="container mx-auto safe-area">
            <div className="mx-auto max-w-4xl text-center animate-fade-in">
              <h1 className="text-title-hero text-text-primary">
                Modern Tax Management
                <span className="block text-primary">Platform</span>
              </h1>
              <p className="mt-6 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
                Streamline your tax operations with our comprehensive platform designed for
                businesses, banks, and financial institutions. Secure, fast, and reliable.
              </p>
              <div className="mt-hero-cta flex items-center justify-center gap-6">
                <Link to="/login">
                  <Button size="lg">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/calculator">
                  <Button size="lg" variant="outline">
                    Try Calculator
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto safe-area">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Everything you need to manage taxes
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Powerful features designed to simplify tax processing and compliance
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-section-gap sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <Card
                    key={feature.title}
                    variant="hover"
                    className="card-padding animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-title-h6 text-text-primary">{feature.title}</h3>
                    <p className="mt-2 text-paragraph-m text-text-secondary">
                      {feature.description}
                    </p>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 sm:py-32 bg-background-panel">
          <div className="container mx-auto safe-area">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-title-h2 text-text-primary">Why choose TaxAxios?</h2>
                <p className="mt-6 text-paragraph-l text-text-secondary">
                  Built for modern businesses that need reliable, scalable, and secure tax
                  management solutions.
                </p>
                <ul className="mt-8 space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-actions-positive" />
                      <span className="text-paragraph-m text-text-secondary">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-1 gap-8">
                <Card variant="hover" className="card-padding">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary">
                      <Building2 className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">
                        For Companies
                      </h3>
                      <p className="mt-1 text-paragraph-s text-text-tertiary">
                        Manage documents and compliance effortlessly
                      </p>
                    </div>
                  </div>
                </Card>
                <Card variant="hover" className="card-padding">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary">
                      <CreditCard className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">For Banks</h3>
                      <p className="mt-1 text-paragraph-s text-text-tertiary">
                        Process transactions with confidence and speed
                      </p>
                    </div>
                  </div>
                </Card>
                <Card variant="hover" className="card-padding">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary">
                      <Users className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">
                        For Everyone
                      </h3>
                      <p className="mt-1 text-paragraph-s text-text-tertiary">
                        Simple interface for all your tax needs
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 sm:py-32">
          <div className="container mx-auto safe-area">
            <Card variant="elevated" className="mx-auto max-w-4xl card-padding text-center">
              <h2 className="text-title-h2 text-text-primary">Ready to get started?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-paragraph-l text-text-secondary">
                Join thousands of businesses already using TaxAxios to streamline their tax
                operations.
              </p>
              <div className="mt-8 flex items-center justify-center gap-6">
                <Link to="/login">
                  <Button size="lg">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-background-divider bg-background-panel">
          <div className="container mx-auto safe-area py-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-widget bg-primary text-primary-foreground">
                    <FileText className="h-6 w-6" />
                  </div>
                  <span className="text-title-h6 font-semibold text-text-primary">TaxAxios</span>
                </div>
                <p className="text-paragraph-s text-text-tertiary">
                  Modern tax management platform for businesses of all sizes.
                </p>
              </div>
              <div>
                <h4 className="text-label-l text-text-primary mb-4">Product</h4>
                <ul className="space-y-2">
                  <li>
                    <Link to="/features" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link to="/pricing" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link to="/calculator" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Tax Calculator
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-label-l text-text-primary mb-4">Company</h4>
                <ul className="space-y-2">
                  <li>
                    <Link to="/about" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-label-l text-text-primary mb-4">Support</h4>
                <ul className="space-y-2">
                  <li>
                    <Link to="/faq" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/login" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                      Sign In
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-background-divider pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-paragraph-s text-text-tertiary">
                © {new Date().getFullYear()} TaxAxios. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link to="#" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link to="#" className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
