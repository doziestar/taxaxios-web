import { Card } from "@presentation/components/ui/Card";
import { Button } from "@presentation/components/ui/Button";
import { SEO } from "@shared/components/SEO";
import {
  Shield,
  Zap,
  Users,
  BarChart3,
  Lock,
  Globe,
  FileText,
  Calculator,
  Bell,
  Building2,
  CreditCard,
  TrendingUp,
} from "lucide-react";

export function FeaturesPage() {
  const featureCategories = [
    {
      title: "Tax Management",
      features: [
        {
          icon: Calculator,
          title: "Automated Tax Calculations",
          description:
            "Real-time tax calculations for PAYE, WHT, VAT, NHF, Corporate Tax, and Pension contributions.",
        },
        {
          icon: TrendingUp,
          title: "Tax Forecasting",
          description:
            "Predict future tax obligations with advanced forecasting models and what-if scenarios.",
        },
        {
          icon: FileText,
          title: "Compliance Automation",
          description:
            "Automated compliance checks and filing reminders to ensure you never miss a deadline.",
        },
      ],
    },
    {
      title: "Payroll & Payments",
      features: [
        {
          icon: CreditCard,
          title: "Payroll Automation",
          description:
            "Streamlined payroll processing with automatic tax deductions and remittance calculations.",
        },
        {
          icon: Building2,
          title: "Multi-Company Support",
          description:
            "Manage multiple companies and subsidiaries from a single dashboard with role-based access.",
        },
        {
          icon: Users,
          title: "Employee Management",
          description:
            "Comprehensive employee profiles, tax wallets, and payroll history tracking.",
        },
      ],
    },
    {
      title: "Security & Compliance",
      features: [
        {
          icon: Shield,
          title: "Bank-Level Security",
          description:
            "Enterprise-grade security with encryption, role-based access control, and audit trails.",
        },
        {
          icon: Lock,
          title: "Data Privacy",
          description:
            "GDPR-compliant data handling with granular permissions and privacy controls.",
        },
        {
          icon: Globe,
          title: "Cloud Infrastructure",
          description:
            "Secure, scalable cloud infrastructure with 99.9% uptime guarantee and global CDN.",
        },
      ],
    },
    {
      title: "Analytics & Insights",
      features: [
        {
          icon: BarChart3,
          title: "Advanced Analytics",
          description:
            "Comprehensive dashboards with real-time metrics, trends, and actionable insights.",
        },
        {
          icon: Zap,
          title: "Real-Time Updates",
          description:
            "Instant notifications and updates for transactions, payroll, and compliance status.",
        },
        {
          icon: Bell,
          title: "Smart Notifications",
          description:
            "Customizable alerts for deadlines, payments, and important tax-related events.",
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Features - Comprehensive Tax Management Platform"
        description="Discover all the features that make TaxAxios the leading tax management platform. From automated calculations to advanced analytics."
        keywords={[
          "features",
          "tax management features",
          "payroll automation",
          "tax compliance",
        ]}
      />
      <div className="min-h-screen bg-background-canvas py-12">
        <div className="container mx-auto safe-area">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-title-h2 text-text-primary">
              Powerful Features for Modern Businesses
            </h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              Everything you need to manage taxes, payroll, and compliance in
              one comprehensive platform.
            </p>
          </div>

          {/* Feature Categories */}
          <div className="space-y-16">
            {featureCategories.map((category, categoryIndex) => (
              <div key={category.title}>
                <h2 className="text-title-h5 text-text-primary mb-8">
                  {category.title}
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {category.features.map((feature, featureIndex) => {
                    const Icon = feature.icon;
                    return (
                      <Card
                        key={feature.title}
                        variant="hover"
                        className="card-padding animate-slide-up"
                        style={{
                          animationDelay: `${
                            categoryIndex * 100 + featureIndex * 50
                          }ms`,
                        }}
                      >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-widget bg-primary/10 text-primary">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-title-h6 text-text-primary mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-paragraph-m text-text-secondary">
                          {feature.description}
                        </p>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <Card variant="elevated" className="mt-16 card-padding text-center">
            <h2 className="text-title-h5 text-text-primary mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-paragraph-l text-text-secondary mb-8 max-w-2xl mx-auto">
              Experience all these features and more with a free trial. No
              credit card required.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="/login">
                <Button size="lg">Start Free Trial</Button>
              </a>
              <a href="/pricing">
                <Button size="lg" variant="outline">
                  View Pricing
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
