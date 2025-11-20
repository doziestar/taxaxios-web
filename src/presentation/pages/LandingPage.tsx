import { Link } from "react-router-dom";
import { Button } from "@presentation/components/ui/Button";
import { Card } from "@presentation/components/ui/Card";
import { Badge } from "@presentation/components/ui/Badge";
import { SEO } from "@shared/components/SEO";
import { LandingHeader } from "@presentation/components/LandingHeader";
import { LandingFooter } from "@presentation/components/LandingFooter";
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
  Globe,
  Calculator,
  TrendingUp,
  Wallet,
  FileCheck,
  Brain,
  Play,
  Star,
  Clock,
  Target,
  Award,
  Sparkles,
  ArrowRightCircle,
  Layers,
  Smartphone,
  Monitor,
  Cloud,
  CheckCircle2,
} from "lucide-react";

export function LandingPage() {
  const stats = [
    { value: "10,000+", label: "Active Users", icon: Users },
    { value: "500+", label: "Companies", icon: Building2 },
    { value: "99.9%", label: "Uptime", icon: Shield },
    { value: "₦50B+", label: "Processed Annually", icon: CreditCard },
  ];

  const features = [
    {
      icon: Calculator,
      title: "Automated Tax Calculations",
      description:
        "Real-time calculations for PAYE, WHT, VAT, NHF, Corporate Tax, and Pension with precision",
    },
    {
      icon: TrendingUp,
      title: "Tax Forecasting & Advisory",
      description:
        "Predict future obligations with AI-powered forecasting and personalized tax advice",
    },
    {
      icon: Building2,
      title: "Multi-Company Management",
      description:
        "Seamlessly manage parent companies and subsidiaries from a single dashboard",
    },
    {
      icon: Wallet,
      title: "Employee Tax Wallet",
      description:
        "Employees get real-time tax breakdowns, payslips, and certificate requests",
    },
    {
      icon: FileCheck,
      title: "Document Management & OCR",
      description:
        "Upload, process, and manage documents with intelligent OCR and classification",
    },
    {
      icon: Zap,
      title: "Payroll Automation",
      description:
        "Automated salary calculations, tax deductions, and remittance processing",
    },
    {
      icon: Brain,
      title: "AI Tax Assistant",
      description:
        "Get instant answers to tax questions with our intelligent AI assistant",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Comprehensive dashboards with real-time metrics and actionable insights",
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description:
        "Enterprise-grade security with encryption, RBAC, and comprehensive audit trails",
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Sign Up & Onboard",
      description:
        "Create your account, add your company details, and invite your team members",
      icon: Users,
    },
    {
      step: "2",
      title: "Configure Tax Rules",
      description:
        "Set up your tax rules, employee profiles, and compliance requirements",
      icon: Layers,
    },
    {
      step: "3",
      title: "Automate Payroll",
      description:
        "Run automated payroll with real-time tax calculations and deductions",
      icon: Zap,
    },
    {
      step: "4",
      title: "Monitor & Report",
      description:
        "Track compliance, generate reports, and get insights from your dashboard",
      icon: BarChart3,
    },
  ];

  const userTypes = [
    {
      icon: Building2,
      title: "Business Admins",
      description: "Manage payroll, subsidiaries, and tax filings with ease",
      features: [
        "Multi-company oversight",
        "Payroll automation",
        "Tax compliance",
        "Document management",
      ],
      color: "text-primary",
    },
    {
      icon: Users,
      title: "Employees",
      description:
        "View salary breakdowns, tax insights, and request certificates",
      features: [
        "Tax wallet",
        "Payslip access",
        "Tax forecasting",
        "Certificate requests",
      ],
      color: "text-actions-positive",
    },
    {
      icon: CreditCard,
      title: "Bank Admins",
      description:
        "Monitor transactions, remittances, and compliance in real-time",
      features: [
        "Transaction monitoring",
        "Remittance processing",
        "Compliance tracking",
        "Analytics",
      ],
      color: "text-primary",
    },
    {
      icon: Shield,
      title: "Platform Admins",
      description: "Control all entities, rules, and compliance workflows",
      features: [
        "System management",
        "Tax rule configuration",
        "Audit logs",
        "User management",
      ],
      color: "text-actions-warning",
    },
  ];

  const capabilities = [
    {
      category: "Tax Compliance",
      items: [
        "PAYE Automation",
        "WHT Processing",
        "VAT Management",
        "NHF Contributions",
        "Corporate Tax",
        "TDS for Contractors",
      ],
    },
    {
      category: "Payroll & Payments",
      items: [
        "Automated Payroll",
        "Salary Calculations",
        "Tax Deductions",
        "Remittance Processing",
        "Multi-currency Support",
      ],
    },
    {
      category: "Document Management",
      items: [
        "OCR Processing",
        "Document Classification",
        "Certificate Generation",
        "Invoice Management",
        "Receipt Tracking",
      ],
    },
    {
      category: "Analytics & Reporting",
      items: [
        "Real-time Dashboards",
        "Tax Forecasting",
        "Compliance Reports",
        "Financial Insights",
        "Custom Reports",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CFO, TechCorp Ltd",
      content:
        "TaxAxios transformed our tax management. We save 20+ hours per month on compliance tasks.",
      rating: 5,
    },
    {
      name: "Michael Adebayo",
      role: "HR Director, Growth Industries",
      content:
        "The multi-company feature is a game-changer. Managing our subsidiaries has never been easier.",
      rating: 5,
    },
    {
      name: "David Okonkwo",
      role: "Tax Consultant",
      content:
        "The AI assistant provides accurate guidance, and the forecasting tools are incredibly valuable.",
      rating: 5,
    },
  ];

  const integrations = [
    { name: "Banking APIs", icon: CreditCard },
    { name: "Accounting Software", icon: FileText },
    { name: "HR Systems", icon: Users },
    { name: "Payment Gateways", icon: Globe },
  ];

  const benefits = [
    "Streamlined tax processing workflow",
    "Real-time transaction tracking",
    "Automated document management",
    "Comprehensive audit trails",
    "Multi-tenant architecture",
    "24/7 system availability",
    "Mobile app for employees",
    "API access for integrations",
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TaxAxios",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Premium tax & payroll automation platform with intelligent compliance, effortless sophistication, and data-driven insights.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "150",
    },
    featureList: [
      "Tax Management",
      "Payroll Automation",
      "Tax Compliance",
      "Document Management",
      "Analytics Dashboard",
      "Multi-Role Support",
    ],
  };

  return (
    <>
      <SEO
        title="Modern Tax Management Platform"
        description="Streamline your tax operations with TaxAxios - a comprehensive platform designed for businesses, banks, and financial institutions. Secure, fast, and reliable tax management with intelligent compliance."
        keywords={[
          "tax management",
          "payroll automation",
          "tax compliance",
          "tax software",
          "payroll software",
          "financial management",
          "tax automation",
          "business tax",
          "corporate tax",
        ]}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-background-canvas">
        <LandingHeader />

        {/* Hero Section */}
        <section className="relative overflow-hidden py-12 sm:py-20 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-5xl text-center animate-fade-in">
              <Badge variant="active" size="lg" className="mb-4 sm:mb-6">
                <Sparkles className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">
                  Premium Tax & Payroll Automation Platform
                </span>
                <span className="sm:hidden">Premium Platform</span>
              </Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-title-hero text-text-primary px-4">
                Simplify Tax Compliance
                <span className="block text-primary">
                  With Intelligent Automation
                </span>
              </h1>
              <p className="mt-4 sm:mt-6 text-paragraph-m sm:text-paragraph-l text-text-secondary max-w-2xl mx-auto px-4">
                All-in-one tax & payroll platform for businesses, employees, and
                banks.
              </p>
              <div className="mt-hero-cta flex items-center justify-center gap-4 sm:gap-6 flex-wrap px-4">
                <Link to="/login" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/calculator" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Try Tax Calculator
                  </Button>
                </Link>
                <Link to="/pricing" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="ghost"
                    className="w-full sm:w-auto"
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>
              <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-paragraph-s text-text-tertiary px-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-actions-positive" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-actions-positive" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-actions-positive" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 sm:py-16 bg-background-panel border-y border-background-divider">
          <div className="container mx-auto safe-area px-4">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 md:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="text-center animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-center mb-3">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-title-h3 text-text-primary font-bold">
                      {stat.value}
                    </div>
                    <div className="text-paragraph-s text-text-tertiary mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Everything you need to manage taxes
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Powerful features designed to simplify tax processing, payroll
                management, and compliance
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-section-gap sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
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
                    <h3 className="mt-6 text-title-h6 text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-paragraph-m text-text-secondary">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 sm:py-24 lg:py-32 bg-background-panel">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">How It Works</h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Get started in minutes with our simple, intuitive process
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {howItWorks.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.step} className="relative">
                    <Card
                      variant="hover"
                      className="card-padding text-center animate-slide-up"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="flex items-center justify-center mb-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-title-h4 font-bold">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex items-center justify-center mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-title-h6 text-text-primary mb-2">
                        {step.title}
                      </h3>
                      <p className="text-paragraph-m text-text-secondary">
                        {step.description}
                      </p>
                    </Card>
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-0">
                        <ArrowRightCircle className="h-8 w-8 text-primary/30" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* For Different Users Section */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Built for Everyone
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Tailored experiences for every role in your organization
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {userTypes.map((userType, index) => {
                const Icon = userType.icon;
                return (
                  <Card
                    key={userType.title}
                    variant="hover"
                    className="card-padding animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 ${userType.color}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-title-h6 text-text-primary">
                      {userType.title}
                    </h3>
                    <p className="mt-2 text-paragraph-m text-text-secondary mb-4">
                      {userType.description}
                    </p>
                    <ul className="space-y-2">
                      {userType.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-actions-positive" />
                          <span className="text-paragraph-s text-text-tertiary">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Key Capabilities Section */}
        <section className="py-16 sm:py-24 lg:py-32 bg-background-panel">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Comprehensive Capabilities
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Everything you need for complete tax and payroll management
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((capability, index) => (
                <Card
                  key={capability.category}
                  variant="hover"
                  className="card-padding animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-title-h6 text-text-primary mb-4">
                    {capability.category}
                  </h3>
                  <ul className="space-y-3">
                    {capability.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span className="text-paragraph-s text-text-secondary">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Trusted by Industry Leaders
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                See what our customers are saying about TaxAxios
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={testimonial.name}
                  variant="elevated"
                  className="card-padding animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-actions-warning text-actions-warning"
                      />
                    ))}
                  </div>
                  <p className="text-paragraph-m text-text-secondary mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="border-t border-background-divider pt-4">
                    <div className="text-title-h6 text-text-primary">
                      {testimonial.name}
                    </div>
                    <div className="text-paragraph-s text-text-tertiary">
                      {testimonial.role}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-16 sm:py-24 lg:py-32 bg-background-panel">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Seamless Integrations
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Connect with your existing tools and workflows
              </p>
            </div>
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
              {integrations.map((integration, index) => {
                const Icon = integration.icon;
                return (
                  <Card
                    key={integration.name}
                    variant="hover"
                    className="card-padding text-center animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-center mb-4">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                    <div className="text-paragraph-m text-text-primary font-medium">
                      {integration.name}
                    </div>
                  </Card>
                );
              })}
            </div>
            <div className="mt-12 text-center">
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Request Custom Integration
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-title-h2 text-text-primary">
                  Why choose TaxAxios?
                </h2>
                <p className="mt-6 text-paragraph-l text-text-secondary">
                  Built for modern businesses that need reliable, scalable, and
                  secure tax management solutions. Join thousands of companies
                  already using TaxAxios.
                </p>
                <ul className="mt-8 space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-actions-positive" />
                      <span className="text-paragraph-m text-text-secondary">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link to="/features">
                    <Button variant="outline">
                      Explore All Features
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <Card variant="hover" className="card-padding">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary flex-shrink-0">
                      <Target className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">
                        Save Time & Money
                      </h3>
                      <p className="mt-2 text-paragraph-m text-text-secondary">
                        Automate repetitive tasks and reduce manual errors. Our
                        customers save an average of 20+ hours per month.
                      </p>
                    </div>
                  </div>
                </Card>
                <Card variant="hover" className="card-padding">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary flex-shrink-0">
                      <Award className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">
                        Stay Compliant
                      </h3>
                      <p className="mt-2 text-paragraph-m text-text-secondary">
                        Never miss a deadline with automated compliance checks
                        and filing reminders. Bank-level security ensures your
                        data is protected.
                      </p>
                    </div>
                  </div>
                </Card>
                <Card variant="hover" className="card-padding">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary flex-shrink-0">
                      <TrendingUp className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-title-h6 text-text-primary font-semibold">
                        Scale with Confidence
                      </h3>
                      <p className="mt-2 text-paragraph-m text-text-secondary">
                        From startups to enterprises, our platform scales with
                        your business. Manage multiple companies and thousands
                        of employees effortlessly.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Features Section */}
        <section className="py-16 sm:py-24 lg:py-32 bg-background-panel">
          <div className="container mx-auto safe-area px-4">
            <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
              <h2 className="text-title-h2 text-text-primary">
                Available Everywhere
              </h2>
              <p className="mt-4 text-paragraph-l text-text-secondary">
                Access TaxAxios on any device, anywhere, anytime
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
              <Card variant="hover" className="card-padding text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-widget bg-primary/10 text-primary">
                    <Monitor className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-title-h6 text-text-primary mb-2">
                  Web Dashboard
                </h3>
                <p className="text-paragraph-m text-text-secondary">
                  Full-featured web application for business admins, bank
                  admins, and platform administrators
                </p>
              </Card>
              <Card variant="hover" className="card-padding text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-widget bg-primary/10 text-primary">
                    <Smartphone className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-title-h6 text-text-primary mb-2">
                  Mobile App
                </h3>
                <p className="text-paragraph-m text-text-secondary">
                  Access tax wallet, payslips, and notifications on the go
                </p>
              </Card>
              <Card variant="hover" className="card-padding text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-widget bg-primary/10 text-primary">
                    <Cloud className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-title-h6 text-text-primary mb-2">
                  Cloud Infrastructure
                </h3>
                <p className="text-paragraph-m text-text-secondary">
                  Secure, scalable cloud infrastructure with 99.9% uptime
                  guarantee and global CDN
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 lg:py-32">
          <div className="container mx-auto safe-area px-4">
            <Card
              variant="elevated"
              className="mx-auto max-w-5xl card-padding text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-title-h2 text-text-primary">
                  Ready to Transform Your Tax Management?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-paragraph-l text-text-secondary">
                  Join thousands of businesses already using TaxAxios to
                  streamline their tax operations, reduce compliance risks, and
                  save time and money.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 flex-wrap">
                  <Link to="/login" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto">
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/calculator" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      Try Tax Calculator
                    </Button>
                  </Link>
                  <Link to="/contact" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="ghost"
                      className="w-full sm:w-auto"
                    >
                      Contact Sales
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-paragraph-s text-text-tertiary flex-wrap">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Setup in 5 minutes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Bank-level security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>24/7 support</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <LandingFooter />
      </div>
    </>
  );
}
