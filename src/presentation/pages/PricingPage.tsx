import { Link } from 'react-router-dom'
import { Card } from '@presentation/components/ui/Card'
import { Button } from '@presentation/components/ui/Button'
import { Badge } from '@presentation/components/ui/Badge'
import { SEO } from '@shared/components/SEO'
import { LandingHeader } from '@presentation/components/LandingHeader'
import { LandingFooter } from '@presentation/components/LandingFooter'
import { Check, ArrowRight } from 'lucide-react'

export function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'forever',
      description: 'Perfect for individuals and small businesses getting started',
      features: [
        'Up to 10 employees',
        'Basic tax calculations',
        'Document management',
        'Email support',
        'Mobile app access',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Professional',
      price: '₦50,000',
      period: 'per month',
      description: 'Ideal for growing businesses with multiple employees',
      features: [
        'Up to 100 employees',
        'Advanced tax calculations',
        'Payroll automation',
        'Priority support',
        'Multi-company support',
        'Analytics dashboard',
        'API access',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations with complex tax needs',
      features: [
        'Unlimited employees',
        'Custom tax rules',
        'Dedicated support',
        'White-label options',
        'Advanced analytics',
        'Custom integrations',
        'SLA guarantee',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <>
      <SEO
        title="Pricing - Choose Your Plan"
        description="Flexible pricing plans for businesses of all sizes. Start free or choose a plan that scales with your needs."
        keywords={['pricing', 'plans', 'subscription', 'enterprise', 'free trial']}
      />
      <div className="min-h-screen bg-background-canvas flex flex-col">
        <LandingHeader />
        <div className="flex-1 py-12">
          <div className="container mx-auto safe-area px-4">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-title-h2 text-text-primary">Simple, Transparent Pricing</h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              Choose the plan that's right for your business. All plans include our core features
              with no hidden fees.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                variant={plan.popular ? 'elevated' : 'hover'}
                className={`card-padding relative ${plan.popular ? 'border-primary border-2' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge variant="active" size="md">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-title-h5 text-text-primary mb-2">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-title-h2 text-text-primary">{plan.price}</span>
                    {plan.period !== 'forever' && plan.period !== 'pricing' && (
                      <span className="text-paragraph-m text-text-tertiary">/{plan.period}</span>
                    )}
                  </div>
                  <p className="text-paragraph-s text-text-tertiary">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-actions-positive flex-shrink-0 mt-0.5" />
                      <span className="text-paragraph-m text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/login" className="block">
                  <Button
                    variant={plan.popular ? 'default' : 'outline'}
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <Card variant="hover" className="mt-16 card-padding">
            <h2 className="text-title-h5 text-text-primary mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-label-l text-text-primary mb-2">
                  Can I change plans later?
                </h3>
                <p className="text-paragraph-s text-text-secondary">
                  Yes, you can upgrade or downgrade your plan at any time. Changes take effect
                  immediately.
                </p>
              </div>
              <div>
                <h3 className="text-label-l text-text-primary mb-2">Is there a free trial?</h3>
                <p className="text-paragraph-s text-text-secondary">
                  Professional plan includes a 14-day free trial. No credit card required to start.
                </p>
              </div>
              <div>
                <h3 className="text-label-l text-text-primary mb-2">What payment methods do you accept?</h3>
                <p className="text-paragraph-s text-text-secondary">
                  We accept all major credit cards, bank transfers, and mobile money payments.
                </p>
              </div>
              <div>
                <h3 className="text-label-l text-text-primary mb-2">Do you offer refunds?</h3>
                <p className="text-paragraph-s text-text-secondary">
                  Yes, we offer a 30-day money-back guarantee on all paid plans.
                </p>
              </div>
            </div>
          </Card>
          </div>
        </div>
        <LandingFooter />
      </div>
    </>
  )
}

