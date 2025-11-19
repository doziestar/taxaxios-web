import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@presentation/components/ui/Card'
import { Input } from '@presentation/components/ui/Input'
import { Button } from '@presentation/components/ui/Button'
import { SEO } from '@shared/components/SEO'
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We\'ll get back to you soon.')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@taxaxios.com',
      link: 'mailto:hello@taxaxios.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+234 (0) 800 TAXAXIOS',
      link: 'tel:+23480082929467',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Lagos, Nigeria',
      link: '#',
    },
  ]

  return (
    <>
      <SEO
        title="Contact Us - Get in Touch"
        description="Get in touch with the TaxAxios team. We're here to help with any questions about our platform or services."
        keywords={['contact', 'support', 'help', 'sales', 'customer service']}
      />
      <div className="min-h-screen bg-background-canvas py-12">
        <div className="container mx-auto safe-area">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-title-h2 text-text-primary">Get in Touch</h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card variant="hover" className="card-padding">
                <div className="mb-6 flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <h2 className="text-title-h5 text-text-primary">Send us a Message</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Input
                      label="Name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <Input
                      type="email"
                      label="Email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <Input
                    label="Company"
                    placeholder="Your company name (optional)"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                  <div>
                    <label className="text-label-m text-text-primary mb-2 block">
                      Message
                    </label>
                    <textarea
                      className="flex min-h-[120px] w-full rounded-input border border-background-divider bg-background-card px-4 py-3 text-paragraph-m text-text-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-canvas disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <Card key={info.title} variant="hover" className="card-padding">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-widget bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-label-l text-text-primary mb-1">{info.title}</h3>
                    <a
                      href={info.link}
                      className="text-paragraph-m text-text-secondary hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  </Card>
                )
              })}

              <Card variant="hover" className="card-padding">
                <h3 className="text-label-l text-text-primary mb-4">Business Hours</h3>
                <div className="space-y-2 text-paragraph-m text-text-secondary">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

