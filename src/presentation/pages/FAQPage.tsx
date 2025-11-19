import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@presentation/components/ui/Card'
import { Button } from '@presentation/components/ui/Button'
import { SEO } from '@shared/components/SEO'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FAQItem[] = [
    {
      category: 'General',
      question: 'What is TaxAxios?',
      answer:
        'TaxAxios is a comprehensive tax and payroll management platform that helps businesses automate tax calculations, manage payroll, ensure compliance, and gain insights into their financial operations.',
    },
    {
      category: 'General',
      question: 'Who can use TaxAxios?',
      answer:
        'TaxAxios is designed for businesses of all sizes, from startups to enterprises. It serves business admins, employees, banks, and platform administrators with role-specific features.',
    },
    {
      category: 'Pricing',
      question: 'Is there a free plan?',
      answer:
        'Yes, we offer a free Starter plan that includes basic features for up to 10 employees. You can upgrade to Professional or Enterprise plans as your business grows.',
    },
    {
      category: 'Pricing',
      question: 'Can I change my plan later?',
      answer:
        'Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we prorate charges for upgrades.',
    },
    {
      category: 'Features',
      question: 'What tax types does TaxAxios support?',
      answer:
        'TaxAxios supports all major tax types including PAYE, WHT, VAT, NHF, Corporate Tax, and Pension contributions. Our platform automatically calculates and manages these taxes.',
    },
    {
      category: 'Features',
      question: 'Can I manage multiple companies?',
      answer:
        'Yes, our Professional and Enterprise plans support multi-company management. You can manage parent companies and subsidiaries from a single dashboard.',
    },
    {
      category: 'Security',
      question: 'How secure is my data?',
      answer:
        'We use bank-level encryption, role-based access control, and follow industry best practices for data security. All data is stored securely in our cloud infrastructure with regular backups.',
    },
    {
      category: 'Security',
      question: 'Is TaxAxios compliant with data protection regulations?',
      answer:
        'Yes, TaxAxios is GDPR-compliant and follows all relevant data protection regulations. We have strict privacy controls and data handling procedures.',
    },
    {
      category: 'Support',
      question: 'What kind of support do you offer?',
      answer:
        'We offer email support for all plans, priority support for Professional plans, and dedicated support for Enterprise customers. Our support team is available 24/7.',
    },
    {
      category: 'Support',
      question: 'Do you provide training?',
      answer:
        'Yes, we provide comprehensive documentation, video tutorials, and onboarding assistance. Enterprise customers receive dedicated training sessions.',
    },
  ]

  const categories = Array.from(new Set(faqs.map((faq) => faq.category)))
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredFAQs =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory)

  return (
    <>
      <SEO
        title="FAQ - Frequently Asked Questions"
        description="Find answers to common questions about TaxAxios, our features, pricing, security, and more."
        keywords={['FAQ', 'questions', 'help', 'support', 'answers']}
      />
      <div className="min-h-screen bg-background-canvas py-12">
        <div className="container mx-auto safe-area">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-widget bg-primary/10 text-primary">
                <HelpCircle className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-title-h2 text-text-primary">Frequently Asked Questions</h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              Find answers to common questions about TaxAxios. Can't find what you're looking for?{' '}
              <Link to="/contact" className="text-primary hover:underline">
                Contact us
              </Link>
              .
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`rounded-pill px-4 py-2 text-label-s transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background-card text-text-secondary hover:bg-background-panel'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-pill px-4 py-2 text-label-s transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background-card text-text-secondary hover:bg-background-panel'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="mx-auto max-w-3xl space-y-4">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <Card key={index} variant="hover" className="overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full card-padding text-left flex items-center justify-between hover:bg-background-panel transition-colors"
                  >
                    <h3 className="text-label-l text-text-primary pr-8">{faq.question}</h3>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-text-tertiary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-text-tertiary flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-card-padding-x pb-card-padding-y">
                      <p className="text-paragraph-m text-text-secondary">{faq.answer}</p>
                    </div>
                  )}
                </Card>
              )
            })}
          </div>

          {/* Still Have Questions */}
          <Card variant="elevated" className="mt-12 card-padding text-center">
            <h2 className="text-title-h5 text-text-primary mb-4">Still have questions?</h2>
            <p className="text-paragraph-l text-text-secondary mb-6">
              Our support team is here to help. Get in touch and we'll respond within 24 hours.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/contact">
                <Button size="lg">Contact Support</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

